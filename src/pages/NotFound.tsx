import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="text-8xl mb-6">🕊️</div>
        <h1 className="font-display font-bold text-stone-900 text-5xl mb-3">404</h1>
        <h2 className="font-display font-semibold text-stone-700 text-2xl mb-4">Page Not Found</h2>
        <p className="font-body text-stone-500 text-sm leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-body font-medium text-sm transition-all shadow-lg shadow-teal-600/20"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            to="/browse"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-stone-200 hover:border-teal-400 text-stone-700 hover:text-teal-700 font-body font-medium text-sm transition-all"
          >
            <Search className="w-4 h-4" />
            Browse Aid
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
