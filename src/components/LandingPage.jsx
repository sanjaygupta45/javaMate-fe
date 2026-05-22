import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Code2,
  Brain,
  GraduationCap,
  Search,
  FileText,
  LayoutGrid,
  X,
} from 'lucide-react';

const APP_NAME = 'JavaMate';

const features = [
  {
    icon: MessageSquare,
    title: 'Intelligent conversations',
    description:
      'Ask anything from Java syntax to Spring Boot architecture. JavaMate replies in clear, beginner-friendly language.',
    color: 'text-orange-400',
    bg: 'from-orange-500/15 to-amber-500/10',
  },
  {
    icon: Code2,
    title: 'Code with a built-in critic',
    description:
      'A reflection loop drafts code, reviews it for issues, then revises — so the snippet you see is the second draft, not the first.',
    color: 'text-violet-400',
    bg: 'from-violet-500/15 to-purple-500/10',
  },
  {
    icon: FileText,
    title: 'Chat with your notes',
    description:
      'Upload your own PDFs, READMEs and notes. Answers are grounded in your material, with per-user isolation.',
    color: 'text-emerald-400',
    bg: 'from-emerald-500/15 to-green-500/10',
  },
  {
    icon: Search,
    title: 'Up-to-date web search',
    description:
      'When fresh information is needed, the web-search agent fetches recent results so answers reflect today’s ecosystem.',
    color: 'text-cyan-400',
    bg: 'from-cyan-500/15 to-sky-500/10',
  },
  {
    icon: GraduationCap,
    title: 'Roadmaps & interview prep',
    description:
      'Specialised agents help you plan what to learn next and practise typical fresher-level Java interview questions.',
    color: 'text-pink-400',
    bg: 'from-pink-500/15 to-rose-500/10',
  },
  {
    icon: Brain,
    title: 'Multi-agent routing',
    description:
      'A supervisor picks the right specialist (or two in parallel) per query, instead of cramming everything into one prompt.',
    color: 'text-yellow-400',
    bg: 'from-yellow-500/15 to-amber-500/10',
  },
];

const LandingPage = ({
  onGetStarted,
  isFeaturesOpen: isFeaturesOpenProp,
  onOpenFeatures,
  onCloseFeatures,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isFeaturesOpen = isFeaturesOpenProp ?? internalOpen;
  const openFeatures = onOpenFeatures ?? (() => setInternalOpen(true));
  const closeFeatures = onCloseFeatures ?? (() => setInternalOpen(false));

  return (
    <div className="flex-1 overflow-y-auto flex flex-col relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-orange-500/20 rounded-full blur-3xl animate-scale-pulse" />
        <div
          className="absolute top-40 right-0 w-[32rem] h-[32rem] bg-violet-500/15 rounded-full blur-3xl animate-scale-pulse"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[26rem] h-[26rem] bg-cyan-500/10 rounded-full blur-3xl animate-scale-pulse"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* HERO */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-orange-500/30 rounded-full mb-6 animate-fade-in-up hover:scale-105 transition-transform">
              <span className="relative inline-flex">
                <Sparkles size={16} className="text-orange-400" />
                <span className="absolute inset-0 animate-ping opacity-60">
                  <Sparkles size={16} className="text-orange-400" />
                </span>
              </span>
              <span className="text-orange-300 text-sm font-medium">
                AI mentor for Java & Spring developers
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.05] tracking-tight animate-fade-in-up"
              style={{ animationDelay: '0.05s' }}
            >
              Learn Java the way
              <span className="block mt-2 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent animate-text-gradient">
                a senior would teach you.
              </span>
            </h1>

            <p
              className="text-lg sm:text-xl text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.15s' }}
            >
              {APP_NAME} is a multi-agent assistant built specifically for beginner and
              fresher Java developers. Ask anything, upload your own notes, and get
              answers grounded in your material — not generic blog posts.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 animate-fade-in-up"
              style={{ animationDelay: '0.25s' }}
            >
              <button
                onClick={onGetStarted}
                className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl transition-all duration-300 shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  Sign in & start learning
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <button
                onClick={openFeatures}
                className="group px-8 py-4 bg-slate-800/60 hover:bg-slate-800 text-white font-semibold rounded-2xl border border-slate-700/70 hover:border-slate-600 transition-all duration-300 hover:scale-[1.02]"
              >
                <span className="flex items-center justify-center gap-2">
                  <LayoutGrid size={18} className="text-orange-400 group-hover:rotate-6 transition-transform" />
                  See features
                </span>
              </button>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start text-slate-500 text-sm animate-fade-in-up"
              style={{ animationDelay: '0.35s' }}
            >
              {[
                { text: 'Free to use' },
                { text: 'No credit card' },
                { text: 'Instant access' },
              ].map((b, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/50"
                >
                  <CheckCircle size={14} className="text-emerald-400" />
                  <span className="text-slate-300">{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="lg:col-span-5 relative animate-fade-in-up animate-float-slow"
            style={{ animationDelay: '0.2s' }}
          >
            <HeroChatPreview />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 mt-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-800/50">
        <p className="text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} {APP_NAME}. Built with{' '}
          <span aria-label="love" className="text-red-500">♥</span> for Java learners.
        </p>
      </footer>

      {/* FEATURES MODAL */}
      {isFeaturesOpen && (
        <FeaturesModal onClose={closeFeatures} />
      )}
    </div>
  );
};

const FeaturesModal = ({ onClose }) => {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Initial focus on close button
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in-up"
      style={{ animationDuration: '0.2s' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="features-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 shadow-2xl shadow-orange-500/10"
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8 pb-4 border-b border-slate-800/60">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 mb-3">
              <Sparkles size={14} className="text-orange-400" />
              <span className="text-orange-300 text-xs font-medium">What you get</span>
            </div>
            <h2
              id="features-modal-title"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
            >
              Built for the way you actually learn
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
              Six specialist agents, each with a tight role. A supervisor picks the right
              one per question, so you always get a focused answer.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-10 h-10 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 hover:border-slate-600 text-slate-300 hover:text-white flex items-center justify-center transition-all hover:rotate-90 duration-300"
          >
            <X size={18} />
          </button>
        </div>

        {/* Grid */}
        <div className="relative px-6 sm:px-8 py-6 overflow-y-auto max-h-[calc(90vh-9rem)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className={`group relative overflow-hidden bg-gradient-to-br ${f.bg} border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5 animate-fade-in-up`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
                  <div className="relative w-11 h-11 rounded-xl bg-slate-900/70 border border-slate-700/50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                    <Icon className={`${f.color}`} size={20} />
                  </div>
                  <h3 className="relative text-white font-semibold text-base mb-1.5">{f.title}</h3>
                  <p className="relative text-slate-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const CHAT_SCRIPT = [
  { role: 'user', text: 'How do I use HashMap in Java?' },
  {
    role: 'agent',
    text:
      'A HashMap stores key→value pairs in O(1) average time. Quick example:',
    code: `Map<String, Integer> ages = new HashMap<>();
ages.put("Sanjay", 24);
int age = ages.get("Sanjay"); // 24`,
  },
  { role: 'user', text: 'What if the key doesn’t exist?' },
  {
    role: 'agent',
    text: 'Use getOrDefault to avoid nulls — cleaner than a null check.',
    code: `int views = ages.getOrDefault("Unknown", 0);`,
  },
];

const TYPE_SPEED = 12;         // ms per character
const PAUSE_BETWEEN = 1200;    // ms between messages
const RESTART_DELAY = 3500;    // ms before restart

const useTypewriter = () => {
  const [messages, setMessages] = useState([]); // { role, text, code? }
  const [typingIndex, setTypingIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });

    const run = async () => {
      while (!cancelled) {
        setMessages([]);
        for (let i = 0; i < CHAT_SCRIPT.length; i++) {
          if (cancelled) return;
          const msg = CHAT_SCRIPT[i];
          setTypingIndex(i);

          if (reducedMotion) {
            setMessages((prev) => [...prev, msg]);
            await wait(600);
            continue;
          }

          // Type characters
          const full = msg.text;
          setMessages((prev) => [...prev, { ...msg, text: '', code: undefined }]);
          for (let c = 1; c <= full.length; c++) {
            if (cancelled) return;
            const slice = full.slice(0, c);
            setMessages((prev) => {
              const next = [...prev];
              next[next.length - 1] = { ...msg, text: slice, code: undefined };
              return next;
            });
            await wait(TYPE_SPEED);
          }
          // Reveal code (if any) after text
          if (msg.code) {
            await wait(250);
            setMessages((prev) => {
              const next = [...prev];
              next[next.length - 1] = { ...msg };
              return next;
            });
          }
          await wait(PAUSE_BETWEEN);
        }
        await wait(RESTART_DELAY);
      }
    };

    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  return { messages, typingIndex };
};

const HeroChatPreview = () => {
  const { messages } = useTypewriter();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute -inset-6 bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-violet-500/20 blur-3xl rounded-3xl pointer-events-none" />

      <div
        className="relative rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-900/90 shadow-2xl shadow-orange-500/10"
        aria-label="Animated preview of a JavaMate conversation"
        role="img"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-950/80 border-b border-slate-800">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <div className="flex-1 text-center text-xs text-slate-400 font-medium">
            JavaMate · Live demo
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            online
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="px-4 py-5 space-y-3 h-[380px] overflow-y-auto scroll-smooth"
        >
          {messages.map((m, i) => (
            <ChatBubble key={i} role={m.role} text={m.text} code={m.code} />
          ))}
        </div>

        {/* Input mock */}
        <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center gap-3">
          <div className="flex-1 px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-500 text-sm">
            Ask anything about Java…
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <ArrowRight size={18} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatBubble = ({ role, text, code }) => {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
          isUser
            ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-br-sm'
            : 'bg-slate-800/80 text-slate-100 border border-slate-700/60 rounded-bl-sm'
        }`}
      >
        <p className="whitespace-pre-wrap">
          {text}
          {!isUser && text && !code && <Caret />}
          {isUser && text && <Caret />}
        </p>
        {code && (
          <pre className="mt-2 px-3 py-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] text-orange-300 font-mono overflow-x-auto">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
};

const Caret = () => (
  <span className="inline-block w-[2px] h-[1em] align-[-2px] ml-0.5 bg-current animate-pulse" />
);

export default LandingPage;
