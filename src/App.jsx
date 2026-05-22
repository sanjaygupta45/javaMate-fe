import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ChatProvider, useChat } from './context/ChatContext';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import ChatSidebar from './components/ChatSidebar';
import KnowledgeBase from './components/KnowledgeBase';
import AuthModal from './components/AuthModal';
import LandingPage from './components/LandingPage';

const AppContent = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isKnowledgeBaseOpen, setIsKnowledgeBaseOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  const {
    sessionId,
    messageCount,
    initializeChat,
    selectSession,
    setMessageCount,
    startNewSession,
    upsertSessionFromResponse,
    resetChat,
  } = useChat();

  useEffect(() => {
    if (isAuthenticated) {
      initializeChat();
    }
    if (!isAuthenticated) {
      resetChat();
    }
  }, [initializeChat, isAuthenticated, resetChat]);

  const handleSessionSelect = async (selectedSessionId) => {
    selectSession(selectedSessionId);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const handleNewSession = async () => {
    startNewSession();
  };

  const handleSessionResolved = useCallback(({ sessionId: resolvedSessionId, sessionTitle, messageCount: nextMessageCount }) => {
    upsertSessionFromResponse({
      sessionId: resolvedSessionId,
      sessionTitle,
      messageCount: nextMessageCount,
    });
  }, [upsertSessionFromResponse]);

  const handleMessageCountChange = useCallback((count) => {
    setMessageCount(count);
  }, [setMessageCount]);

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
          onOpenFeatures={() => setIsFeaturesOpen(true)}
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
                onSessionResolved={handleSessionResolved}
              />
            </div>
          </div>
        ) : (
          <LandingPage
            onGetStarted={() => setIsAuthModalOpen(true)}
            isFeaturesOpen={isFeaturesOpen}
            onOpenFeatures={() => setIsFeaturesOpen(true)}
            onCloseFeatures={() => setIsFeaturesOpen(false)}
          />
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
      <ChatProvider>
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
      </ChatProvider>
    </AuthProvider>
  );
};

export default App;
