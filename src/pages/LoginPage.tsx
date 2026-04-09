import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, EyeOff, Mail, Lock, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuth();

  const from = (location.state as { from?: string })?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    const result = await login({ email, password });
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — decorative */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex lg:w-[45%] relative bg-stone-950 flex-col justify-between p-12 overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&q=80"
            alt="Community"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-950/80 via-stone-950/70 to-stone-950" />
        </div>

        {/* Floating orb */}
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-display text-2xl font-bold text-white">Refuge</span>
        </div>

        {/* Stats */}
        <div className="relative space-y-8">
          <div>
            <p className="font-display text-4xl font-bold text-white leading-snug mb-3">
              Every donation<br />
              <span className="text-teal-400">changes a life.</span>
            </p>
            <p className="font-body text-sm text-stone-400 leading-relaxed max-w-xs">
              Join thousands of donors and families connecting directly — no fees, no middlemen, just help.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '2,400+', label: 'Donations' },
              { value: '890+', label: 'Families' },
              { value: '24', label: 'Cities' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm"
              >
                <p className="font-display font-bold text-teal-400 text-xl">{s.value}</p>
                <p className="font-body text-xs text-stone-400 mt-0.5">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex -space-x-2">
            {['S', 'O', 'N', 'L', 'R'].map((initial, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-stone-900 flex items-center justify-center text-xs font-semibold text-white"
                style={{ background: ['#0d9488','#0f766e','#115e59','#134e4a','#0d4f45'][i] }}
              >
                {initial}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-stone-900 bg-white/10 flex items-center justify-center text-xs text-stone-300">
              +340
            </div>
          </div>
          <p className="font-body text-xs text-stone-500 -mt-6">Active donors this month</p>
        </div>
      </motion.div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-stone-50">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-display text-xl font-bold text-stone-900">Refuge</span>
          </div>

          <div className="mb-8">
            <h1 className="font-display font-bold text-stone-900 text-3xl mb-2">Welcome back</h1>
            <p className="font-body text-stone-500 text-sm">
              Sign in to manage your donations or find aid near you.
            </p>
          </div>

          {/* Account hint */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-teal-50 border border-teal-100 mb-6">
            <span className="text-teal-500 mt-0.5 flex-shrink-0">💡</span>
            <div>
              <p className="font-body text-xs font-semibold text-teal-700 mb-0.5">Use your account credentials</p>
              <p className="font-body text-xs text-teal-600 leading-relaxed">
                New to Refuge? <Link to="/signup" className="underline decoration-teal-400 underline-offset-2">Create an account</Link> first, then sign in here.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-red-50 border border-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="font-body text-sm text-red-600">{error}</p>
              </motion.div>
            )}

            {/* Email */}
            <div>
              <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-body text-sm font-medium text-stone-700">Password</label>
                <Link to="/forgot-password" className="font-body text-xs text-teal-600 hover:text-teal-800 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-body font-semibold text-sm transition-all duration-200 shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Signing in…</>
              ) : (
                <>Sign in <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="font-body text-xs text-stone-400">or</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          {/* Social buttons */}
          <div className="space-y-2.5">
            <button className="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300 text-stone-700 font-body text-sm font-medium transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <p className="font-body text-sm text-stone-500 text-center mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-teal-600 hover:text-teal-800 font-medium transition-colors">
              Create one free
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
