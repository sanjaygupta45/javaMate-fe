import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import ChatSidebar from './components/ChatSidebar';
import KnowledgeBase from './components/KnowledgeBase';
import AuthModal from './components/AuthModal';
import LandingPage from './components/LandingPage';
import { sessionAPI } from './services/api';

const AppContent = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isKnowledgeBaseOpen, setIsKnowledgeBaseOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [sessionId, setSessionId] = useState(null);
  const [messageCount, setMessageCount] = useState(0);
  const { isAuthenticated, isLoading } = useAuth();

  const initializeSession = useCallback(async () => {
    try {
      // Try to get existing sessions first
      const sessions = await sessionAPI.listSessions();
      if (sessions && sessions.length > 0) {
        // Use the most recent session
        setSessionId(sessions[0].sessionId);
        setMessageCount(sessions[0].messageCount || 0);
      } else {
        // Create a new session
        const newSession = await sessionAPI.createSession();
        setSessionId(newSession.sessionId);
        setMessageCount(0);
      }
    } catch (error) {
      console.error('Failed to initialize session:', error);
      // Create a new session as fallback
      try {
        const newSession = await sessionAPI.createSession();
        setSessionId(newSession.sessionId);
        setMessageCount(0);
      } catch (e) {
        console.error('Failed to create fallback session:', e);
      }
    }
  }, []);

  // Initialize session when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !sessionId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Async initialization is intentional
      initializeSession();
    }
    if (!isAuthenticated) {
      setSessionId(null);
      setMessageCount(0);
    }
  }, [isAuthenticated, sessionId, initializeSession]);

  const handleSessionSelect = async (selectedSessionId) => {
    setSessionId(selectedSessionId);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const handleNewSession = (newSessionId) => {
    setSessionId(newSessionId);
    setMessageCount(0);
  };

  const handleMessageCountChange = useCallback((count) => {
    setMessageCount(count);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
          <p className="text-slate-400">Loading JavaMate...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col h-screen">
        <Header 
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onToggleKnowledgeBase={() => setIsKnowledgeBaseOpen(!isKnowledgeBaseOpen)}
          onToggleMobileMenu={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {isAuthenticated ? (
          <div className="flex-1 flex overflow-hidden">
            {/* Chat Sidebar */}
            <ChatSidebar 
              isOpen={isSidebarOpen}
              onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
              currentSessionId={sessionId}
              onSessionSelect={handleSessionSelect}
              onNewSession={handleNewSession}
              messageCount={messageCount}
            />
            
            {/* Chat Interface - add left margin when sidebar is open */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${
              isSidebarOpen ? 'lg:ml-72' : ''
            }`}>
              <ChatInterface 
                sessionId={sessionId}
                onMessageCountChange={handleMessageCountChange}
              />
            </div>
          </div>
        ) : (
          <LandingPage onGetStarted={() => setIsAuthModalOpen(true)} />
        )}
      </div>

      {/* Knowledge Base Sidebar */}
      {isAuthenticated && (
        <>
          <KnowledgeBase 
            isOpen={isKnowledgeBaseOpen} 
            onClose={() => setIsKnowledgeBaseOpen(false)} 
          />
          {/* Backdrop for mobile */}
          {isKnowledgeBaseOpen && (
            <div 
              className="fixed inset-0 bg-black/50 z-30 sm:hidden"
              onClick={() => setIsKnowledgeBaseOpen(false)}
            />
          )}
        </>
      )}

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <AppContent />
    </AuthProvider>
  );
};

export default App;
