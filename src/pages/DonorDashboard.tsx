import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusCircle, Package, CheckCircle, Clock3, BarChart3, Trash2 } from 'lucide-react';
import { useDonations } from '../context/DonationsContext';
import { useAuth } from '../context/AuthContext';
import DonationCard from '../components/ui/DonationCard';
import Modal from '../components/ui/Modal';
import { Donation } from '../types';

export default function DonorDashboard() {
  const { myDonations, deleteDonation } = useDonations();
  const { user } = useAuth();
  const [deleteTarget, setDeleteTarget] = useState<Donation | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'available' | 'reserved' | 'completed'>('all');

  const donorFullName = user ? `${user.firstName} ${user.lastName}`.trim() : 'Donor';
  const donorInitial = donorFullName.charAt(0).toUpperCase();

  const filtered = activeTab === 'all' ? myDonations : myDonations.filter(d => d.status === activeTab);

  const stats = [
    { label: 'Total Donated', value: myDonations.length, icon: Package, color: 'teal' },
    { label: 'Available', value: myDonations.filter(d => d.status === 'available').length, icon: CheckCircle, color: 'emerald' },
    { label: 'Reserved', value: myDonations.filter(d => d.status === 'reserved').length, icon: Clock3, color: 'amber' },
    { label: 'Completed', value: myDonations.filter(d => d.status === 'completed').length, icon: BarChart3, color: 'purple' },
  ];

  const colorMap: Record<string, string> = {
    teal: 'bg-teal-50 text-teal-700 border-teal-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-lg">{donorInitial}</div>
              <div>
                <p className="font-body text-xs text-stone-400">Welcome back</p>
                <h1 className="font-display font-bold text-stone-900 text-xl">{donorFullName}</h1>
              </div>
            </div>
            <p className="font-body text-stone-500 text-sm mt-2">Manage your donations and track their impact.</p>
          </div>
          <Link
            to="/add"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-body font-semibold text-sm transition-all shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30"
          >
            <PlusCircle className="w-5 h-5" />
            Add Donation
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${colorMap[stat.color]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="font-display font-bold text-stone-900 text-3xl">{stat.value}</p>
                <p className="font-body text-sm text-stone-400 mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-xl p-1 border border-stone-100 shadow-sm w-fit">
          {(['all', 'available', 'reserved', 'completed'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-body font-medium capitalize transition-all ${
                activeTab === tab
                  ? 'bg-teal-600 text-white shadow'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {tab} {tab === 'all' ? `(${myDonations.length})` : `(${myDonations.filter(d => d.status === tab).length})`}
            </button>
          ))}
        </div>

        {/* Donation grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-2xl border border-stone-100"
          >
            <div className="w-20 h-20 rounded-full bg-stone-50 flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-stone-300" />
            </div>
            <h3 className="font-display font-semibold text-stone-700 text-xl mb-2">No donations yet</h3>
            <p className="font-body text-stone-400 text-sm mb-6">Start giving by creating your first donation listing.</p>
            <Link
              to="/add"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-body font-medium text-sm hover:bg-teal-700 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              Add Your First Donation
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((donation, i) => (
              <DonationCard
                key={donation.id}
                donation={donation}
                index={i}
                showActions
                onEdit={() => window.location.href = `/edit/${donation.id}`}
                onDelete={() => setDeleteTarget(donation)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete modal */}
      <Modal
        open={!!deleteTarget}
        title="Delete Donation"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={() => {
          if (deleteTarget) deleteDonation(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
