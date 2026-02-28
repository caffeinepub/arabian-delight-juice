import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Tag, Clock, Gift, Percent } from 'lucide-react';

const OFFERS = [
  {
    id: 1,
    icon: Percent,
    title: '20% Off on All Kunafa',
    description: 'Indulge in our signature Arabian Kunafa, Lotus Biscoff Kunafa & Nutella Kunafa at 20% off.',
    validity: 'Valid every weekend',
    category: 'Special Kunafa Treats',
    color: 'from-amber-900/40 to-amber-800/20',
    badge: '20% OFF',
  },
  {
    id: 2,
    icon: Gift,
    title: 'Free Falooda on ₹500+',
    description: 'Order above ₹500 and get a complimentary Falooda absolutely free!',
    validity: 'Valid on all orders',
    category: 'Falooda',
    color: 'from-rose-900/40 to-rose-800/20',
    badge: 'FREE',
  },
  {
    id: 3,
    icon: Tag,
    title: 'Buy 2 Milkshakes, Get 1 Free',
    description: 'Order any 2 milkshakes from our premium selection and get the 3rd one on us!',
    validity: 'Valid Mon–Thu',
    category: 'Milk Shakes',
    color: 'from-purple-900/40 to-purple-800/20',
    badge: 'B2G1',
  },
  {
    id: 4,
    icon: Clock,
    title: 'Happy Hours: 15% Off Juices',
    description: 'Enjoy 15% off on all fresh juices between 11 AM – 1 PM daily.',
    validity: '11 AM – 1 PM daily',
    category: 'Fresh Juices',
    color: 'from-green-900/40 to-green-800/20',
    badge: '15% OFF',
  },
];

export default function SpecialOffers() {
  const navigate = useNavigate();

  const handleGrabOffer = (category: string) => {
    navigate({ to: '/menu', search: { category } });
  };

  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="ornament justify-center mb-3">
          <span className="font-display text-xs tracking-widest text-gold uppercase">Limited Time</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Special <span className="gold-text">Offers</span>
        </h2>
        <div className="section-divider max-w-xs mx-auto" />
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {OFFERS.map((offer) => {
          const Icon = offer.icon;
          return (
            <div
              key={offer.id}
              className={`card-luxury rounded-2xl overflow-hidden bg-gradient-to-br ${offer.color} p-6 flex flex-col`}
            >
              {/* Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <span className="btn-gold text-xs font-bold px-3 py-1 rounded-full">
                  {offer.badge}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{offer.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 flex-1">{offer.description}</p>

              {/* Validity */}
              <div className="flex items-center gap-1.5 text-xs text-gold/80 mb-4">
                <Clock className="w-3.5 h-3.5" />
                {offer.validity}
              </div>

              {/* CTA */}
              <button
                onClick={() => handleGrabOffer(offer.category)}
                className="w-full py-2.5 rounded-xl border border-gold/50 text-gold text-sm font-semibold hover:bg-gold/10 transition-colors"
              >
                Grab Offer →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
