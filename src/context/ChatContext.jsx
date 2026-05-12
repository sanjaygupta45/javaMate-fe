import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import toast from 'react-hot-toast';
import { sessionAPI } from '../services/api';
import { extractApiErrorMessage } from '../services/error';

const ChatContext = createContext(null);

const initialState = {
  sessionId: null,
  sessions: [],
  messageCount: 0,
  isLoadingSessions: false,
};

const sortSessions = (sessions) => {
  return [...sessions].sort((a, b) => {
    const aTime = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
    const bTime = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
    return bTime - aTime;
  });
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoadingSessions: action.payload };
    case 'SET_SESSIONS':
      return {
        ...state,
        sessions: sortSessions(action.payload),
      };
    case 'SET_ACTIVE_SESSION':
      return {
        ...state,
        sessionId: action.payload,
      };
    case 'SET_MESSAGE_COUNT':
      return {
        ...state,
        messageCount: action.payload,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const refreshSessions = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const sessions = await sessionAPI.listSessions();
      dispatch({ type: 'SET_SESSIONS', payload: sessions });
      return sessions;
    } catch (error) {
      toast.error(extractApiErrorMessage(error, 'Failed to load chat history'));
      return [];
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const startNewSession = useCallback(() => {
    dispatch({ type: 'SET_ACTIVE_SESSION', payload: null });
    dispatch({ type: 'SET_MESSAGE_COUNT', payload: 0 });
    toast.success('Ready for a new chat');
  }, []);

  const upsertSessionFromResponse = useCallback(({ sessionId, sessionTitle, messageCount }) => {
    if (!sessionId) return;

    const nowIso = new Date().toISOString();
    const existing = state.sessions.find((session) => session.sessionId === sessionId);

    const nextSession = existing
      ? {
          ...existing,
          title: sessionTitle || existing.title || '',
          status: existing.status || 'ACTIVE',
          lastMessageAt: nowIso,
          messageCount: typeof messageCount === 'number' ? messageCount : existing.messageCount,
        }
      : {
          sessionId,
          title: sessionTitle || 'Chat Session',
          status: 'ACTIVE',
          createdAt: nowIso,
          lastMessageAt: nowIso,
          messageCount: typeof messageCount === 'number' ? messageCount : 0,
        };

    const withoutCurrent = state.sessions.filter((session) => session.sessionId !== sessionId);
    dispatch({ type: 'SET_SESSIONS', payload: [nextSession, ...withoutCurrent] });
    dispatch({ type: 'SET_ACTIVE_SESSION', payload: sessionId });
    if (typeof messageCount === 'number') {
      dispatch({ type: 'SET_MESSAGE_COUNT', payload: messageCount });
    }
  }, [state.sessions]);

  const initializeChat = useCallback(async () => {
    if (state.sessionId) return;

    const sessions = await refreshSessions();
    if (sessions.length > 0) {
      dispatch({ type: 'SET_ACTIVE_SESSION', payload: sessions[0].sessionId });
      dispatch({ type: 'SET_MESSAGE_COUNT', payload: sessions[0].messageCount || 0 });
    } else {
      dispatch({ type: 'SET_ACTIVE_SESSION', payload: null });
      dispatch({ type: 'SET_MESSAGE_COUNT', payload: 0 });
    }
  }, [refreshSessions, state.sessionId]);

  const selectSession = useCallback((sessionId) => {
    dispatch({ type: 'SET_ACTIVE_SESSION', payload: sessionId });
    const selected = state.sessions.find((session) => session.sessionId === sessionId);
    dispatch({ type: 'SET_MESSAGE_COUNT', payload: selected?.messageCount || 0 });
  }, [state.sessions]);

  const setMessageCount = useCallback((count) => {
    dispatch({ type: 'SET_MESSAGE_COUNT', payload: count });

    if (!state.sessionId) return;
    const updatedSessions = state.sessions.map((session) => {
      if (session.sessionId !== state.sessionId) return session;
      return {
        ...session,
        messageCount: count,
        lastMessageAt: new Date().toISOString(),
      };
    });
    dispatch({ type: 'SET_SESSIONS', payload: updatedSessions });
  }, [state.sessionId, state.sessions]);

  const removeSession = useCallback(async (sessionId) => {
    await sessionAPI.deleteSession(sessionId);
    const remaining = state.sessions.filter((session) => session.sessionId !== sessionId);
    dispatch({ type: 'SET_SESSIONS', payload: remaining });

    if (state.sessionId === sessionId) {
      if (remaining.length > 0) {
        dispatch({ type: 'SET_ACTIVE_SESSION', payload: remaining[0].sessionId });
        dispatch({ type: 'SET_MESSAGE_COUNT', payload: remaining[0].messageCount || 0 });
      } else {
        dispatch({ type: 'SET_ACTIVE_SESSION', payload: null });
        dispatch({ type: 'SET_MESSAGE_COUNT', payload: 0 });
      }
    }
  }, [state.sessionId, state.sessions]);

  const clearAllSessions = useCallback(async () => {
    await sessionAPI.deleteAllSessions();
    dispatch({ type: 'SET_SESSIONS', payload: [] });
    dispatch({ type: 'SET_ACTIVE_SESSION', payload: null });
    dispatch({ type: 'SET_MESSAGE_COUNT', payload: 0 });
  }, []);

  const continueFromSession = useCallback(async (previousSessionId) => {
    const result = await sessionAPI.continueSession(previousSessionId);

    const continuedSession = {
      sessionId: result.sessionId,
      title: 'Continued session',
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      messageCount: 1,
      lastMessageAt: new Date().toISOString(),
    };

    const nextSessions = [continuedSession, ...state.sessions];
    dispatch({ type: 'SET_SESSIONS', payload: nextSessions });
    dispatch({ type: 'SET_ACTIVE_SESSION', payload: continuedSession.sessionId });
    dispatch({ type: 'SET_MESSAGE_COUNT', payload: 0 });

    return result;
  }, [state.sessions]);

  const resetChat = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value = useMemo(() => ({
    ...state,
    initializeChat,
    refreshSessions,
    startNewSession,
    upsertSessionFromResponse,
    selectSession,
    setMessageCount,
    removeSession,
    clearAllSessions,
    continueFromSession,
    resetChat,
  }), [
    state,
    initializeChat,
    refreshSessions,
    startNewSession,
    upsertSessionFromResponse,
    selectSession,
    setMessageCount,
    removeSession,
    clearAllSessions,
    continueFromSession,
    resetChat,
  ]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
