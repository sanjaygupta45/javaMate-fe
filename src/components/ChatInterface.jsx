import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Loader2, Sparkles, AlertTriangle, ArrowDown, Coffee } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { chatAPI, sessionAPI } from '../services/api';

const MAX_MESSAGES_PER_SESSION = 20;

// Java-focused suggestion dictionary for autocomplete
const JAVA_DICTIONARY = [
  // Java Keywords
  'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class',
  'const', 'continue', 'default', 'double', 'else', 'enum', 'extends', 'final',
  'finally', 'float', 'for', 'goto', 'if', 'implements', 'import', 'instanceof',
  'int', 'interface', 'long', 'native', 'new', 'null', 'package', 'private',
  'protected', 'public', 'return', 'short', 'static', 'strictfp', 'super', 'switch',
  'synchronized', 'this', 'throw', 'throws', 'transient', 'try', 'void', 'volatile', 'while',
  
  // Common Java Classes & Types
  'String', 'Integer', 'Boolean', 'Double', 'Float', 'Character', 'Long', 'Short', 'Byte',
  'Object', 'Class', 'System', 'Math', 'Thread', 'Runnable', 'Exception', 'Error',
  'ArrayList', 'LinkedList', 'HashMap', 'HashSet', 'TreeMap', 'TreeSet', 'Queue', 'Stack',
  'List', 'Map', 'Set', 'Collection', 'Iterator', 'Comparable', 'Comparator',
  'Optional', 'Stream', 'Collectors', 'Arrays', 'Collections', 'Objects',
  'StringBuilder', 'StringBuffer', 'Scanner', 'Random', 'File', 'Path', 'Files',
  'InputStream', 'OutputStream', 'Reader', 'Writer', 'BufferedReader', 'PrintWriter',
  
  // Java Concepts & Terms
  'inheritance', 'polymorphism', 'encapsulation', 'abstraction', 'constructor', 'destructor',
  'method', 'function', 'variable', 'parameter', 'argument', 'overloading', 'overriding',
  'multithreading', 'concurrency', 'synchronization', 'deadlock', 'semaphore', 'mutex',
  'exception', 'runtime', 'compile', 'compilation', 'debugging', 'breakpoint',
  'garbage', 'collection', 'memory', 'heap', 'stack', 'allocation', 'deallocation',
  'annotation', 'reflection', 'serialization', 'deserialization', 'lambda', 'functional',
  'recursion', 'iteration', 'algorithm', 'complexity', 'performance', 'optimization',
  'singleton', 'factory', 'observer', 'strategy', 'decorator', 'adapter', 'builder', 'prototype',
  'dependency', 'injection', 'inversion', 'coupling', 'cohesion', 'modular',
  
  // Common Programming Questions
  'difference', 'between', 'example', 'explain', 'implement', 'create', 'define', 'declare',
  'initialize', 'instantiate', 'compare', 'convert', 'iterate', 'traverse', 'search', 'sort',
  'reverse', 'palindrome', 'fibonacci', 'factorial', 'prime', 'binary', 'linear',
  'array', 'matrix', 'string', 'number', 'integer', 'character', 'object', 'reference',
  
  // Frameworks & Tools
  'Spring', 'SpringBoot', 'Hibernate', 'Maven', 'Gradle', 'JUnit', 'Mockito', 'TestNG',
  'JDBC', 'JPA', 'REST', 'API', 'JSON', 'XML', 'HTTP', 'HTTPS', 'servlet', 'JSP',
  
  // Common Methods
  'println', 'print', 'length', 'size', 'isEmpty', 'contains', 'indexOf', 'substring',
  'charAt', 'equals', 'compareTo', 'toString', 'hashCode', 'clone', 'notify', 'wait',
  'start', 'run', 'join', 'sleep', 'interrupt', 'getName', 'setName', 'getValue', 'setValue'
];

// Find best matching suggestion from dictionary
const findSuggestion = (query) => {
  if (!query || query.length < 2) return '';
  
  const lowerQuery = query.toLowerCase();
  
  // Find exact prefix match
  const match = JAVA_DICTIONARY.find(word => 
    word.toLowerCase().startsWith(lowerQuery) && word.toLowerCase() !== lowerQuery
  );
  
  if (match) {
    // Preserve case: if query starts with uppercase, capitalize suggestion
    const isUpperCase = query[0] === query[0].toUpperCase() && query[0] !== query[0].toLowerCase();
    const remaining = match.slice(query.length);
    return isUpperCase && match[0] === match[0].toLowerCase() 
      ? remaining 
      : remaining;
  }
  
  return '';
};

const ChatInterface = ({ sessionId, onMessageCountChange }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const textareaRef = useRef(null);

  const [suggestion, setSuggestion] = useState('');
  const [_currentWord, setCurrentWord] = useState('');

  // Calculate message count (only count user messages for the limit)
  const userMessageCount = messages.filter(m => m.role === 'user').length;
  const isAtLimit = userMessageCount >= MAX_MESSAGES_PER_SESSION;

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

  // Get suggestions from local Java dictionary (instant, no API call)
  const fetchSuggestions = useCallback((query) => {
    if (!query || query.length < 2) {
      setSuggestion('');
      return;
    }
    
    const match = findSuggestion(query);
    setSuggestion(match);
  }, []);

  // Debounced version of fetchSuggestions
  const debouncedFetchSuggestions = useCallback(
    (query) => {
      const timeoutId = setTimeout(() => fetchSuggestions(query), 50);
      return () => clearTimeout(timeoutId);
    },
    [fetchSuggestions]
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
      debouncedFetchSuggestions(lastWord);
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
      <div 
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-6 space-y-6 relative"
      >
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
            
            {/* Typing Indicator */}
            {isLoading && messages.length > 0 && !messages[messages.length - 1]?.content && (
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Coffee size={18} className="text-white" />
                </div>
                <div className="bg-slate-800/70 border border-slate-700/50 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-slate-400 text-sm ml-2">JavaMate is thinking...</span>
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
            className="fixed bottom-32 right-8 p-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-full shadow-lg shadow-black/30 transition-all hover:scale-105 z-20 group"
          >
            <ArrowDown size={20} className="text-slate-300 group-hover:text-orange-400" />
          </button>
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
