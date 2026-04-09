import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">Refuge</span>
            </Link>
            <p className="font-body text-sm leading-relaxed text-stone-400 max-w-sm mb-6">
              Connecting displaced people with essential resources. Every donation brings a family one step closer to stability and hope.
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Facebook].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-teal-600 flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4 text-stone-400 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/browse', label: 'Browse Aid' },
                { to: '/donor', label: 'Donor Dashboard' },
                { to: '/add', label: 'Give Aid' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="font-body text-sm text-stone-400 hover:text-teal-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm font-body">
                <Mail className="w-4 h-4 text-teal-500 flex-shrink-0" />
                help@refuge.org
              </li>
              <li className="flex items-center gap-2.5 text-sm font-body">
                <Phone className="w-4 h-4 text-teal-500 flex-shrink-0" />
                +961 1 234 567
              </li>
              <li className="flex items-start gap-2.5 text-sm font-body">
                <MapPin className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                Hamra Street, Beirut, Lebanon
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-stone-500">
            © 2024 Refuge. Made with <span className="text-teal-500">♥</span> for displaced communities.
          </p>
          <div className="flex gap-4 text-xs font-body text-stone-500">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
