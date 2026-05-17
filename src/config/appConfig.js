export const DEFAULT_MAX_MESSAGES_PER_SESSION = Number(
  import.meta.env.VITE_MAX_MESSAGES_PER_SESSION || 30
);

export const MAX_DOCUMENTS_PER_USER = Number(
  import.meta.env.VITE_MAX_DOCUMENTS_PER_USER || 10
);

export const UI_STREAM_DEBUG = import.meta.env.DEV;

export const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
