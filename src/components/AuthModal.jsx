import { useEffect, useRef, useState } from 'react';
import { X, Mail, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GOOGLE_CLIENT_ID } from '../config/appConfig';
import { extractApiErrorMessage } from '../services/error';

const APP_NAME = 'JavaMate';

const GOOGLE_GSI_SCRIPT = 'https://accounts.google.com/gsi/client';
let googleScriptPromise = null;

const loadGoogleScript = () => {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google sign-in is only available in browser environments.'));
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  if (!googleScriptPromise) {
    googleScriptPromise = new Promise((resolve, reject) => {
      const existingScript = document.querySelector(`script[src="${GOOGLE_GSI_SCRIPT}"]`);
      if (existingScript) {
        existingScript.addEventListener('load', () => resolve(), { once: true });
        existingScript.addEventListener('error', () => reject(new Error('Failed to load Google sign-in script')), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = GOOGLE_GSI_SCRIPT;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google sign-in script'));
      document.head.appendChild(script);
    });
  }

  return googleScriptPromise;
};

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const googleButtonContainerRef = useRef(null);
  const { login, register, loginWithGoogle } = useAuth();

  useEffect(() => {
    let isCancelled = false;

    if (!isOpen || !GOOGLE_CLIENT_ID || !googleButtonContainerRef.current) {
      return undefined;
    }

    const handleGoogleCallback = async (googleResponse) => {
      if (isCancelled) return;

      if (!googleResponse?.credential) {
        setError('Google sign-in failed to provide a token. Please try again.');
        return;
      }

      setError('');
      setIsLoading(true);

      try {
        await loginWithGoogle(googleResponse.credential);
        if (isCancelled) return;
        onClose();
        setEmail('');
      } catch (err) {
        if (!isCancelled) {
          setError(extractApiErrorMessage(err, 'Google sign-in failed. Please try again.'));
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadGoogleScript()
      .then(() => {
        if (isCancelled || !googleButtonContainerRef.current || !window.google?.accounts?.id) {
          return;
        }

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCallback,
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        googleButtonContainerRef.current.innerHTML = '';
        window.google.accounts.id.renderButton(googleButtonContainerRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          width: 320,
        });
      })
      .catch(() => {
        if (!isCancelled) {
          setError('Unable to initialize Google sign-in right now.');
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [isOpen, loginWithGoogle, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(email);
      } else {
        await register(email);
      }
      onClose();
      setEmail('');
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Something went wrong. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setEmail('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden">
        {/* Header decoration */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500" />
        
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close authentication dialog"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <img
              src="/logo.svg"
              alt="JavaMate logo"
              width="64"
              height="64"
              className="mx-auto mb-4 rounded-2xl shadow-lg shadow-orange-500/25"
            />
            <h2 id="auth-title" className="text-2xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back' : `Join ${APP_NAME}`}
            </h2>
            <p className="text-slate-400 text-sm">
              {isLogin 
                ? 'Sign in to continue your Java learning journey'
                : 'Start your Java development journey today'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {GOOGLE_CLIENT_ID ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div ref={googleButtonContainerRef} className="min-h-[44px]" />
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-700/60" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-wider">
                    <span className="bg-slate-900 px-3 text-slate-400">or continue with email</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-lg">
                <p className="text-slate-400 text-xs text-center">
                  Google sign-in is disabled. Set VITE_GOOGLE_CLIENT_ID to enable it.
                </p>
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email"
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-red-400 text-sm text-center">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          {/* Toggle mode */}
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                onClick={toggleMode}
                className="ml-2 text-orange-400 hover:text-orange-300 font-medium transition-colors"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
            <p className="mt-3 text-xs text-slate-500">
              By continuing, you agree to our{' '}
              <a
                href="/privacy-policy.html"
                target="_blank"
                rel="noreferrer"
                className="text-orange-400 hover:text-orange-300"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
