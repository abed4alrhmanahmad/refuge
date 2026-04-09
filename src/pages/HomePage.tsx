import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Users, Package, MapPin, TrendingUp, ChevronRight, Star } from 'lucide-react';
import { communityDonations, categoryMeta } from '../data/mockData';
import DonationCard from '../components/ui/DonationCard';

const stats = [
  { label: 'Donations Given', value: '2,400+', icon: Package },
  { label: 'Families Helped', value: '890+', icon: Users },
  { label: 'Cities Covered', value: '24', icon: MapPin },
  { label: 'Active Donors', value: '340+', icon: Heart },
];

const testimonials = [
  {
    name: 'Fatima R.',
    location: 'Beirut',
    text: 'Refuge helped my family get winter clothes and food within 24 hours. I cannot express how grateful we are.',
    stars: 5,
  },
  {
    name: 'Ahmad K.',
    location: 'Tripoli',
    text: 'As a donor, it is incredibly easy to post what I have and connect directly with people who need it.',
    stars: 5,
  },
  {
    name: 'Nour H.',
    location: 'Sidon',
    text: 'The school supplies donation changed everything for my children. They were able to start school on time.',
    stars: 5,
  },
];

export default function HomePage() {
  const featured = communityDonations.filter(d => d.status === 'available').slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-stone-950">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1800&q=80"
            alt="Community support"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-teal-950/80 to-stone-950" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl animate-float" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="font-body text-sm text-teal-300 font-medium">Live donations available now</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              Aid reaches those
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                who need it most
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg text-stone-300 leading-relaxed mb-10 max-w-xl"
            >
              Refuge connects displaced families with donors offering food, shelter, clothing, and essential supplies — directly, transparently, and free of charge.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/add"
                className="flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-stone-950 font-body font-semibold text-base transition-all duration-300 shadow-xl shadow-teal-500/30 hover:shadow-teal-400/40 hover:-translate-y-0.5"
              >
                <Heart className="w-5 h-5 fill-current" />
                Donate Now
              </Link>
              <Link
                to="/browse"
                className="flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-body font-semibold text-base transition-all duration-300 border border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
              >
                Find Aid
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-8 mt-16 pt-16 border-t border-white/10"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-white text-xl">{stat.value}</p>
                      <p className="font-body text-xs text-stone-400">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="font-body text-sm font-semibold text-teal-600 tracking-widest uppercase">What We Offer</span>
            <h2 className="font-display text-4xl font-bold text-stone-900 mt-2 mb-4">Aid by Category</h2>
            <p className="font-body text-stone-500 max-w-xl mx-auto">Browse donations organized by what families need most. Every item is offered freely by generous community members.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.entries(categoryMeta).map(([key, meta], i) => {
              const count = communityDonations.filter(d => d.type === key && d.status === 'available').length;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={`/browse?type=${key}`}
                    className={`group flex flex-col items-center gap-3 p-6 rounded-2xl ${meta.bg} border ${meta.border} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{meta.icon}</span>
                    <div className="text-center">
                      <p className={`font-body font-semibold text-sm ${meta.text}`}>{meta.label}</p>
                      {count > 0 && (
                        <p className="font-body text-xs text-stone-400 mt-0.5">{count} available</p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Donations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <span className="font-body text-sm font-semibold text-teal-600 tracking-widest uppercase">Community Aid</span>
              <h2 className="font-display text-4xl font-bold text-stone-900 mt-2">Recent Donations</h2>
            </div>
            <Link
              to="/browse"
              className="hidden sm:flex items-center gap-2 font-body text-sm font-medium text-teal-600 hover:text-teal-800 transition-colors"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((donation, i) => (
              <DonationCard key={donation.id} donation={donation} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-stone-900 hover:bg-teal-700 text-white font-body font-medium text-sm transition-all duration-300 shadow-lg hover:shadow-teal-700/30"
            >
              Browse All Donations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-gradient-to-br from-teal-950 to-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-body text-sm font-semibold text-teal-400 tracking-widest uppercase">Simple Process</span>
            <h2 className="font-display text-4xl font-bold text-white mt-2">How Refuge Works</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Post a Donation', desc: 'Donors list what they have — food, clothes, supplies — with photos and location.', icon: Package },
              { step: '02', title: 'Browse & Request', desc: 'Recipients search available aid, filter by need and location, and send a request.', icon: Search2 },
              { step: '03', title: 'Connect & Help', desc: 'Donor and recipient connect directly. No middleman, no fees, just help.', icon: Heart },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="font-mono text-teal-400/50 text-5xl font-bold mb-4">{item.step}</div>
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/15 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-teal-400" />
                    </div>
                    <h3 className="font-display font-bold text-white text-xl mb-3">{item.title}</h3>
                    <p className="font-body text-stone-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="font-body text-sm font-semibold text-teal-600 tracking-widest uppercase">Stories</span>
            <h2 className="font-display text-4xl font-bold text-stone-900 mt-2">From Our Community</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="font-body text-stone-600 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-body font-semibold text-stone-800 text-sm">{t.name}</p>
                    <p className="font-body text-xs text-stone-400">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-teal-600">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="font-display text-4xl font-bold text-white mb-4">Ready to make a difference?</h2>
          <p className="font-body text-teal-100 mb-8 text-lg">Whether you have something to give or something you need — Refuge is here.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/add"
              className="px-8 py-3.5 rounded-2xl bg-white text-teal-700 font-body font-semibold hover:bg-teal-50 transition-all shadow-lg"
            >
              Start Donating
            </Link>
            <Link
              to="/browse"
              className="px-8 py-3.5 rounded-2xl bg-teal-700 text-white font-body font-semibold hover:bg-teal-800 transition-all border border-teal-500"
            >
              Find Aid
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

// Simple search icon alias to avoid name collision
function Search2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}
