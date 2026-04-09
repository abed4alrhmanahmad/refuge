import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, MapPin, Package, Calendar,
  Phone, Mail, CheckCircle, Clock3, XCircle,
  Heart, Share2, Flag, MessageCircle, Sparkles
} from 'lucide-react';
import { useDonations } from '../context/DonationsContext';
import { categoryMeta } from '../data/mockData';
import Modal from '../components/ui/Modal';

export default function DonationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDonationById, requestDonation, requestedDonations } = useDonations();

  const donation = getDonationById(id!);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showContactPhone, setShowContactPhone] = useState(false);
  const [showContactEmail, setShowContactEmail] = useState(false);
  const [requested, setRequested] = useState(requestedDonations.includes(id!));

  if (!donation) {
    return (
      <div className="min-h-screen bg-stone-50 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="font-display font-bold text-stone-800 text-2xl mb-2">Donation not found</h2>
          <p className="font-body text-stone-500 mb-6">This listing may have been removed.</p>
          <Link to="/browse" className="px-6 py-3 rounded-xl bg-teal-600 text-white font-body font-medium text-sm hover:bg-teal-700 transition-all">
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  const meta = categoryMeta[donation.type];

  const statusConfig = {
    available: { label: 'Available', icon: CheckCircle, cls: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    reserved: { label: 'Reserved', icon: Clock3, cls: 'text-amber-600 bg-amber-50 border-amber-200' },
    completed: { label: 'Completed', icon: XCircle, cls: 'text-stone-500 bg-stone-50 border-stone-200' },
  }[donation.status];
  const StatusIcon = statusConfig.icon;

  const handleRequest = () => {
    requestDonation(donation.id);
    setRequested(true);
    setShowRequestModal(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-body text-sm font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to listings
        </motion.button>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-2xl overflow-hidden aspect-video bg-stone-200 shadow-sm"
            >
              {donation.image ? (
                <img src={donation.image} alt={donation.title} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${meta.color} flex items-center justify-center`}>
                  <span className="text-8xl">{meta.icon}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-body font-semibold backdrop-blur-md bg-white/90 ${meta.text} border ${meta.border}`}>
                <span>{meta.icon}</span>
                {meta.label}
              </div>
              <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-body font-semibold backdrop-blur-md border ${statusConfig.cls}`}>
                <StatusIcon className="w-4 h-4" />
                {statusConfig.label}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6"
            >
              <h1 className="font-display font-bold text-stone-900 text-2xl sm:text-3xl leading-tight mb-3">
                {donation.title}
              </h1>

              <div className="flex flex-wrap gap-4 py-4 border-y border-stone-100 mb-5">
                <div className="flex items-center gap-2 text-sm font-body text-stone-500">
                  <MapPin className="w-4 h-4 text-teal-500" />
                  <span>{donation.city}, {donation.area}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-body text-stone-500">
                  <Package className="w-4 h-4 text-teal-500" />
                  <span>{donation.quantity} {donation.quantityUnit}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-body text-stone-500">
                  <Calendar className="w-4 h-4 text-teal-500" />
                  <span>Posted {new Date(donation.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>

              <div className="mb-5">
                <h3 className="font-body font-semibold text-stone-700 text-sm uppercase tracking-wide mb-2">Description</h3>
                <p className="font-body text-stone-600 text-sm leading-relaxed">{donation.description}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wide">Condition</span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-body font-semibold border border-teal-200 capitalize">
                  {donation.condition}
                </span>
              </div>

              {donation.tags && donation.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {donation.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-500 text-xs font-body">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Right sidebar */}
          <div className="lg:col-span-2 space-y-4">
            {/* Request card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-teal-500" />
                <h3 className="font-body font-semibold text-stone-800">Request This Donation</h3>
              </div>

              {donation.status !== 'available' ? (
                <div className={`p-4 rounded-xl border text-sm font-body ${statusConfig.cls}`}>
                  <div className="flex items-center gap-2 font-semibold mb-1">
                    <StatusIcon className="w-4 h-4" />
                    {statusConfig.label}
                  </div>
                  <p className="text-xs opacity-80">
                    {donation.status === 'reserved'
                      ? 'This donation is currently reserved.'
                      : 'This donation has already been given.'}
                  </p>
                </div>
              ) : requested ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-body text-emerald-700">
                  <div className="flex items-center gap-2 font-semibold mb-1">
                    <CheckCircle className="w-4 h-4" />
                    Request Sent!
                  </div>
                  <p className="text-xs opacity-80">The donor will contact you soon.</p>
                </div>
              ) : (
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-body font-semibold text-sm transition-all shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4" />
                  Request Donation
                </button>
              )}

              <div className="flex gap-2 mt-3">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-stone-200 text-stone-500 hover:text-stone-700 hover:bg-stone-50 text-xs font-body font-medium transition-all">
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-stone-200 text-stone-500 hover:text-red-500 hover:bg-red-50 hover:border-red-200 text-xs font-body font-medium transition-all">
                  <Flag className="w-3.5 h-3.5" />
                  Report
                </button>
              </div>
            </motion.div>

            {/* Donor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6"
            >
              <h3 className="font-body font-semibold text-stone-700 text-sm uppercase tracking-wide mb-4">Donor</h3>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {donation.donorName[0]}
                </div>
                <div>
                  <p className="font-body font-semibold text-stone-800">{donation.donorName}</p>
                  <p className="font-body text-xs text-stone-400">Community Donor</p>
                </div>
              </div>

              <div className="space-y-3">
                {donation.contactPhone && (
                  showContactPhone ? (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-teal-50 border border-teal-100">
                      <Phone className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <a href={`tel:${donation.contactPhone}`} className="font-body text-sm font-medium text-teal-700 hover:underline">
                        {donation.contactPhone}
                      </a>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowContactPhone(true)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stone-200 text-stone-600 hover:border-teal-400 hover:text-teal-600 hover:bg-teal-50 text-sm font-body font-medium transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      Show Phone Number
                    </button>
                  )
                )}

                {donation.contactEmail && (
                  showContactEmail ? (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-teal-50 border border-teal-100">
                      <Mail className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <a href={`mailto:${donation.contactEmail}`} className="font-body text-sm font-medium text-teal-700 hover:underline truncate">
                        {donation.contactEmail}
                      </a>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowContactEmail(true)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stone-200 text-stone-600 hover:border-teal-400 hover:text-teal-600 hover:bg-teal-50 text-sm font-body font-medium transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      Show Email Address
                    </button>
                  )
                )}

                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stone-200 text-stone-600 hover:border-teal-400 hover:text-teal-600 hover:bg-teal-50 text-sm font-body font-medium transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-teal-500" />
                <h3 className="font-body font-semibold text-stone-700 text-sm">Location</h3>
              </div>
              <div className="h-28 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center border border-teal-100 mb-3">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-teal-400 mx-auto mb-1" />
                  <p className="font-body text-sm font-semibold text-teal-700">{donation.city}</p>
                  <p className="font-body text-xs text-teal-500">{donation.area}</p>
                </div>
              </div>
              <p className="font-body text-xs text-stone-400 text-center">Exact address shared after request is approved</p>
            </motion.div>
          </div>
        </div>
      </div>

      <Modal
        open={showRequestModal}
        title="Request This Donation"
        message={`You are about to request "${donation.title}" from ${donation.donorName}. They will be notified and will contact you shortly.`}
        confirmLabel="Send Request"
        variant="info"
        onConfirm={handleRequest}
        onCancel={() => setShowRequestModal(false)}
      />
    </div>
  );
}
