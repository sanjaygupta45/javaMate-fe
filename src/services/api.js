import axios from 'axios';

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
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
export const authAPI = {
  register: async (email) => {
    const response = await api.post('/auth/register', { email });
    return response.data;
  },

  login: async (email) => {
    const response = await api.post('/auth/login', { email });
    return response.data;
  },
};

// Helper function to extract content from SSE event with JSON ChatChunk
const extractChunkFromSSE = (event) => {
  const lines = event.split('\n');
  
  for (const line of lines) {
    // Skip empty lines and comments
    if (!line || line.startsWith(':')) continue;
    
    if (line.startsWith('data:')) {
      // Extract data after 'data:' - handle both 'data: ' and 'data:'
      const jsonStr = line.startsWith('data: ') 
        ? line.slice(6)
        : line.slice(5);
      
      if (!jsonStr || jsonStr === '[DONE]') continue;
      
      try {
        // Parse the JSON ChatChunk object
        const chatChunk = JSON.parse(jsonStr);
        // Return the content which preserves all whitespace
        if (chatChunk && chatChunk.content !== undefined) {
          return chatChunk.content;
        }
      } catch {
        // If JSON parsing fails, return raw data (fallback)
        console.warn('Failed to parse SSE data as JSON:', jsonStr);
        return jsonStr;
      }
    }
  }
  
  return null;
};

// Chat API
export const chatAPI = {
  // Non-streaming text query
  sendMessage: async (query, sessionId) => {
    const response = await api.post('/chat/text', { query, sessionId });
    return response.data;
  },

  // Streaming text query - returns EventSource-like readable stream
  sendMessageStream: async (query, sessionId, onChunk, onComplete, onError) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ query, sessionId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          // Process any remaining buffer content
          if (buffer.trim()) {
            const chunk = extractChunkFromSSE(buffer);
            if (chunk !== null) {
              onChunk(chunk);
            }
          }
          onComplete();
          break;
        }

        // Decode without trimming to preserve whitespace
        buffer += decoder.decode(value, { stream: true });
        
        // SSE events are separated by double newlines
        const events = buffer.split('\n\n');
        // Keep the last incomplete event in buffer
        buffer = events.pop() || '';

        for (const event of events) {
          if (!event.trim()) continue;
          
          const chunk = extractChunkFromSSE(event);
          if (chunk !== null) {
            onChunk(chunk);
          }
        }
      }
    } catch (error) {
      onError(error);
    }
  },
};

// Chat Sessions API
export const sessionAPI = {
  // Get all sessions for current user
  listSessions: async () => {
    const response = await api.get('/chat/sessions');
    return response.data;
  },

  // Get messages for a specific session
  getSessionMessages: async (sessionId) => {
    const response = await api.get(`/chat/sessions/${sessionId}/messages`);
    return response.data;
  },

  // Create new session
  createSession: async () => {
    const response = await api.post('/chat/sessions/new');
    return response.data;
  },

  // Delete a specific session
  deleteSession: async (sessionId) => {
    const response = await api.delete(`/chat/sessions/${sessionId}`);
    return response.data;
  },

  // Delete all sessions
  deleteAllSessions: async () => {
    const response = await api.delete('/chat/sessions');
    return response.data;
  },
};

// Documents API
export const documentsAPI = {
  // Upload a document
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
    return response.data;
  },

  // Get all user documents
  getDocuments: async () => {
    const response = await api.get('/documents');
    return response.data;
  },

  // Get a specific document by ID
  getDocumentById: async (documentId) => {
    const response = await api.get(`/documents/${documentId}`);
    return response.data;
  },

  // Delete a document by ID
  deleteDocument: async (documentId) => {
    await api.delete(`/documents/${documentId}`);
  },
};

export default api;
