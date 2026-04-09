import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Eye, EyeOff, Mail, Lock, User, Phone,
  AlertCircle, Loader2, ArrowRight, CheckCircle2, Gift, HandHeart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type Role = 'donor' | 'recipient';

const roleOptions: { value: Role; icon: typeof Gift; emoji: string; title: string; desc: string; perks: string[] }[] = [
  {
    value: 'donor',
    icon: Gift,
    emoji: '🎁',
    title: 'I have items to donate',
    desc: 'Share food, clothes, supplies and more with families in need.',
    perks: ['List unlimited donations', 'Reach families near you', 'Track donation impact'],
  },
  {
    value: 'recipient',
    icon: HandHeart,
    emoji: '🤝',
    title: 'I need help',
    desc: 'Find food, shelter, clothing and essential aid close to you.',
    perks: ['Browse all available aid', 'Filter by location & type', 'Request items directly'],
  },
];

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const colors = ['bg-red-400', 'bg-orange-400', 'bg-amber-400', 'bg-teal-500'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];

  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1.5">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < score ? colors[score - 1] : 'bg-stone-200'}`}
          />
        ))}
      </div>
      <p className={`font-body text-xs ${score <= 1 ? 'text-red-500' : score === 2 ? 'text-amber-500' : score === 3 ? 'text-amber-600' : 'text-teal-600'}`}>
        {labels[score - 1] || ''}
      </p>
    </div>
  );
}

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();

  const [role, setRole] = useState<Role | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    setTimeout(() => setStep(2), 200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!role) { setError('Please select a role.'); return; }
    if (!firstName.trim() || !lastName.trim()) { setError('Please enter your full name.'); return; }
    if (!email.trim()) { setError('Email is required.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (!agreed) { setError('Please agree to the Terms of Service.'); return; }

    const result = await signup({ firstName, lastName, email, phone: phone || undefined, password, role });
    if (result.success) {
      navigate(role === 'donor' ? '/donor' : '/browse', { replace: true });
    } else {
      setError(result.error || 'Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex lg:w-[45%] relative bg-stone-950 flex-col justify-between p-12 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200&q=80"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-950/80 via-stone-950/70 to-stone-950" />
        </div>
        <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-display text-2xl font-bold text-white">Refuge</span>
        </div>

        <div className="relative">
          <p className="font-display text-4xl font-bold text-white leading-snug mb-4">
            Join a community<br />
            <span className="text-teal-400">built on kindness.</span>
          </p>
          <p className="font-body text-sm text-stone-400 leading-relaxed mb-8 max-w-xs">
            Whether you have something to give or something you need — Refuge connects you with real people who care.
          </p>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              'Direct connection — no middleman',
              'Free to use, always',
              'Available across 24 cities in Lebanon',
              'Verified donors & recipients',
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-teal-400" />
                </div>
                <p className="font-body text-sm text-stone-300">{f}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-stone-50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-display text-xl font-bold text-stone-900">Refuge</span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-body font-semibold transition-all duration-300 ${
                  step >= s ? 'bg-teal-600 text-white' : 'bg-stone-200 text-stone-400'
                }`}>
                  {step > s ? <CheckCircle2 className="w-3.5 h-3.5" /> : s}
                </div>
                <span className={`font-body text-xs font-medium transition-colors ${step >= s ? 'text-stone-700' : 'text-stone-400'}`}>
                  {s === 1 ? 'Choose your role' : 'Your details'}
                </span>
                {s < 2 && <div className={`h-px w-8 transition-colors ${step > s ? 'bg-teal-500' : 'bg-stone-200'}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1 — Role selection */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="font-display font-bold text-stone-900 text-3xl mb-2">Create your account</h1>
                <p className="font-body text-stone-500 text-sm mb-8">How would you like to use Refuge?</p>

                <div className="space-y-4">
                  {roleOptions.map(opt => (
                    <motion.button
                      key={opt.value}
                      onClick={() => handleRoleSelect(opt.value)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 bg-white ${
                        role === opt.value
                          ? 'border-teal-500 shadow-lg shadow-teal-100'
                          : 'border-stone-200 hover:border-teal-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl transition-colors ${
                          role === opt.value ? 'bg-teal-50' : 'bg-stone-50'
                        }`}>
                          {opt.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body font-semibold text-stone-900 mb-1">{opt.title}</p>
                          <p className="font-body text-sm text-stone-500 leading-relaxed mb-3">{opt.desc}</p>
                          <div className="space-y-1">
                            {opt.perks.map(perk => (
                              <div key={perk} className="flex items-center gap-2">
                                <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${role === opt.value ? 'text-teal-500' : 'text-stone-300'}`} />
                                <span className="font-body text-xs text-stone-500">{perk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                          role === opt.value ? 'border-teal-500 bg-teal-500' : 'border-stone-300'
                        }`}>
                          {role === opt.value && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <p className="font-body text-sm text-stone-500 text-center mt-6">
                  Already have an account?{' '}
                  <Link to="/login" className="text-teal-600 hover:text-teal-800 font-medium transition-colors">
                    Sign in
                  </Link>
                </p>
              </motion.div>
            )}

            {/* STEP 2 — Personal details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${role === 'donor' ? 'bg-teal-50' : 'bg-amber-50'}`}>
                    {role === 'donor' ? '🎁' : '🤝'}
                  </div>
                  <div>
                    <h1 className="font-display font-bold text-stone-900 text-2xl">Your details</h1>
                    <button
                      onClick={() => setStep(1)}
                      className="font-body text-xs text-teal-600 hover:text-teal-800 transition-colors"
                    >
                      ← Change role
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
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

                  {/* Name row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">First name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type="text"
                          autoComplete="given-name"
                          placeholder="Sara"
                          value={firstName}
                          onChange={e => { setFirstName(e.target.value); setError(''); }}
                          className="w-full pl-10 pr-3 py-3 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">Last name</label>
                      <input
                        type="text"
                        autoComplete="family-name"
                        placeholder="Hassan"
                        value={lastName}
                        onChange={e => { setLastName(e.target.value); setError(''); }}
                        className="w-full px-3 py-3 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">Email address</label>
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

                  {/* Phone */}
                  <div>
                    <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">
                      Phone <span className="font-normal text-stone-400 text-xs">(optional)</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+961 70 000 000"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block font-body text-sm font-medium text-stone-700 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type={showPw ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Min. 8 characters"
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
                    <PasswordStrength password={password} />
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={agreed}
                      onChange={e => { setAgreed(e.target.checked); setError(''); }}
                      className="mt-0.5 w-4 h-4 rounded accent-teal-600 flex-shrink-0 cursor-pointer"
                    />
                    <label htmlFor="terms" className="font-body text-sm text-stone-500 leading-relaxed cursor-pointer">
                      I agree to the{' '}
                      <span className="text-teal-600 hover:text-teal-800 cursor-pointer">Terms of Service</span>
                      {' '}and{' '}
                      <span className="text-teal-600 hover:text-teal-800 cursor-pointer">Privacy Policy</span>
                    </label>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-body font-semibold text-sm transition-all duration-200 shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Creating account…</>
                    ) : (
                      <>Create account <ArrowRight className="w-4 h-4" /></>
                    )}
                  </button>
                </form>

                <p className="font-body text-sm text-stone-500 text-center mt-5">
                  Already have an account?{' '}
                  <Link to="/login" className="text-teal-600 hover:text-teal-800 font-medium transition-colors">
                    Sign in
                  </Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
