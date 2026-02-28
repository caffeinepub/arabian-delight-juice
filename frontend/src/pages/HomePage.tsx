import React from 'react';
import Hero from '../components/Hero';
import SpecialOffers from '../components/SpecialOffers';
import { Link } from '@tanstack/react-router';
import { MENU_CATEGORIES } from '../data/menuData';
import { CATEGORY_EMOJIS, getCategoryImage } from '../utils/menuImages';

const FEATURED_CATEGORIES = [
  'Fresh Juices',
  'Special Kunafa Treats',
  'Milk Shakes',
  'Non-Veg Starters',
  'Falooda',
  'Veg Chinese Main',
];

export default function HomePage() {
  return (
    <div>
      <Hero />

      {/* Featured Categories */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="ornament justify-center mb-3">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Explore</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Our <span className="gold-text">Categories</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {FEATURED_CATEGORIES.map(cat => (
            <Link
              key={cat}
              to="/menu"
              search={{ category: cat }}
              className="group card-luxury rounded-2xl overflow-hidden text-center"
            >
              <div className="h-28 overflow-hidden">
                <img
                  src={getCategoryImage(cat)}
                  alt={cat}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-3">
                <span className="text-xl block mb-1">{CATEGORY_EMOJIS[cat]}</span>
                <p className="text-xs font-medium text-foreground/80 leading-tight">{cat}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/menu"
            search={{ category: undefined }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors text-sm font-medium"
          >
            View All {MENU_CATEGORIES.length} Categories →
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-4xl mx-auto" />

      {/* Special Offers */}
      <SpecialOffers />

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 arabian-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/95" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="ornament justify-center mb-3">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Why Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-10">
            The <span className="gold-text">Arabian Delight</span> Experience
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { emoji: '⚡', title: '15-Minute Promise', desc: 'Every order delivered fresh and fast — guaranteed in 15 minutes.' },
              { emoji: '🌟', title: '4.2★ Rated', desc: 'Loved by 65+ customers for quality, taste, and service.' },
              { emoji: '🍽️', title: '136+ Menu Items', desc: 'From fresh juices to kunafa to Indo-Chinese — all under one roof.' },
            ].map(item => (
              <div key={item.title} className="card-luxury rounded-2xl p-6">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-serif text-lg font-semibold text-gold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
