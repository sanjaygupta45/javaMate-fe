import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Coffee, User, Copy, Check, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react';
import { useState } from 'react';

// Code Block with Copy Button
const CodeBlock = ({ children, className }) => {
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, '');
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group/code my-3">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-700/80 hover:bg-slate-600 opacity-0 group-hover/code:opacity-100 transition-all text-slate-400 hover:text-white z-10"
        title="Copy code"
      >
        {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
      </button>
      <pre className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 overflow-x-auto">
        <code className={`text-sm text-slate-200 ${className || ''}`}>
          {children}
        </code>
      </pre>
    </div>
  );
};

const MessageBubble = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'like' | 'dislike' | null
  const [showSources, setShowSources] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const isAssistant = message.role === 'assistant';
  const isStreamingPending = isAssistant && message.isStreaming && !message.content?.trim();
  const hasMeta = Boolean(
    message.meta?.tools?.length ||
      message.meta?.critiques?.length ||
      message.sources?.length ||
      message.citations?.length
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedback = (type) => {
    setFeedback(feedback === type ? null : type);
    // TODO: Send feedback to backend
  };

  return (
    <div className={`flex gap-4 ${isAssistant ? '' : 'flex-row-reverse'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${
        isAssistant 
          ? 'bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg shadow-orange-500/20' 
          : 'bg-gradient-to-br from-slate-600 to-slate-700'
      }`}>
        {isAssistant ? (
          <Coffee size={18} className="text-white" />
        ) : (
          <User size={18} className="text-white" />
        )}
      </div>

      {/* Message content */}
      <div className={`max-w-[85%] ${isAssistant && !isStreamingPending ? 'flex-1' : ''}`}>
        <div className={`relative group rounded-2xl px-4 py-3 ${
          isAssistant 
            ? 'bg-slate-800/70 border border-slate-700/50' 
            : 'bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 inline-block'
        }`}>
          {/* Copy button for assistant messages */}
          {isAssistant && !message.isStreaming && (
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-700/50 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-white"
              title="Copy message"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            </button>
          )}
          
          {/* Markdown content */}
          {isStreamingPending ? (
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          ) : (
            <div className={`prose prose-invert prose-sm max-w-none ${
              isAssistant ? 'text-slate-200' : 'text-white'
            }`}>
              {isAssistant ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    // Table components for proper rendering
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-4">
                        <table className="min-w-full border-collapse border border-slate-600 rounded-lg overflow-hidden">
                          {children}
                        </table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className="bg-slate-700/80">
                        {children}
                      </thead>
                    ),
                    tbody: ({ children }) => (
                      <tbody className="divide-y divide-slate-600">
                        {children}
                      </tbody>
                    ),
                    tr: ({ children }) => (
                      <tr className="hover:bg-slate-700/30 transition-colors">
                        {children}
                      </tr>
                    ),
                    th: ({ children }) => (
                      <th className="px-4 py-3 text-left text-sm font-semibold text-orange-300 border-b border-slate-600">
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td className="px-4 py-3 text-sm text-slate-300 border-b border-slate-700/50">
                        {children}
                      </td>
                    ),
                    hr: () => <hr className="my-4 border-slate-600" />,
                    code: ({ inline, className, children, ...props }) => {
                      return inline ? (
                        <code className="bg-slate-700 px-1.5 py-0.5 rounded text-orange-300 text-sm" {...props}>
                          {children}
                        </code>
                      ) : (
                        <CodeBlock className={className}>{children}</CodeBlock>
                      );
                    },
                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-2">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-2">{children}</ol>,
                    li: ({ children }) => <li className="text-slate-300">{children}</li>,
                    h1: ({ children }) => <h1 className="text-xl font-bold text-white mb-2">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-lg font-bold text-white mb-2">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-base font-bold text-white mb-2">{children}</h3>,
                    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                    a: ({ children, href }) => (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 underline">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              ) : (
                <p>{message.content}</p>
              )}
            </div>
          )}

          {/* Streaming indicator */}
          {message.isStreaming && (
            <span className="inline-block w-2 h-4 bg-orange-400 rounded-sm animate-pulse ml-1" />
          )}
        </div>

        {isAssistant && hasMeta && (
          <div className="mt-2 space-y-2 text-xs">
            {message.meta?.tools?.length > 0 && (
              <div className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-slate-300">
                <span className="text-slate-400">Tools:</span>{' '}
                {message.meta.tools.map((tool) => tool.name).join(', ')}
              </div>
            )}

            {message.meta?.critiques?.length > 0 && (
              <div className="rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-slate-300">
                <span className="text-slate-400">Critique cycles:</span> {message.meta.critiques.length}
              </div>
            )}

            {Array.isArray(message.sources) && message.sources.length > 0 && (
              <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-cyan-100">
                <button
                  onClick={() => setShowSources((prev) => !prev)}
                  className="font-medium text-cyan-200 hover:text-cyan-100"
                >
                  Sources ({message.sources.length}) {showSources ? '▲' : '▼'}
                </button>
                {showSources && (
                  <div className="mt-2 space-y-1">
                    {message.sources.map((source, index) => (
                      <a
                        key={`${source.url}-${index}`}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate text-cyan-300 hover:text-cyan-200 underline"
                      >
                        {source.title || source.url}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {Array.isArray(message.citations) && message.citations.length > 0 && (
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-amber-100">
                <button
                  onClick={() => setShowCitations((prev) => !prev)}
                  className="font-medium text-amber-200 hover:text-amber-100"
                >
                  Knowledge citations ({message.citations.length}) {showCitations ? '▲' : '▼'}
                </button>
                {showCitations && (
                  <div className="mt-2 space-y-1">
                    {message.citations.map((citation, index) => (
                      <div key={`${citation.url || citation.title || 'citation'}-${index}`} className="space-y-0.5">
                        {(citation.url || citation.title) && (
                          <a
                            href={citation.url}
                            target="_blank"
                            rel="noreferrer"
                            className="block truncate text-amber-300 hover:text-amber-200 underline"
                          >
                            {citation.title || citation.url}
                          </a>
                        )}
                        {citation.snippet && (
                          <p className="text-amber-200/90">{citation.snippet}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* Footer: Timestamp + Feedback */}
        <div className={`flex items-center gap-3 mt-1.5 ${isAssistant ? '' : 'justify-end'}`}>
          <p className="text-xs text-slate-500">
            {message.timestamp}
          </p>
          
          {/* Feedback buttons for assistant messages */}
          {isAssistant && !message.isStreaming && message.content && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleFeedback('like')}
                className={`p-1 rounded-md transition-all ${
                  feedback === 'like' 
                    ? 'text-green-400 bg-green-500/10' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
                }`}
                title="Good response"
              >
                <ThumbsUp size={14} />
              </button>
              <button
                onClick={() => handleFeedback('dislike')}
                className={`p-1 rounded-md transition-all ${
                  feedback === 'dislike' 
                    ? 'text-red-400 bg-red-500/10' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
                }`}
                title="Bad response"
              >
                <ThumbsDown size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
