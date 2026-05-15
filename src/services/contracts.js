const toArray = (value) => (Array.isArray(value) ? value : []);

const toObject = (value) => (value && typeof value === 'object' ? value : {});

const asString = (value) => (typeof value === 'string' ? value : '');

const normalizeSourceLike = (value = {}) => {
  const payload = toObject(value);
  return {
    title: asString(payload.title),
    url: asString(payload.url),
    snippet: asString(payload.snippet),
  };
};

const extractToken = (payload = {}) => {
  const candidates = [
    payload.token,
    payload.accessToken,
    payload.jwt,
    payload?.data?.token,
    payload?.data?.accessToken,
    payload?.data?.jwt,
  ];

  const token = candidates.find((value) => typeof value === 'string' && value.trim().length > 0);
  return token ? token.trim() : '';
};

export const normalizeAuthResponse = (payload = {}) => ({
  token: extractToken(payload),
  tokenType: payload.tokenType || 'Bearer',
  userId: payload.userId ?? null,
  name: payload.name || '',
  email: payload.email || '',
  expiresIn: payload.expiresIn ?? null,
});

export const normalizeSession = (payload = {}) => ({
  sessionId: payload.sessionId || '',
  title: payload.title || '',
  status: payload.status || 'ACTIVE',
  createdAt: payload.createdAt || null,
  lastMessageAt: payload.lastMessageAt || null,
  messageCount: Number(payload.messageCount || 0),
});

export const normalizeMessage = (payload = {}) => ({
  messageId: payload.messageId ?? null,
  sessionId: payload.sessionId || '',
  role: (payload.role || 'USER').toLowerCase(),
  content: payload.content || '',
  createdAt: payload.createdAt || null,
});

export const normalizeChatResponse = (payload = {}) => ({
  responseStatus: payload.responseStatus || 'NOT_OK',
  messages: toArray(payload.messages),
  chatResponse: payload.chatResponse || '',
  sessionId: payload.sessionId || '',
  sessionTitle: payload.sessionTitle || '',
  agents: toArray(payload.agents),
  routeReason: payload.routeReason || '',
  sources: toArray(payload.sources).map(normalizeSourceLike),
  citations: toArray(payload.citations).map(normalizeSourceLike),
});

export const normalizeContinueSessionResponse = (payload = {}) => ({
  sessionId: asString(payload.sessionId),
  previousSessionId: asString(payload.previousSessionId),
  summary: asString(payload.summary),
});

export const normalizeStreamEvent = ({ event, payload } = {}) => {
  const eventType = asString(event || payload?.type).toLowerCase() || 'message';
  const data = toObject(payload);

  if (eventType === 'token') {
    return {
      type: 'token',
      content: asString(data.content),
      raw: data,
    };
  }

  if (eventType === 'session') {
    return {
      type: 'session',
      sessionId: asString(data.sessionId),
      title: asString(data.title),
      raw: data,
    };
  }

  if (eventType === 'route') {
    return {
      type: 'route',
      agents: toArray(data.agents).map((agent) => asString(agent)).filter(Boolean),
      reason: asString(data.reason),
      refinedQuery: asString(data.refinedQuery),
      raw: data,
    };
  }

  if (eventType === 'tool') {
    const name = asString(data.name);
    const args = toObject(data.args);
    const results = toArray(data.results).map((result) => toObject(result));
    const sourceLike = results.map(normalizeSourceLike).filter((item) => item.url || item.title || item.snippet);

    return {
      type: 'tool',
      name,
      args,
      results,
      sources: name === 'webSearch' ? sourceLike : [],
      citations: name === 'webSearch' ? sourceLike : [],
      raw: data,
    };
  }

  if (eventType === 'critique') {
    return {
      type: 'critique',
      approved: Boolean(data.approved),
      issues: toArray(data.issues).map((issue) => asString(issue)).filter(Boolean),
      suggestions: asString(data.suggestions),
      iteration: Number(data.iteration || 0),
      raw: data,
    };
  }

  if (eventType === 'done') {
    return {
      type: 'done',
      sessionId: asString(data.sessionId),
      totalTokens: Number(data.totalTokens || 0),
      raw: data,
    };
  }

  if (eventType === 'error') {
    return {
      type: 'error',
      code: asString(data.code),
      message: asString(data.message),
      raw: data,
    };
  }

  return {
    type: eventType,
    raw: data,
  };
};

export const normalizeDocument = (payload = {}) => ({
  documentId: payload.documentId || '',
  fileName: payload.fileName || '',
  contentType: payload.contentType || 'application/octet-stream',
  size: Number(payload.size || 0),
  uploadedAt: payload.uploadedAt || null,
});

export const normalizeIngestionResult = (payload = {}) => ({
  documentId: payload.documentId || '',
  fileName: payload.fileName || '',
  totalChunks: Number(payload.totalChunks || 0),
  storedVectors: Number(payload.storedVectors || 0),
});
