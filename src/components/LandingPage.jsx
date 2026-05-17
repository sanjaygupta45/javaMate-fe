import { 
  Sparkles,
  ArrowRight,
  CheckCircle,
  X,
  MessageSquare,
  Code2,
  Brain,
  Zap,
  BookOpen,
  GraduationCap,
  ChevronRight,
  Layers,
  Terminal,
  Cpu,
  ShieldCheck,
  Globe,
  Mail,
  FileText
} from 'lucide-react';
import { useState } from 'react';

const APP_NAME = 'JavaMate';
const SUPPORT_EMAIL = 'sanjay.dev45@gmail.com';

const LandingPage = ({ onGetStarted }) => {
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);

  const features = [
    {
      icon: <MessageSquare className="text-orange-400" />,
      title: "Intelligent Conversations",
      description: "Ask any Java question and receive clear, accurate explanations. From basic syntax to advanced patterns, JavaMate understands your queries.",
      gradient: "from-orange-500/20 to-amber-500/20"
    },
    {
      icon: <Code2 className="text-violet-400" />,
      title: "Code Examples & Solutions",
      description: "Get working code examples for any concept. See real implementations with detailed explanations to understand how things work.",
      gradient: "from-violet-500/20 to-purple-500/20"
    },
    {
      icon: <Brain className="text-cyan-400" />,
      title: "Concept Explanations",
      description: "Complex topics like OOP, multithreading, and design patterns explained in simple terms with practical analogies.",
      gradient: "from-cyan-500/20 to-blue-500/20"
    },
    {
      icon: <Zap className="text-yellow-400" />,
      title: "Instant Responses",
      description: "No waiting around. Get immediate answers powered by advanced AI that understands Java deeply.",
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      icon: <BookOpen className="text-emerald-400" />,
      title: "Best Practices Guidance",
      description: "Learn industry-standard coding conventions, clean code principles, and patterns used by professional developers.",
      gradient: "from-emerald-500/20 to-green-500/20"
    },
    {
      icon: <GraduationCap className="text-pink-400" />,
      title: "Learning Paths",
      description: "Structured guidance from beginner to advanced topics. Build a solid foundation and progress systematically.",
      gradient: "from-pink-500/20 to-rose-500/20"
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto flex flex-col relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-scale-pulse" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl animate-scale-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-scale-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Floating Icons */}
        <div className="absolute top-32 right-1/4 animate-float-slow opacity-20">
          <Terminal size={48} className="text-orange-400" />
        </div>
        <div className="absolute bottom-48 left-20 animate-float-reverse opacity-15" style={{ animationDelay: '1s' }}>
          <Cpu size={40} className="text-violet-400" />
        </div>
        <div className="absolute top-1/2 right-16 animate-float-slow opacity-10" style={{ animationDelay: '2s' }}>
          <Code2 size={56} className="text-cyan-400" />
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-orange-500/30 rounded-full mb-6 animate-fade-in-up">
                <div className="relative">
                  <Sparkles size={16} className="text-orange-400" />
                  <div className="absolute inset-0 animate-ping">
                    <Sparkles size={16} className="text-orange-400 opacity-50" />
                  </div>
                </div>
                <span className="text-orange-400 text-sm font-medium">AI-Powered Java Learning</span>
              </div>
              
              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Master Java with
                <span className="block mt-2 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent animate-text-gradient">
                  Your AI Mentor
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                From syntax basics to design patterns — get instant answers, working code examples, and explanations that actually make sense.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <button
                  onClick={onGetStarted}
                  className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl transition-all duration-300 shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2">
                    Start Learning Free
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button
                  onClick={() => setIsFeatureModalOpen(true)}
                  className="group px-6 py-4 glass hover:bg-slate-700/50 text-white font-semibold rounded-2xl transition-all duration-300 border border-slate-700/50 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/10 flex items-center justify-center gap-2"
                >
                  <Layers size={20} className="text-orange-400" />
                  View Features
                  <ChevronRight size={18} className="text-slate-400 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center lg:justify-start text-slate-500 text-sm animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                {[
                  { text: 'Free to Use' },
                  { text: 'No Credit Card' },
                  { text: 'Instant Access' },
                ].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
                    <CheckCircle size={14} className="text-emerald-400" />
                    <span className="text-slate-400">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Illustration */}
            <div className="hidden lg:block relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Verification Information Section */}
      <section id="verification" className="px-4 sm:px-6 lg:px-8 pb-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Public App Information</h2>
            <p className="text-slate-400 mt-2">
              This section is provided to make third-party verification and trust checks straightforward.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <article className="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-white font-semibold mb-2">App Identity</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                <strong>{APP_NAME}</strong> is a Java learning assistant web application focused on guided chat,
                practical code examples, and concept explanations for learners.
              </p>
            </article>

            <article className="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <Globe size={20} />
              </div>
              <h3 className="text-white font-semibold mb-2">Website & Domain</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Official public homepage:
                {' '}
                <a href="/" className="text-orange-400 hover:text-orange-300">java-mate-fe.vercel.app</a>
              </p>
              <p className="text-slate-400 text-xs mt-2">
                Verification uses this public site with linked legal and contact information.
              </p>
            </article>

            <article className="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                <Mail size={20} />
              </div>
              <h3 className="text-white font-semibold mb-2">Support Contact</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                For account, privacy, and verification queries, contact
                {' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-orange-400 hover:text-orange-300">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </article>
          </div>

          <div className="mt-4 bg-slate-900/60 border border-slate-700/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-white font-semibold mb-1">Legal</h3>
              <p className="text-slate-400 text-sm">Review our published policy documents.</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/privacy-policy.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-600/60 text-slate-200 hover:text-white hover:border-orange-500/50 transition-all"
              >
                <FileText size={16} />
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800/50 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt={`${APP_NAME} logo`}
              width="32"
              height="32"
              className="rounded-lg shadow-lg shadow-orange-500/20"
            />
            <span className="text-white font-semibold">{APP_NAME}</span>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-1">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} {APP_NAME}. Built with ❤️ for Java learners.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <span aria-hidden="true">•</span>
              <a href="/privacy-policy.html" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Features Panel - Right Floating */}
      {isFeatureModalOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFeatureModalOpen(false)}
          />
          
          {/* Floating Panel - Right Side */}
          <div className="absolute right-0 top-0 h-full w-full sm:w-1/2 max-w-2xl bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 shadow-2xl shadow-black/50 animate-slide-in-right">
            {/* Header */}
            <div className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 px-6 py-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">JavaMate Features</h2>
                <p className="text-slate-400 text-sm mt-1">Everything you need to master Java</p>
              </div>
              <button
                onClick={() => setIsFeatureModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto h-[calc(100vh-85px)]">
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className={`bg-gradient-to-br ${feature.gradient} border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600/50 transition-all hover:scale-[1.02]`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg mb-1">{feature.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA in panel */}
              <div className="mt-8 sticky bottom-0 pt-4 pb-2 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent">
                <button
                  onClick={() => {
                    setIsFeatureModalOpen(false);
                    onGetStarted();
                  }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-2xl transition-all shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 group"
                >
                  Get Started Now
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// SVG Illustration: Hero
const HeroIllustration = () => (
  <div className="relative">
    {/* Glow effects */}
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

      {/* Main chat window */}
      <rect x="80" y="50" width="340" height="280" rx="20" fill="#1e293b" stroke="#334155" strokeWidth="2" />
      
      {/* Chat header */}
      <rect x="80" y="50" width="340" height="50" rx="20" fill="#0f172a" />
      <rect x="80" y="80" width="340" height="20" fill="#0f172a" />
      <circle cx="110" cy="75" r="8" fill="#ef4444" />
      <circle cx="135" cy="75" r="8" fill="#eab308" />
      <circle cx="160" cy="75" r="8" fill="#22c55e" />
      <text x="250" y="80" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="600">JavaMate</text>

      {/* User message */}
      <rect x="200" y="120" width="200" height="40" rx="12" fill="url(#heroGrad1)" />
      <text x="300" y="145" textAnchor="middle" fill="white" fontSize="12">How do I use HashMap?</text>

      {/* AI response */}
      <rect x="100" y="175" width="240" height="70" rx="12" fill="#334155" />
      <text x="120" y="200" fill="#e2e8f0" fontSize="11">HashMap stores key-value pairs.</text>
      <text x="120" y="218" fill="#e2e8f0" fontSize="11">Here's an example:</text>
      <rect x="110" y="228" width="180" height="12" rx="4" fill="#475569" />

      {/* Code block */}
      <rect x="100" y="255" width="200" height="55" rx="8" fill="#0f172a" />
      <text x="115" y="275" fill="#f97316" fontSize="10" fontFamily="monospace">Map&lt;String, Integer&gt;</text>
      <text x="115" y="290" fill="#94a3b8" fontSize="10" fontFamily="monospace">  map = new HashMap&lt;&gt;();</text>

      {/* Coffee cup */}
      <g transform="translate(430, 80)">
        <rect x="0" y="10" width="35" height="40" rx="5" fill="url(#heroGrad1)" />
        <ellipse cx="17.5" cy="10" rx="17.5" ry="5" fill="#fbbf24" />
        <path d="M35 20 Q50 25 35 40" fill="none" stroke="url(#heroGrad1)" strokeWidth="4" />
      </g>

      {/* Java logo */}
      <g transform="translate(35, 150)">
        <circle cx="25" cy="25" r="25" fill="url(#heroGrad2)" opacity="0.8" />
        <text x="25" y="32" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">J</text>
      </g>

      {/* Sparkles */}
      <circle cx="450" cy="200" r="4" fill="#fbbf24">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="60" cy="280" r="3" fill="#a855f7">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="420" cy="300" r="5" fill="#06b6d4">
        <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Brain icon */}
      <g transform="translate(400, 260)">
        <circle cx="25" cy="25" r="22" fill="url(#heroGrad3)" opacity="0.8" />
        <path d="M20 20 Q25 15 30 20 Q35 25 30 30 Q25 35 20 30 Q15 25 20 20" fill="none" stroke="white" strokeWidth="2" />
        <path d="M22 25 L28 25" stroke="white" strokeWidth="1.5" />
      </g>
    </svg>
  </div>
);

export default LandingPage;
