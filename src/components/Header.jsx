import { Book, LogIn, LogOut, User, Menu, LayoutGrid } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';

const Header = ({ onOpenAuth, onToggleKnowledgeBase, onToggleMobileMenu, onOpenFeatures }) => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <button 
              onClick={onToggleMobileMenu}
              aria-label="Toggle chat sessions"
              className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50 sm:hidden"
            >
              <Menu size={20} />
            </button>
          )}
          <BrandLogo />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated && (
            <button
              onClick={onToggleKnowledgeBase}
              aria-label="Open knowledge base"
              className="flex items-center gap-2 px-3 py-2 text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-violet-500/30 rounded-xl transition-all"
            >
              <Book size={18} />
              <span className="hidden sm:inline text-sm">Knowledge Base</span>
            </button>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {/* User info */}
              <div className="hidden md:flex items-center gap-3 px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <span className="text-sm text-slate-300 max-w-[120px] truncate">
                  {user?.email || 'User'}
                </span>
              </div>
              
              {/* Logout button */}
              <button
                onClick={logout}
                aria-label="Sign out"
                className="flex items-center gap-2 px-3 py-2 text-slate-300 hover:text-red-400 bg-slate-800/50 hover:bg-red-500/10 border border-slate-700/50 hover:border-red-500/30 rounded-xl transition-all"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline text-sm">Logout</span>
              </button>
            </div>
          ) : (
            <>
              {onOpenFeatures && (
                <button
                  onClick={onOpenFeatures}
                  aria-label="View features"
                  className="hidden sm:flex items-center gap-2 px-3 py-2 text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/30 rounded-xl transition-all"
                >
                  <LayoutGrid size={18} className="text-orange-400" />
                  <span className="text-sm">Features</span>
                </button>
              )}
              <button
                onClick={onOpenAuth}
                aria-label="Open sign in"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium rounded-xl transition-all shadow-lg shadow-orange-500/25"
              >
                <LogIn size={18} />
                <span className="text-sm">Sign In</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
