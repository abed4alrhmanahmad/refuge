import { Search, SlidersHorizontal, X } from 'lucide-react';
import { FilterState, DonationCategory, DonationCondition } from '../../types';
import { categoryMeta } from '../../data/mockData';

interface Props {
  filters: FilterState;
  onChange: (f: FilterState) => void;
}

const locations = ['All Locations', 'Beirut', 'Tripoli', 'Sidon', 'Tyre', 'Zahle', 'Baalbek', 'Jounieh'];

export default function SearchFilter({ filters, onChange }: Props) {
  const hasActiveFilters = filters.type !== 'all' || filters.location !== '' || filters.condition !== 'all' || filters.search !== '';

  const clear = () => onChange({ search: '', type: 'all', location: '', condition: 'all', status: 'all' });

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
        <input
          type="text"
          placeholder="Search donations, items, or locations..."
          value={filters.search}
          onChange={e => onChange({ ...filters, search: e.target.value })}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-stone-200 bg-white font-body text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all shadow-sm"
        />
        {filters.search && (
          <button onClick={() => onChange({ ...filters, search: '' })} className="absolute right-4 top-1/2 -translate-y-1/2">
            <X className="w-4 h-4 text-stone-400 hover:text-stone-600" />
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 text-sm font-body font-medium text-stone-500">
          <SlidersHorizontal className="w-4 h-4" />
          Filter:
        </div>

        {/* Type */}
        <select
          value={filters.type}
          onChange={e => onChange({ ...filters, type: e.target.value as DonationCategory | 'all' })}
          className="px-3 py-2 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all cursor-pointer"
        >
          <option value="all">All Types</option>
          {Object.entries(categoryMeta).map(([key, meta]) => (
            <option key={key} value={key}>{meta.icon} {meta.label}</option>
          ))}
        </select>

        {/* Location */}
        <select
          value={filters.location || ''}
          onChange={e => onChange({ ...filters, location: e.target.value === 'All Locations' ? '' : e.target.value })}
          className="px-3 py-2 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all cursor-pointer"
        >
          {locations.map(l => <option key={l}>{l}</option>)}
        </select>

        {/* Condition */}
        <select
          value={filters.condition}
          onChange={e => onChange({ ...filters, condition: e.target.value as DonationCondition | 'all' })}
          className="px-3 py-2 rounded-xl border border-stone-200 bg-white font-body text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all cursor-pointer"
        >
          <option value="all">All Conditions</option>
          <option value="new">New</option>
          <option value="like-new">Like New</option>
          <option value="good">Good</option>
          <option value="fair">Fair</option>
        </select>

        {hasActiveFilters && (
          <button
            onClick={clear}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-sm font-body font-medium transition-all"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onChange({ ...filters, type: 'all' })}
          className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all border ${
            filters.type === 'all'
              ? 'bg-teal-600 text-white border-teal-600'
              : 'bg-white text-stone-600 border-stone-200 hover:border-teal-400 hover:text-teal-600'
          }`}
        >
          All
        </button>
        {Object.entries(categoryMeta).map(([key, meta]) => (
          <button
            key={key}
            onClick={() => onChange({ ...filters, type: key as DonationCategory })}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all border ${
              filters.type === key
                ? `bg-teal-600 text-white border-teal-600`
                : `bg-white text-stone-600 border-stone-200 hover:border-teal-400 hover:text-teal-600`
            }`}
          >
            {meta.icon} {meta.label}
          </button>
        ))}
      </div>
    </div>
  );
}
