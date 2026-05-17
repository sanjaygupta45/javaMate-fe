import axios from 'axios';
import {
  normalizeAuthResponse,
  normalizeChatResponse,
  normalizeContinueSessionResponse,
  normalizeDocument,
  normalizeIngestionResult,
  normalizeMessage,
  normalizeSession,
  normalizeStreamEvent,
} from './contracts';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://javamate-895510939347.us-central1.run.app/mate';

// Debug: log the API base URL (remove in production)
console.log('API_BASE_URL:', API_BASE_URL);

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const storedToken = localStorage.getItem('token');
    const token = typeof storedToken === 'string' ? storedToken.trim() : '';
    if (token) {
      config.headers.Authorization = token.startsWith('Bearer ')
        ? token
        : `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

// Auth API
const getTokenFromHeaders = (headers = {}) => {
  const authorization = headers?.authorization || headers?.Authorization || '';
  if (typeof authorization !== 'string' || !authorization.trim()) {
    return '';
  }

  const normalized = authorization.trim();
  return normalized.toLowerCase().startsWith('bearer ')
    ? normalized.slice(7).trim()
    : normalized;
};

const normalizeAuthAxiosResponse = (response) => {
  const payload = response?.data || {};

  // Some gateways/environments send JWT in Authorization header instead of JSON body.
  const headerToken = getTokenFromHeaders(response?.headers);

  return normalizeAuthResponse({
    ...payload,
    token: payload?.token || payload?.accessToken || payload?.jwt || payload?.idToken || headerToken,
    accessToken: payload?.accessToken || payload?.token || headerToken,
    jwt: payload?.jwt || payload?.token || headerToken,
    data: payload?.data || payload?.result || payload?.auth || {},
  });
};

export const authAPI = {
  register: async (email) => {
    const response = await api.post('/auth/register', { email });
    return normalizeAuthAxiosResponse(response);
  },

  login: async (email) => {
    const response = await api.post('/auth/login', { email });
    return normalizeAuthAxiosResponse(response);
  },

  loginWithGoogle: async (idToken) => {
    const response = await api.post('/auth/google', { idToken });
    return normalizeAuthAxiosResponse(response);
  },
};

const parseSSEEvent = (rawEvent) => {
  const lines = rawEvent.split('\n');
  let eventName = 'message';
  const dataLines = [];

  for (const line of lines) {
    if (!line || line.startsWith(':')) continue;

    if (line.startsWith('event:')) {
      eventName = line.slice(6).trim() || 'message';
      continue;
    }

    if (line.startsWith('data:')) {
      dataLines.push(line.slice(5).trimStart());
    }
  }

  const dataStr = dataLines.join('\n');
  if (!dataStr || dataStr === '[DONE]') {
    return null;
  }

  try {
    const payload = JSON.parse(dataStr);
    return { event: eventName, payload };
  } catch {
    return { event: eventName, payload: { raw: dataStr } };
  }
};

// Chat API
export const chatAPI = {
  sendMessage: async (query, sessionId) => {
    const response = await api.post('/chat/text', { query, sessionId });
    return normalizeChatResponse(response.data);
  },

  // Streaming endpoint with typed event callbacks.
  sendMessageStream: async (
    query,
    sessionId,
    { onToken, onEvent, onComplete, onError } = {}
  ) => {
    try {
      const storedToken = localStorage.getItem('token');
      const token = typeof storedToken === 'string' ? storedToken.trim() : '';
      const authHeader = token
        ? (token.startsWith('Bearer ') ? token : `Bearer ${token}`)
        : '';

      const response = await fetch(`${API_BASE_URL}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authHeader ? { Authorization: authHeader } : {}),
        },
        body: JSON.stringify({ query, sessionId }),
      });

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData?.message || errorData?.messages?.[0] || errorMessage;
        } catch {
          // Keep fallback message
        }
        throw new Error(errorMessage);
      }

      if (!response.body) {
        throw new Error('Streaming response body is not available');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      const handleParsedEvent = (parsedEvent) => {
        const normalizedEvent = normalizeStreamEvent(parsedEvent);
        if (onEvent) {
          onEvent(normalizedEvent);
        }
        if (normalizedEvent.type === 'token' && onToken) {
          onToken(normalizedEvent.content);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          if (buffer.trim()) {
            const parsed = parseSSEEvent(buffer);
            if (parsed) {
              handleParsedEvent(parsed);
            }
          }
          if (onComplete) {
            onComplete();
          }
          break;
        }

        // Decode without trimming to preserve whitespace
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          if (!rawEvent.trim()) continue;

          const parsed = parseSSEEvent(rawEvent);
          if (!parsed) continue;

          handleParsedEvent(parsed);
        }
      }
    } catch (error) {
      if (onError) {
        onError(error);
      }
    }
  },
};

// Chat Sessions API
export const sessionAPI = {
  listSessions: async () => {
    const response = await api.get('/chat/sessions');
    return Array.isArray(response.data)
      ? response.data.map(normalizeSession)
      : [];
  },

  getSessionMessages: async (sessionId) => {
    const response = await api.get(`/chat/sessions/${sessionId}/messages`);
    return Array.isArray(response.data)
      ? response.data.map(normalizeMessage)
      : [];
  },

  getSession: async (sessionId) => {
    const response = await api.get(`/chat/sessions/${sessionId}`);
    return normalizeSession(response.data);
  },

  createSession: async () => {
    const response = await api.post('/chat/sessions/new');
    return normalizeSession(response.data);
  },

  deleteSession: async (sessionId) => {
    const response = await api.delete(`/chat/sessions/${sessionId}`);
    return response.data;
  },

  deleteAllSessions: async () => {
    const response = await api.delete('/chat/sessions');
    return response.data;
  },

  continueSession: async (previousSessionId) => {
    const response = await api.post('/chat/sessions/continue', { previousSessionId });
    return normalizeContinueSessionResponse(response.data);
  },
};

// Documents API
export const documentsAPI = {
  upload: async (file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percentCompleted);
        }
      },
    });
    return normalizeIngestionResult(response.data);
  },

  getDocuments: async () => {
    const response = await api.get('/documents');
    return Array.isArray(response.data)
      ? response.data.map(normalizeDocument)
      : [];
  },

  getDocumentById: async (documentId) => {
    const response = await api.get(`/documents/${documentId}`);
    return normalizeDocument(response.data);
  },

  deleteDocument: async (documentId) => {
    await api.delete(`/documents/${documentId}`);
  },
};

export default api;
