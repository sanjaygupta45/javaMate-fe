import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Lock,
  MessageSquare,
  Code2,
  Brain,
  Zap,
  BookOpen,
  GraduationCap,
  Mail,
  Github,
  ChevronRight,
  Search,
  FileText,
  Network,
  Layers,
  Workflow,
} from 'lucide-react';
import { useState } from 'react';

const APP_NAME = 'JavaMate';
const APP_TAGLINE = 'Your AI mentor for Java & Spring.';
const CONTACT_EMAIL = 'sanjay.dev45@gmail.com';
const GITHUB_URL = 'https://github.com/sanjaygupta45/javaMate-fe';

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

const flow = [
  {
    icon: Workflow,
    title: '1. You ask',
    text: 'Type a question, paste code, or upload a PDF of your notes.',
  },
  {
    icon: Network,
    title: '2. We route',
    text: 'A supervisor agent picks the right specialist — RAG, code-gen, web search, roadmap, or interview prep.',
  },
  {
    icon: Layers,
    title: '3. We answer',
    text: 'You get a streaming reply grounded in your material, recent web results, and Java best practice.',
  },
];

const LandingPage = ({ onGetStarted }) => {
  const [showFeatures, setShowFeatures] = useState(false);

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
            <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-orange-500/30 rounded-full mb-6 animate-fade-in-up">
              <Sparkles size={16} className="text-orange-400" />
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
                onClick={() => setShowFeatures(true)}
                className="group px-6 py-4 glass hover:bg-slate-700/50 text-white font-semibold rounded-2xl transition-all duration-300 border border-slate-700/50 hover:border-orange-500/50 flex items-center justify-center gap-2"
              >
                <Layers size={20} className="text-orange-400" />
                See all features
                <ChevronRight size={18} className="text-slate-400 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start text-slate-500 text-sm animate-fade-in-up"
              style={{ animationDelay: '0.35s' }}
            >
              {[
                { icon: CheckCircle, text: 'Free to use' },
                { icon: ShieldCheck, text: 'Google Sign-In' },
                { icon: Lock, text: 'Your data stays yours' },
              ].map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/50"
                  >
                    <Icon size={14} className="text-emerald-400" />
                    <span className="text-slate-300">{b.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="lg:col-span-5 relative animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              Built for the way you actually learn
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Six specialist agents, each with a tight role. A supervisor picks the right
              one per question, so you always get a focused answer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className={`group relative overflow-hidden bg-gradient-to-br ${f.bg} border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-all hover:-translate-y-0.5`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900/70 border border-slate-700/50 flex items-center justify-center mb-4">
                    <Icon className={f.color} size={22} />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
              How it works
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A simple, transparent flow under the hood.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {flow.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/30 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-orange-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRIVACY / TRUST — important for Google verification */}
      <section
        id="privacy"
        className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-slate-700/50 rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                <ShieldCheck size={20} className="text-emerald-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Your data, on your terms
              </h2>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {APP_NAME} only requests the minimum information needed to sign you in and
              run the app. When you choose <strong className="text-white">Sign in with Google</strong>,
              we request the standard <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-xs">openid</code>,{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-xs">email</code> and{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-xs">profile</code>{' '}
              scopes — nothing more. We never access Gmail, Drive, Calendar or any other
              Google product on your behalf.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 text-slate-300 text-sm">
              {[
                'Google account data is used only to create your JavaMate account and personalise the UI.',
                'JavaMate complies with the Google API Services User Data Policy, including Limited Use.',
                'Your chat history and uploaded documents are isolated per user and deletable at any time.',
                'No selling of personal data. No ads. No training third-party models on your content.',
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/privacy-policy.html"
                className="px-4 py-2 rounded-xl border border-slate-700/70 text-slate-200 hover:text-white hover:border-orange-500/50 text-sm transition-colors"
              >
                Read the Privacy Policy
              </a>
              <a
                href="/terms-of-service.html"
                className="px-4 py-2 rounded-xl border border-slate-700/70 text-slate-200 hover:text-white hover:border-orange-500/50 text-sm transition-colors"
              >
                Read the Terms of Service
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to level up your Java?
          </h2>
          <p className="text-slate-400 mb-8">
            Free to use. Sign in with Google or email and start chatting in seconds.
          </p>
          <button
            onClick={onGetStarted}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all"
          >
            Get started
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/logo.svg"
                alt={`${APP_NAME} logo`}
                width="32"
                height="32"
                className="rounded-lg shadow-lg shadow-orange-500/20"
              />
              <span className="text-white font-semibold">{APP_NAME}</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">{APP_TAGLINE}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={onGetStarted}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Sign in
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowFeatures(true)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <a href="#privacy" className="text-slate-400 hover:text-white transition-colors">
                  How we use your data
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/privacy-policy.html"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service.html"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Mail size={14} /> {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Github size={14} /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
          <p>Built with Java 21, Spring AI and React.</p>
        </div>
      </footer>

      {/* Features panel */}
      {showFeatures && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowFeatures(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full sm:w-1/2 max-w-2xl bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl animate-slide-in-right overflow-y-auto">
            <div className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 px-6 py-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">JavaMate features</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Everything you need to master Java
                </p>
              </div>
              <button
                onClick={() => setShowFeatures(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-all"
                aria-label="Close"
              >
                <ChevronRight size={22} className="rotate-180" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className={`bg-gradient-to-br ${f.bg} border border-slate-700/50 rounded-2xl p-5`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0">
                        <Icon className={f.color} size={22} />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg mb-1">{f.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          {f.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <button
                onClick={() => {
                  setShowFeatures(false);
                  onGetStarted();
                }}
                className="w-full mt-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-2xl transition-all shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 group"
              >
                Get started now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const HeroIllustration = () => (
  <div className="relative">
    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 blur-3xl rounded-full" />
    <svg viewBox="0 0 500 400" className="w-full h-auto relative z-10">
      <defs>
        <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="heroGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>

      <rect x="80" y="50" width="340" height="280" rx="20" fill="#1e293b" stroke="#334155" strokeWidth="2" />
      <rect x="80" y="50" width="340" height="50" rx="20" fill="#0f172a" />
      <rect x="80" y="80" width="340" height="20" fill="#0f172a" />
      <circle cx="110" cy="75" r="8" fill="#ef4444" />
      <circle cx="135" cy="75" r="8" fill="#eab308" />
      <circle cx="160" cy="75" r="8" fill="#22c55e" />
      <text x="250" y="80" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="600">JavaMate</text>

      <rect x="200" y="120" width="200" height="40" rx="12" fill="url(#heroGrad1)" />
      <text x="300" y="145" textAnchor="middle" fill="white" fontSize="12">How do I use HashMap?</text>

      <rect x="100" y="175" width="240" height="70" rx="12" fill="#334155" />
      <text x="120" y="200" fill="#e2e8f0" fontSize="11">HashMap stores key-value pairs.</text>
      <text x="120" y="218" fill="#e2e8f0" fontSize="11">Here's an example:</text>
      <rect x="110" y="228" width="180" height="12" rx="4" fill="#475569" />

      <rect x="100" y="255" width="200" height="55" rx="8" fill="#0f172a" />
      <text x="115" y="275" fill="#f97316" fontSize="10" fontFamily="monospace">Map&lt;String, Integer&gt;</text>
      <text x="115" y="290" fill="#94a3b8" fontSize="10" fontFamily="monospace">  map = new HashMap&lt;&gt;();</text>

      <g transform="translate(430, 80)">
        <rect x="0" y="10" width="35" height="40" rx="5" fill="url(#heroGrad1)" />
        <ellipse cx="17.5" cy="10" rx="17.5" ry="5" fill="#fbbf24" />
        <path d="M35 20 Q50 25 35 40" fill="none" stroke="url(#heroGrad1)" strokeWidth="4" />
      </g>

      <g transform="translate(35, 150)">
        <circle cx="25" cy="25" r="25" fill="url(#heroGrad2)" opacity="0.85" />
        <text x="25" y="32" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">J</text>
      </g>

      <circle cx="450" cy="200" r="4" fill="#fbbf24">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="60" cy="280" r="3" fill="#a855f7">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="420" cy="300" r="5" fill="#06b6d4">
        <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
      </circle>

      <g transform="translate(400, 260)">
        <circle cx="25" cy="25" r="22" fill="url(#heroGrad3)" opacity="0.85" />
        <path d="M20 20 Q25 15 30 20 Q35 25 30 30 Q25 35 20 30 Q15 25 20 20" fill="none" stroke="white" strokeWidth="2" />
        <path d="M22 25 L28 25" stroke="white" strokeWidth="1.5" />
      </g>
    </svg>
  </div>
);

export default LandingPage;
