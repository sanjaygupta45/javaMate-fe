import { useState } from 'react';
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  Loader2,
  ChevronLeft,
  ChevronRight,
  Clock,
  AlertCircle,
  GitBranchPlus,
  AlertTriangle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useChat } from '../context/ChatContext';
import { DEFAULT_MAX_MESSAGES_PER_SESSION } from '../config/appConfig';
import { extractApiErrorMessage } from '../services/error';

const MAX_MESSAGES_PER_SESSION = DEFAULT_MAX_MESSAGES_PER_SESSION;

const ChatSidebar = ({ 
  isOpen, 
  onToggle, 
  currentSessionId, 
  onSessionSelect, 
  onNewSession,
  messageCount = 0 
}) => {
  const { sessions, isLoadingSessions, removeSession, clearAllSessions, continueFromSession } = useChat();
  const [isDeletingSession, setIsDeletingSession] = useState(null);
  const [isContinuingSession, setIsContinuingSession] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null); // { type: 'single' | 'all', sessionId?: string, title?: string }

  const handleNewSession = async () => {
    try {
      await onNewSession();
    } catch (error) {
      toast.error(extractApiErrorMessage(error, 'Failed to start new chat'));
    }
  };

  const handleDeleteSession = (e, sessionId) => {
    e.stopPropagation();
    if (isDeletingSession) return;
    const session = sessions.find((s) => s.sessionId === sessionId);
    setConfirmDialog({ type: 'single', sessionId, title: session?.title || 'Untitled Chat' });
  };

  const handleDeleteAll = () => {
    setConfirmDialog({ type: 'all' });
  };

  const handleConfirmDelete = async () => {
    if (!confirmDialog) return;

    if (confirmDialog.type === 'single') {
      const { sessionId } = confirmDialog;
      setConfirmDialog(null);
      try {
        setIsDeletingSession(sessionId);
        await removeSession(sessionId);
        toast.success('Chat deleted');
      } catch (error) {
        toast.error(extractApiErrorMessage(error, 'Failed to delete chat'));
      } finally {
        setIsDeletingSession(null);
      }
    } else {
      setConfirmDialog(null);
      try {
        await clearAllSessions();
        toast.success('All chats deleted');
      } catch (error) {
        toast.error(extractApiErrorMessage(error, 'Failed to delete all chats'));
      }
    }
  };

  const handleContinueSession = async (e, sessionId) => {
    e.stopPropagation();
    if (isContinuingSession || isDeletingSession) return;

    try {
      setIsContinuingSession(sessionId);
      const result = await continueFromSession(sessionId);
      toast.success('Session continued in a fresh chat');

      if (result?.summary) {
        toast.success('Summary context added to new session', { duration: 3000 });
      }
    } catch (error) {
      toast.error(extractApiErrorMessage(error, 'Failed to continue this session'));
    } finally {
      setIsContinuingSession(null);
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
            {isLoadingSessions ? (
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
                  className={`w-full flex items-center gap-3 px-3.5 py-3.5 rounded-2xl text-left transition-all group border ${
                    session.sessionId === currentSessionId
                      ? 'bg-slate-700/70 border-orange-500/30 shadow-[0_0_0_1px_rgba(251,146,60,0.15)]'
                      : 'hover:bg-slate-800/70 border-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <MessageSquare 
                    size={18} 
                    className={session.sessionId === currentSessionId ? 'text-orange-400' : 'text-slate-500'}
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className={`text-[15px] leading-5 truncate font-medium ${
                      session.sessionId === currentSessionId ? 'text-white' : 'text-slate-300'
                    }`}>
                      {session.title || 'Untitled Chat'}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap overflow-hidden">
                      <Clock size={12} />
                      <span>{formatDate(session.lastMessageAt)}</span>
                      <span>•</span>
                      <span>{session.messageCount || 0} messages</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => handleContinueSession(e, session.sessionId)}
                      className="p-1.5 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all opacity-80 hover:opacity-100"
                      disabled={isContinuingSession === session.sessionId || isDeletingSession === session.sessionId}
                      title="Continue from this session"
                    >
                      {isContinuingSession === session.sessionId ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <GitBranchPlus size={14} />
                      )}
                    </button>

                    <button
                      onClick={(e) => handleDeleteSession(e, session.sessionId)}
                      className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all opacity-80 hover:opacity-100"
                      disabled={isDeletingSession === session.sessionId || isContinuingSession === session.sessionId}
                      title="Delete chat"
                    >
                      {isDeletingSession === session.sessionId ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Trash2 size={14} />
                      )}
                    </button>
                  </div>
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

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setConfirmDialog(null)} />
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700/70 rounded-2xl shadow-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={20} className="text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">
                  {confirmDialog.type === 'all' ? 'Delete All Chats' : 'Delete Chat'}
                </h3>
                <p className="text-slate-400 text-sm mt-0.5">
                  {confirmDialog.type === 'all'
                    ? 'This will permanently delete all your chat history.'
                    : <>Are you sure you want to delete <span className="text-white font-medium">&quot;{confirmDialog.title}&quot;</span>?</>}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500">This action cannot be undone.</p>
            <div className="flex gap-3 mt-1">
              <button
                onClick={() => setConfirmDialog(null)}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700/50 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-500 rounded-xl transition-colors"
              >
                {confirmDialog.type === 'all' ? 'Delete All' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatSidebar;
