import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Sparkles, AlertTriangle, ArrowDown, Coffee, Code2, Lightbulb, Rocket, BookOpen, Loader2 } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { chatAPI, sessionAPI } from '../services/api';
import { DEFAULT_MAX_MESSAGES_PER_SESSION } from '../config/appConfig';
import { extractApiErrorMessage } from '../services/error';

const MAX_MESSAGES_PER_SESSION = DEFAULT_MAX_MESSAGES_PER_SESSION;

const formatRole = (role) => {
  if (role === 'summary') return 'system';
  return role;
};

const ChatInterface = ({ sessionId, onMessageCountChange, onSessionResolved }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const textareaRef = useRef(null);
  const skipNextHistoryLoadForSessionRef = useRef(null);

  // Calculate message count (only count user messages for the limit)
  const userMessageCount = messages.filter(m => m.role === 'user').length;
  const isAtLimit = userMessageCount >= MAX_MESSAGES_PER_SESSION;
  const hasActiveStreamingAssistant = messages.some(
    (m) => m.role === 'assistant' && m.isStreaming
  );

  // Notify parent of message count changes
  useEffect(() => {
    if (onMessageCountChange) {
      onMessageCountChange(userMessageCount);
    }
  }, [userMessageCount, onMessageCountChange]);

  const formatTimestamp = useCallback((dateString) => {
    if (!dateString) {
      return new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    }
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }, []);

  // Load session messages when sessionId changes
  useEffect(() => {
    const loadMessages = async (sid) => {
      if (skipNextHistoryLoadForSessionRef.current === sid) {
        skipNextHistoryLoadForSessionRef.current = null;
        return;
      }

      try {
        setIsLoadingHistory(true);
        const data = await sessionAPI.getSessionMessages(sid);
        
        // Transform backend messages to frontend format
        const formattedMessages = data.map((msg, index) => ({
          id: msg.messageId || `${sid}-${index}`,
          role: formatRole(msg.role?.toLowerCase() || 'user'),
          content: msg.content,
          timestamp: formatTimestamp(msg.createdAt),
          isStreaming: false,
        })).filter((msg) => msg.role !== 'system' || msg.content);
        
        setMessages(formattedMessages);
      } catch (error) {
        console.error('Failed to load session messages:', error);
        setMessages([]);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    if (sessionId) {
      loadMessages(sessionId);
    } else {
      setMessages([]);
    }
  }, [sessionId, formatTimestamp]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Track scroll position to show/hide scroll button
  const handleScroll = useCallback(() => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setShowScrollButton(!isNearBottom && messages.length > 0);
    }
  }, [messages.length]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const formatTime = () => {
    return new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isAtLimit) return;
    const activeSessionId = sessionId || null;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      timestamp: formatTime(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const assistantMessageId = Date.now() + 1;
      const assistantPlaceholder = {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: formatTime(),
        isStreaming: true,
        sources: [],
        citations: [],
      };

      setMessages((prev) => [...prev, assistantPlaceholder]);

      let resolvedSessionId = activeSessionId;
      let resolvedSessionTitle = '';
      let streamError = null;

      const updateAssistantMessage = (updater) => {
        setMessages((prev) =>
          prev.map((message) => {
            if (message.id !== assistantMessageId) return message;
            const next = typeof updater === 'function' ? updater(message) : updater;
            return { ...message, ...next };
          })
        );
      };

      await chatAPI.sendMessageStream(userMessage.content, activeSessionId, {
        onToken: (tokenChunk) => {
          if (!tokenChunk) return;
          updateAssistantMessage((message) => ({
            content: `${message.content || ''}${tokenChunk}`,
          }));
        },
        onEvent: (event) => {
          if (!event || typeof event !== 'object') return;

          if (event.type === 'session') {
            if (event.sessionId) {
              resolvedSessionId = event.sessionId;
            }
            if (event.title) {
              resolvedSessionTitle = event.title;
            }
            return;
          }

          if (event.type === 'done') {
            if (event.sessionId) {
              resolvedSessionId = event.sessionId;
            }
            return;
          }

          if (event.type === 'error') {
            streamError = event.message || 'Sorry, something went wrong. Please try again.';
            return;
          }

          if (event.type === 'route') {
            return;
          }

          updateAssistantMessage((message) => {
            const next = {};

            if (event.type === 'tool') {
              const existingTools = Array.isArray(message.meta?.tools) ? message.meta.tools : [];
              const nextTool = {
                name: event.name || 'tool',
                args: event.args || {},
                results: Array.isArray(event.results) ? event.results : [],
              };

              next.meta = {
                ...(next.meta || message.meta || {}),
                tools: [...existingTools, nextTool],
              };

              if (Array.isArray(event.sources) && event.sources.length > 0) {
                next.sources = event.sources;
              }

              if (Array.isArray(event.citations) && event.citations.length > 0) {
                next.citations = event.citations;
              }
            }

            if (event.type === 'critique') {
              const existingCritiques = Array.isArray(message.meta?.critiques)
                ? message.meta.critiques
                : [];

              next.meta = {
                ...(next.meta || message.meta || {}),
                critiques: [
                  ...existingCritiques,
                  {
                    approved: Boolean(event.approved),
                    issues: Array.isArray(event.issues) ? event.issues : [],
                    suggestions: typeof event.suggestions === 'string' ? event.suggestions : '',
                    iteration: Number(event.iteration || 0),
                  },
                ],
              };
            }

            return next;
          });
        },
        onComplete: () => {
          updateAssistantMessage((message) => ({
            isStreaming: false,
            content: message.content?.trim() ? message.content : 'No response received.',
          }));
        },
        onError: (error) => {
          streamError = extractApiErrorMessage(error, 'Sorry, something went wrong. Please try again.');
        },
      });

      if (streamError) {
        updateAssistantMessage({
          isStreaming: false,
          content: streamError,
        });
      }

      const finalSessionId = resolvedSessionId || activeSessionId;
      if (finalSessionId && onSessionResolved) {
        // Prevent immediate redundant history fetch after first message creates a new session.
        skipNextHistoryLoadForSessionRef.current = finalSessionId;
        onSessionResolved({
          sessionId: finalSessionId,
          sessionTitle: resolvedSessionTitle,
          messageCount: userMessageCount + 1,
        });
      }
    } catch (error) {
      const errMsg = extractApiErrorMessage(error, 'Sorry, something went wrong. Please try again.');
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: errMsg,
          timestamp: formatTime(),
          isStreaming: false,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    { icon: <Code2 size={16} />, text: "What's the difference between JDK, JRE, and JVM?", color: "text-orange-400" },
    { icon: <Lightbulb size={16} />, text: "Explain OOP concepts in Java", color: "text-amber-400" },
    { icon: <Rocket size={16} />, text: "How does garbage collection work?", color: "text-violet-400" },
    { icon: <BookOpen size={16} />, text: "What are Java Streams?", color: "text-cyan-400" },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Messages area */}
      <div 
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-6 space-y-6 relative"
      >
        {isLoadingHistory ? (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-xl animate-pulse" />
              <Loader2 size={40} className="animate-spin text-orange-500 relative" />
            </div>
            <p className="text-slate-400 mt-4">Loading chat history...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            {/* Animated Logo */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-3xl blur-2xl animate-scale-pulse" />
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-2xl shadow-orange-500/30">
                <Sparkles size={44} className="text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-3">
              Welcome to <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">JavaMate</span>
            </h2>
            <p className="text-slate-400 mb-10 max-w-md leading-relaxed">
              Your AI Java mentor. Ask anything — from basic syntax to advanced architecture patterns.
            </p>
            
            {/* Suggested questions with modern cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
              {suggestedQuestions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => setInput(q.text)}
                  className="group relative p-4 text-left text-sm glass-light hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/40 rounded-2xl text-slate-300 hover:text-white transition-all duration-300 overflow-hidden"
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative flex items-start gap-3">
                    <span className={`${q.color} mt-0.5 group-hover:scale-110 transition-transform`}>{q.icon}</span>
                    <span className="leading-snug">{q.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <div key={message.id} className="animate-message-enter" style={{ animationDelay: `${index * 0.05}s` }}>
                <MessageBubble message={message} />
              </div>
            ))}
            
            {/* Fallback typing indicator (shown only when no streaming assistant bubble exists) */}
            {isLoading && !hasActiveStreamingAssistant && (
              <div className="flex gap-4 animate-message-enter">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Coffee size={20} className="text-white" />
                </div>
                <div className="glass border border-slate-700/50 rounded-2xl px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </>
        )}

        {/* Scroll to Bottom Button */}
        {showScrollButton && (
          <button
            onClick={scrollToBottom}
            className="fixed bottom-32 right-8 p-3 glass hover:bg-slate-700/70 border border-slate-600/50 rounded-full shadow-2xl shadow-black/40 transition-all duration-300 hover:scale-110 z-20 group"
          >
            <ArrowDown size={20} className="text-slate-300 group-hover:text-orange-400 transition-colors" />
          </button>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-slate-700/50 glass p-4">
        {/* Message limit warning */}
        {isAtLimit && (
          <div className="max-w-4xl mx-auto mb-3">
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-sm">
              <AlertTriangle size={20} />
              <span>You&apos;ve reached the 20 message limit. Start a new chat to continue.</span>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative">
          <div className={`relative flex items-end glass-light border rounded-2xl transition-all duration-300 ${
            isAtLimit 
              ? 'border-red-500/30 opacity-60' 
              : 'border-slate-700/50 focus-within:border-orange-500/50 focus-within:shadow-lg focus-within:shadow-orange-500/10'
          }`}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={isAtLimit ? "Message limit reached" : "Ask me anything about Java..."}
              rows={1}
              disabled={isAtLimit}
              className="flex-1 bg-transparent px-5 py-4 text-white placeholder-slate-500 resize-none focus:outline-none max-h-48 relative z-10 disabled:cursor-not-allowed"
              style={{ caretColor: '#f97316' }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading || isAtLimit}
              className="m-2 p-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:from-slate-700 disabled:to-slate-700 rounded-xl text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-orange-500/25 disabled:shadow-none hover:shadow-orange-500/40 hover:scale-105 active:scale-95"
            >
              <Send size={20} />
            </button>
          </div>
          {!isAtLimit && (
            <p className="text-xs text-slate-500 text-center mt-3">
              <span className="text-orange-400/70">{MAX_MESSAGES_PER_SESSION - userMessageCount}</span> messages remaining · JavaMate can make mistakes
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
