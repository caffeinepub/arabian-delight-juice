import React from 'react';
import SpecialOffers from '../components/SpecialOffers';

export default function OffersPage() {
  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div className="relative py-12 px-4 text-center arabian-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background/90" />
        <div className="relative z-10">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Exclusive Deals</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-2">
            <span className="gold-text">Special</span> Offers
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Grab our limited-time deals and save big on your favorite items
          </p>
        </div>
      </div>
      <SpecialOffers />
    </main>
  );
}
