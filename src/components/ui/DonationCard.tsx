import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Package, ChevronRight, CheckCircle, Clock3, XCircle } from 'lucide-react';
import { Donation } from '../../types';
import { categoryMeta } from '../../data/mockData';

interface Props {
  donation: Donation;
  showActions?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  index?: number;
}

const statusConfig = {
  available: { label: 'Available', icon: CheckCircle, cls: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  reserved: { label: 'Reserved', icon: Clock3, cls: 'text-amber-600 bg-amber-50 border-amber-200' },
  completed: { label: 'Completed', icon: XCircle, cls: 'text-stone-500 bg-stone-50 border-stone-200' },
};

export default function DonationCard({ donation, showActions, onEdit, onDelete, index = 0 }: Props) {
  const meta = categoryMeta[donation.type];
  const status = statusConfig[donation.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl shadow-sm shadow-stone-200 border border-stone-100 overflow-hidden hover:shadow-xl hover:shadow-stone-200/60 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-stone-100">
        {donation.image ? (
          <img
            src={donation.image}
            alt={donation.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${meta.color} flex items-center justify-center`}>
            <span className="text-5xl">{meta.icon}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {/* Category badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body font-semibold backdrop-blur-md bg-white/90 ${meta.text} border ${meta.border}`}>
          <span>{meta.icon}</span>
          {meta.label}
        </div>

        {/* Status badge */}
        <div className={`absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-body font-semibold backdrop-blur-md border ${status.cls}`}>
          <StatusIcon className="w-3 h-3" />
          {status.label}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-stone-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-teal-700 transition-colors">
          {donation.title}
        </h3>
        <p className="font-body text-sm text-stone-500 leading-relaxed mb-4 line-clamp-2">
          {donation.description}
        </p>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-xs font-body text-stone-500">
            <MapPin className="w-3.5 h-3.5 text-teal-500" />
            {donation.city}, {donation.area}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-body text-stone-500">
            <Package className="w-3.5 h-3.5 text-teal-500" />
            {donation.quantity} {donation.quantityUnit}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-body text-stone-500">
            <Clock className="w-3.5 h-3.5 text-teal-500" />
            {new Date(donation.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
        </div>

        {/* Donor */}
        <div className="flex items-center gap-2 pb-4 border-b border-stone-100 mb-4">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs font-semibold">
            {donation.donorName[0]}
          </div>
          <span className="text-xs font-body text-stone-500">by <span className="text-stone-700 font-medium">{donation.donorName}</span></span>
        </div>

        {/* Actions */}
        {showActions ? (
          <div className="flex gap-2">
            <button
              onClick={onEdit}
              className="flex-1 px-3 py-2 rounded-lg bg-stone-100 hover:bg-teal-50 text-stone-700 hover:text-teal-700 text-xs font-body font-medium transition-all duration-200"
            >
              Edit
            </button>
            <button
              onClick={onDelete}
              className="flex-1 px-3 py-2 rounded-lg bg-stone-100 hover:bg-red-50 text-stone-700 hover:text-red-600 text-xs font-body font-medium transition-all duration-200"
            >
              Delete
            </button>
            <Link
              to={`/donation/${donation.id}`}
              className="flex items-center justify-center px-3 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs transition-all duration-200"
            >
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <Link
            to={`/donation/${donation.id}`}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-stone-50 hover:bg-teal-600 text-stone-700 hover:text-white text-sm font-body font-medium transition-all duration-300 group/btn border border-stone-200 hover:border-teal-600"
          >
            View Details
            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}
