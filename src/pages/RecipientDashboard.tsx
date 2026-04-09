import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { useDonations } from '../context/DonationsContext';
import SearchFilter from '../components/ui/SearchFilter';
import DonationCard from '../components/ui/DonationCard';
import { FilterState } from '../types';

const defaultFilters: FilterState = {
  search: '',
  type: 'all',
  location: '',
  condition: 'all',
  status: 'available',
};

export default function RecipientDashboard() {
  const { allDonations } = useDonations();
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [showCount, setShowCount] = useState(9);

  const filtered = useMemo(() => {
    return allDonations.filter(d => {
      const q = filters.search.toLowerCase();
      const matchSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q) ||
        d.type.includes(q);
      const matchType = filters.type === 'all' || d.type === filters.type;
      const matchLocation = !filters.location || d.city === filters.location;
      const matchCondition = filters.condition === 'all' || d.condition === filters.condition;
      const matchStatus = filters.status === 'all' || d.status === filters.status;
      return matchSearch && matchType && matchLocation && matchCondition && matchStatus;
    });
  }, [allDonations, filters]);

  const visible = filtered.slice(0, showCount);
  const hasMore = filtered.length > showCount;

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <span className="font-body text-sm font-semibold text-teal-600 tracking-widest uppercase">Community Aid</span>
          <h1 className="font-display font-bold text-stone-900 text-4xl mt-1 mb-2">Browse Available Aid</h1>
          <p className="font-body text-stone-500 text-sm">
            Find donations near you. All items are offered freely by community members.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8"
        >
          <SearchFilter
            filters={filters}
            onChange={f => { setFilters(f); setShowCount(9); }}
          />
        </motion.div>

        <div className="flex items-center justify-between mb-6">
          <p className="font-body text-sm text-stone-500">
            <span className="font-semibold text-stone-800">{filtered.length}</span> donation{filtered.length !== 1 ? 's' : ''} found
          </p>
          <div className="flex items-center gap-2">
            <label className="font-body text-xs text-stone-400">Show only:</label>
            <select
              value={filters.status}
              onChange={e => setFilters(f => ({ ...f, status: e.target.value as FilterState['status'] }))}
              className="px-3 py-1.5 rounded-lg border border-stone-200 font-body text-xs text-stone-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400/20"
            >
              <option value="all">All Statuses</option>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 bg-white rounded-2xl border border-stone-100"
          >
            <div className="w-20 h-20 rounded-full bg-stone-50 flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-10 h-10 text-stone-300" />
            </div>
            <h3 className="font-display font-semibold text-stone-700 text-xl mb-2">No donations found</h3>
            <p className="font-body text-stone-400 text-sm">Try adjusting your search or filters.</p>
            <button
              onClick={() => setFilters(defaultFilters)}
              className="mt-4 px-5 py-2.5 rounded-xl bg-teal-600 text-white font-body text-sm font-medium hover:bg-teal-700 transition-all"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <>
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visible.map((donation, i) => (
                  <motion.div
                    key={donation.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                  >
                    <DonationCard donation={donation} index={i} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>

            {hasMore && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mt-10"
              >
                <button
                  onClick={() => setShowCount(c => c + 9)}
                  className="px-8 py-3.5 rounded-2xl bg-white border border-stone-200 hover:border-teal-400 text-stone-700 hover:text-teal-700 font-body font-medium text-sm transition-all hover:shadow-md"
                >
                  Load More ({filtered.length - showCount} remaining)
                </button>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
