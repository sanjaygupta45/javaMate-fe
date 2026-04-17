import { useState, useEffect } from 'react';
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  Loader2,
  ChevronLeft,
  ChevronRight,
  Clock,
  AlertCircle
} from 'lucide-react';
import { sessionAPI } from '../services/api';
import toast from 'react-hot-toast';

const MAX_MESSAGES_PER_SESSION = 20;

const ChatSidebar = ({ 
  isOpen, 
  onToggle, 
  currentSessionId, 
  onSessionSelect, 
  onNewSession,
  messageCount = 0 
}) => {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeletingSession, setIsDeletingSession] = useState(null);

  // Fetch sessions on mount
  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      setIsLoading(true);
      const data = await sessionAPI.listSessions();
      setSessions(data);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
      toast.error('Failed to load chat history');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSession = async () => {
    try {
      const newSession = await sessionAPI.createSession();
      onNewSession(newSession.sessionId);
      // Add new session to the list
      setSessions(prev => [{
        sessionId: newSession.sessionId,
        lastMessageAt: new Date().toISOString(),
        messageCount: 0
      }, ...prev]);
      toast.success('New chat started');
    } catch (error) {
      console.error('Failed to create session:', error);
      toast.error('Failed to start new chat');
    }
  };

  const handleDeleteSession = async (e, sessionId) => {
    e.stopPropagation();
    
    if (isDeletingSession) return;
    
    try {
      setIsDeletingSession(sessionId);
      await sessionAPI.deleteSession(sessionId);
      setSessions(prev => prev.filter(s => s.sessionId !== sessionId));
      
      // If we deleted the current session, create a new one
      if (sessionId === currentSessionId) {
        handleNewSession();
      }
      
      toast.success('Chat deleted');
    } catch (error) {
      console.error('Failed to delete session:', error);
      toast.error('Failed to delete chat');
    } finally {
      setIsDeletingSession(null);
    }
  };

  const handleDeleteAll = async () => {
    if (!confirm('Are you sure you want to delete all chat history?')) return;
    
    try {
      setIsLoading(true);
      await sessionAPI.deleteAllSessions();
      setSessions([]);
      handleNewSession();
      toast.success('All chats deleted');
    } catch (error) {
      console.error('Failed to delete all sessions:', error);
      toast.error('Failed to delete all chats');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const remainingMessages = MAX_MESSAGES_PER_SESSION - messageCount;
  const isNearLimit = remainingMessages <= 5 && remainingMessages > 0;
  const isAtLimit = remainingMessages <= 0;

  return (
    <>
      {/* Toggle button when sidebar is closed */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed left-4 top-20 z-40 p-2 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white transition-all shadow-lg"
        >
          <ChevronRight size={20} />
        </button>
      )}

      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 h-full z-40 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-700/50 flex flex-col pt-16">
          {/* Header */}
          <div className="p-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                Chat History
              </h2>
              <button
                onClick={onToggle}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
            
            {/* New Chat Button */}
            <button
              onClick={handleNewSession}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500/20 to-amber-500/20 hover:from-orange-500/30 hover:to-amber-500/30 border border-orange-500/30 text-orange-400 hover:text-orange-300 rounded-xl transition-all"
            >
              <Plus size={18} />
              <span className="text-sm font-medium">New Chat</span>
            </button>
          </div>

          {/* Message Limit Warning */}
          {currentSessionId && (isNearLimit || isAtLimit) && (
            <div className={`mx-4 mt-3 p-3 rounded-xl text-sm flex items-start gap-2 ${
              isAtLimit 
                ? 'bg-red-500/10 border border-red-500/30 text-red-400' 
                : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
            }`}>
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <div>
                {isAtLimit ? (
                  <span>Message limit reached. Start a new chat to continue.</span>
                ) : (
                  <span>{remainingMessages} message{remainingMessages !== 1 ? 's' : ''} remaining in this session.</span>
                )}
              </div>
            </div>
          )}

          {/* Sessions List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 size={24} className="animate-spin text-slate-400" />
              </div>
            ) : sessions.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare size={32} className="mx-auto text-slate-600 mb-2" />
                <p className="text-slate-500 text-sm">No chat history yet</p>
                <p className="text-slate-600 text-xs mt-1">Start a conversation!</p>
              </div>
            ) : (
              sessions.map((session) => (
                <button
                  key={session.sessionId}
                  onClick={() => onSessionSelect(session.sessionId)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all group ${
                    session.sessionId === currentSessionId
                      ? 'bg-slate-700/70 border border-orange-500/30'
                      : 'hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  <MessageSquare 
                    size={18} 
                    className={session.sessionId === currentSessionId ? 'text-orange-400' : 'text-slate-500'} 
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${
                      session.sessionId === currentSessionId ? 'text-white' : 'text-slate-300'
                    }`}>
                      Chat Session
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={12} />
                      <span>{formatDate(session.lastMessageAt)}</span>
                      <span>•</span>
                      <span>{session.messageCount || 0} msgs</span>
                    </div>
                  </div>
                  
                  {/* Delete button */}
                  <button
                    onClick={(e) => handleDeleteSession(e, session.sessionId)}
                    className="p-1.5 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                    disabled={isDeletingSession === session.sessionId}
                  >
                    {isDeletingSession === session.sessionId ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                  </button>
                </button>
              ))
            )}
          </div>

          {/* Footer */}
          {sessions.length > 0 && (
            <div className="p-3 border-t border-slate-700/50">
              <button
                onClick={handleDeleteAll}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 border border-slate-700/50 hover:border-red-500/30 rounded-xl transition-all text-sm"
              >
                <Trash2 size={14} />
                <span>Delete All Chats</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default ChatSidebar;
