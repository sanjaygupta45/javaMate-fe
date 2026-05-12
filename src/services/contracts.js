const toArray = (value) => (Array.isArray(value) ? value : []);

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
  sources: toArray(payload.sources),
  citations: toArray(payload.citations),
});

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
