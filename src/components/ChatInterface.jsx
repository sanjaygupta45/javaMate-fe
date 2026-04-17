import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { chatAPI, sessionAPI } from '../services/api';

const MAX_MESSAGES_PER_SESSION = 20;

// Debounce helper function
const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

const ChatInterface = ({ sessionId, onMessageCountChange }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const [suggestion, setSuggestion] = useState('');
  const [currentWord, setCurrentWord] = useState('');

  // Calculate message count (only count user messages for the limit)
  const userMessageCount = messages.filter(m => m.role === 'user').length;
  const isAtLimit = userMessageCount >= MAX_MESSAGES_PER_SESSION;

  // Notify parent of message count changes
  useEffect(() => {
    if (onMessageCountChange) {
      onMessageCountChange(userMessageCount);
    }
  }, [userMessageCount, onMessageCountChange]);

  // Load session messages when sessionId changes
  useEffect(() => {
    if (sessionId) {
      loadSessionMessages(sessionId);
    } else {
      setMessages([]);
    }
  }, [sessionId]);

  const loadSessionMessages = async (sid) => {
    try {
      setIsLoadingHistory(true);
      const data = await sessionAPI.getSessionMessages(sid);
      
      // Transform backend messages to frontend format
      const formattedMessages = data.map((msg, index) => ({
        id: msg.messageId || `${sid}-${index}`,
        role: msg.role?.toLowerCase() || 'user',
        content: msg.content,
        timestamp: formatTimestamp(msg.createdAt),
        isStreaming: false,
      }));
      
      setMessages(formattedMessages);
    } catch (error) {
      console.error('Failed to load session messages:', error);
      // If session doesn't exist yet, that's okay - just start fresh
      setMessages([]);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const formatTimestamp = (dateString) => {
    if (!dateString) return formatTime();
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  // Fetch suggestions from Datamuse API
  const fetchSuggestions = useCallback(
    debounce(async (query) => {
      if (!query || query.length < 2) {
        setSuggestion('');
        return;
      }

      try {
        const response = await fetch(
          `https://api.datamuse.com/sug?s=${encodeURIComponent(query)}&max=1`
        );
        const data = await response.json();
        if (data.length > 0 && data[0].word.toLowerCase().startsWith(query.toLowerCase())) {
          // Only show the remaining part of the suggestion
          setSuggestion(data[0].word.slice(query.length));
        } else {
          setSuggestion('');
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestion('');
      }
    }, 150),
    []
  );

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    // Get the current word being typed
    const words = value.split(' ');
    const lastWord = words[words.length - 1];
    setCurrentWord(lastWord);

    if (lastWord && lastWord.length >= 2) {
      fetchSuggestions(lastWord);
    } else {
      setSuggestion('');
    }
  };

  // Accept suggestion with Tab or Right Arrow
  const handleKeyDown = (e) => {
    if ((e.key === 'Tab' || e.key === 'ArrowRight') && suggestion) {
      e.preventDefault();
      // Complete the word with the suggestion
      setInput(input + suggestion);
      setSuggestion('');
      setCurrentWord('');
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    } else if (e.key === 'Escape') {
      setSuggestion('');
    }
  };


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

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
    if (!input.trim() || isLoading || isAtLimit || !sessionId) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      timestamp: formatTime(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setSuggestion(''); // Clear suggestion on submit

    // Add placeholder for assistant response
    const assistantMessageId = Date.now() + 1;
    const assistantMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: formatTime(),
      isStreaming: true,
    };
    setMessages(prev => [...prev, assistantMessage]);

    // Use streaming API with sessionId
    await chatAPI.sendMessageStream(
      userMessage.content,
      sessionId,
      // onChunk
      (chunk) => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMessageId 
              ? { ...msg, content: msg.content + chunk }
              : msg
          )
        );
      },
      // onComplete
      () => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMessageId 
              ? { ...msg, isStreaming: false }
              : msg
          )
        );
        setIsLoading(false);
      },
      // onError
      (error) => {
        console.error('Stream error:', error);
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMessageId 
              ? { ...msg, content: 'Sorry, something went wrong. Please try again.', isStreaming: false }
              : msg
          )
        );
        setIsLoading(false);
      }
    );
  };

  const suggestedQuestions = [
    "What's the difference between JDK, JRE, and JVM?",
    "Explain OOP concepts in Java",
    "How does garbage collection work?",
    "What are Java Streams?",
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {isLoadingHistory ? (
          <div className="h-full flex flex-col items-center justify-center">
            <Loader2 size={32} className="animate-spin text-orange-500 mb-4" />
            <p className="text-slate-400">Loading chat history...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center mb-6 shadow-2xl shadow-orange-500/30">
              <Sparkles size={40} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Welcome to JavaMate
            </h2>
            <p className="text-slate-400 mb-8 max-w-md">
              Your AI-powered Java development assistant. Ask me anything about Java, Spring Boot, 
              microservices, or any Java ecosystem topic.
            </p>
            
            {/* Suggested questions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="p-4 text-left text-sm bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/30 rounded-xl text-slate-300 hover:text-white transition-all duration-200 group"
                >
                  <span className="text-orange-400 mr-2 group-hover:text-orange-300">→</span>
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm p-4">
        {/* Message limit warning */}
        {isAtLimit && (
          <div className="max-w-4xl mx-auto mb-3">
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
              <AlertTriangle size={18} />
              <span>You&apos;ve reached the 20 message limit for this session. Please start a new chat to continue.</span>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative">
          <div className={`relative flex items-end bg-slate-800/70 border rounded-2xl transition-all ${
            isAtLimit 
              ? 'border-red-500/30 opacity-60' 
              : 'border-slate-700/50 focus-within:border-orange-500/50 focus-within:ring-2 focus-within:ring-orange-500/20'
          }`}>
            {/* Ghost text container - matches textarea styling exactly */}
            <div className="absolute left-0 right-12 px-5 py-4 pointer-events-none overflow-hidden flex items-center" style={{ top: '50%', transform: 'translateY(-50%)' }}>
              <span className="invisible whitespace-pre">{input}</span>
              {suggestion && !isAtLimit && (
                <span className="text-slate-400 opacity-70">{suggestion}</span>
              )}
            </div>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={isAtLimit ? "Message limit reached - Start a new chat" : "Ask me anything about Java..."}
              rows={1}
              disabled={isAtLimit}
              className="flex-1 bg-transparent px-5 py-4 text-white placeholder-slate-400 resize-none focus:outline-none max-h-48 relative z-10 disabled:cursor-not-allowed"
              style={{ caretColor: 'white' }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading || isAtLimit}
              className="m-2 p-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:from-slate-600 disabled:to-slate-600 rounded-xl text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-500/20 disabled:shadow-none"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>
          {!isAtLimit && suggestion && (
            <p className="text-xs text-slate-500 text-center mt-2">
              Press <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-300">Tab</kbd> or <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-300">→</kbd> to accept suggestion
            </p>
          )}
          {!isAtLimit && !suggestion && (
            <p className="text-xs text-slate-500 text-center mt-2">
              JavaMate can make mistakes. Consider checking important information. ({MAX_MESSAGES_PER_SESSION - userMessageCount} messages remaining)
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
