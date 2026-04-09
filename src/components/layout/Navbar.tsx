import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, PlusCircle, Search, LogOut, User, ChevronDown, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse Aid' },
  { to: '/donor', label: 'Donor Dashboard' },
  { to: '/add', label: 'Give Aid' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setProfileOpen(false); }, [pathname]);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  const initials = user ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase() : '';

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-stone-900/5 border-b border-stone-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-shadow">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-display text-xl font-bold text-stone-900">Refuge</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 ${
                  pathname === link.to
                    ? 'text-teal-700 bg-teal-50'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right section */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/add"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-body font-medium transition-all duration-200 shadow-md shadow-teal-600/20 hover:shadow-teal-600/40"
                >
                  <PlusCircle className="w-4 h-4" />
                  Donate
                </Link>

                {/* Profile dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(v => !v)}
                    className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl hover:bg-stone-100 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
                      {initials}
                    </div>
                    <span className="font-body text-sm font-medium text-stone-700 max-w-[100px] truncate">
                      {user.firstName}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-stone-900/10 border border-stone-100 overflow-hidden"
                      >
                        {/* User info */}
                        <div className="px-4 py-3 border-b border-stone-100">
                          <p className="font-body font-semibold text-stone-900 text-sm truncate">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="font-body text-xs text-stone-400 truncate">{user.email}</p>
                          <span className={`inline-flex items-center mt-1.5 px-2 py-0.5 rounded-full text-xs font-body font-semibold capitalize ${
                            user.role === 'donor'
                              ? 'bg-teal-50 text-teal-700 border border-teal-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {user.role === 'donor' ? '🎁' : '🤝'} {user.role}
                          </span>
                        </div>

                        {/* Menu items */}
                        <div className="py-1.5">
                          <Link
                            to="/donor"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-body text-stone-700 hover:bg-stone-50 transition-colors"
                          >
                            <LayoutDashboard className="w-4 h-4 text-stone-400" />
                            My Dashboard
                          </Link>
                          <Link
                            to="/browse"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-body text-stone-700 hover:bg-stone-50 transition-colors"
                          >
                            <Search className="w-4 h-4 text-stone-400" />
                            Browse Aid
                          </Link>
                        </div>

                        <div className="border-t border-stone-100 py-1.5">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-body text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-body font-medium text-stone-600 hover:text-teal-700 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-body font-medium transition-all duration-200 shadow-md shadow-teal-600/20 hover:shadow-teal-600/40"
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden w-9 h-9 rounded-lg bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5 text-stone-700" /> : <Menu className="w-5 h-5 text-stone-700" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white border-t border-stone-100"
          >
            <div className="px-4 py-4 space-y-1">
              {/* User info on mobile */}
              {isAuthenticated && user && (
                <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-stone-50">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {initials}
                  </div>
                  <div>
                    <p className="font-body font-semibold text-stone-800 text-sm">{user.firstName} {user.lastName}</p>
                    <p className="font-body text-xs text-stone-400 capitalize">{user.role}</p>
                  </div>
                </div>
              )}

              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-body font-medium transition-all ${
                    pathname === link.to ? 'text-teal-700 bg-teal-50' : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-stone-100 space-y-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/add"
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-teal-600 text-white text-sm font-body font-medium"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Donate Now
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-red-200 text-red-600 text-sm font-body font-medium hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-700 text-sm font-body font-medium hover:bg-stone-50 transition-colors"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/signup"
                      className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-teal-600 text-white text-sm font-body font-medium"
                    >
                      Get started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
