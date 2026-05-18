import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Lock,
  MessageSquare,
  Code2,
  Brain,
  GraduationCap,
  Mail,
  ChevronRight,
  Search,
  FileText,
  Layers,
} from 'lucide-react';
import { useState } from 'react';

const GithubIcon = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56C20.21 21.39 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const LinkedInIcon = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const APP_NAME = 'JavaMate';
const APP_TAGLINE = 'Your AI mentor for Java & Spring.';
const CONTACT_EMAIL = 'sanjay.dev45@gmail.com';
const GITHUB_URL = 'https://github.com/sanjaygupta45';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanjay-gupta-687552261/';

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
            className="lg:col-span-5 relative animate-fade-in-up animate-float-slow"
            style={{ animationDelay: '0.2s' }}
          >
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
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
                  className={`group relative overflow-hidden bg-gradient-to-br ${f.bg} border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5 animate-fade-in-up`}
                  style={{ animationDelay: `${0.05 + i * 0.08}s` }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
                  <div className="relative w-12 h-12 rounded-xl bg-slate-900/70 border border-slate-700/50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                    <Icon className={`${f.color} group-hover:scale-110 transition-transform`} size={22} />
                  </div>
                  <h3 className="relative text-white font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="relative text-slate-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to level up your Java?
          </h2>
          <p className="text-slate-400 mb-8">
            Free to use. Sign in with Google or email and start chatting in seconds.
          </p>
          <button
            onClick={onGetStarted}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.03] transition-all duration-300 animate-pulse-glow"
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
                  <GithubIcon size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800/60 flex items-center justify-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {APP_NAME}. Built with ❤️ for Java learners.</p>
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
