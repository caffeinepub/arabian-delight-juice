import React from 'react';
import { Link } from '@tanstack/react-router';
import { MapPin, Clock, Heart } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Special Offers', to: '/offers' },
  { label: 'Order Tracking', to: '/order-tracking' },
  { label: 'Loyalty Rewards', to: '/loyalty-rewards' },
  { label: 'Table Reservation', to: '/table-reservation' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'arabian-delight-juice');

  return (
    <footer className="bg-maroon-deep border-t border-gold/20 arabian-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/60">
                <img
                  src="/assets/generated/logo-emblem.dim_256x256.png"
                  alt="Arabian Delight Juice"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-sm font-semibold gold-text">Arabian Delight</div>
                <div className="text-xs text-muted-foreground">Juice & Café</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              A premium multi-category café offering fresh juices, desserts, kunafa, falooda, and Indo-Chinese cuisine.
            </p>
            <p className="font-serif text-sm italic text-gold/80">"Every Order in 15 Minutes"</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-gold uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-display text-sm font-semibold text-gold uppercase tracking-wider mb-4">
              Visit Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span>Korutla, Telangana, India</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Opens 11 AM daily</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-gold font-semibold text-xs mt-0.5">₹</span>
                <span>₹200–₹400 for two</span>
              </li>
            </ul>
            <div className="mt-4 space-y-1.5">
              {['Dine-in', 'Takeaway', 'No-contact Delivery'].map(s => (
                <span key={s} className="inline-block mr-2 text-xs px-2 py-1 rounded-full border border-gold/30 text-gold/80">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-sm font-semibold text-gold uppercase tracking-wider mb-4">
              Follow Us
            </h3>
            <div className="space-y-3">
              <a
                href="https://instagram.com/arabiandelightjuice"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <SiInstagram className="w-4 h-4 text-gold" />
                </div>
                @arabiandelightjuice
              </a>
              <a
                href="https://instagram.com/rahil_yafai_muzammil"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <SiInstagram className="w-4 h-4 text-gold" />
                </div>
                @rahil_yafai_muzammil
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mt-10 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Arabian Delight Juice. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-gold fill-gold mx-0.5" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
