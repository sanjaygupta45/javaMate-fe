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
    payload.access_token,
    payload.jwt,
    payload.idToken,
    payload.id_token,
    payload.authorization,
    payload.Authorization,
    payload?.data?.token,
    payload?.data?.accessToken,
    payload?.data?.access_token,
    payload?.data?.jwt,
    payload?.data?.idToken,
    payload?.data?.id_token,
    payload?.result?.token,
    payload?.result?.accessToken,
    payload?.result?.access_token,
    payload?.result?.jwt,
    payload?.result?.idToken,
    payload?.result?.id_token,
    payload?.auth?.token,
    payload?.auth?.accessToken,
    payload?.auth?.access_token,
    payload?.auth?.jwt,
    payload?.auth?.idToken,
    payload?.auth?.id_token,
    payload?.payload?.token,
    payload?.payload?.accessToken,
    payload?.payload?.access_token,
    payload?.payload?.jwt,
    payload?.payload?.idToken,
    payload?.payload?.id_token,
  ];

  const token = candidates.find((value) => typeof value === 'string' && value.trim().length > 0);
  if (!token) {
    return '';
  }

  const normalized = token.trim();
  return normalized.toLowerCase().startsWith('bearer ')
    ? normalized.slice(7).trim()
    : normalized;
};

export const normalizeAuthResponse = (payload = {}) => ({
  token: extractToken(payload),
  tokenType:
    payload.tokenType ||
    payload.token_type ||
    payload?.data?.tokenType ||
    payload?.data?.token_type ||
    payload?.result?.tokenType ||
    payload?.result?.token_type ||
    'Bearer',
  userId:
    payload.userId ??
    payload.user_id ??
    payload?.data?.userId ??
    payload?.data?.user_id ??
    payload?.result?.userId ??
    payload?.result?.user_id ??
    null,
  name:
    payload.name ||
    payload?.data?.name ||
    payload?.result?.name ||
    '',
  email:
    payload.email ||
    payload?.data?.email ||
    payload?.result?.email ||
    '',
  expiresIn:
    payload.expiresIn ??
    payload.expires_in ??
    payload?.data?.expiresIn ??
    payload?.data?.expires_in ??
    payload?.result?.expiresIn ??
    payload?.result?.expires_in ??
    null,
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
