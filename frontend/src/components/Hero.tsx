import React from 'react';
import { Link } from '@tanstack/react-router';
import { MapPin, Star, Clock, Utensils, ShoppingBag, Bike } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt="Arabian Delight Juice"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background/90" />
        <div className="absolute inset-0 arabian-pattern opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
        {/* Logo */}
        <div className="flex justify-center mb-6 animate-float">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-gold/70 shadow-gold-lg">
            <img
              src="/assets/generated/logo-emblem.dim_256x256.png"
              alt="Arabian Delight Juice Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mb-3 animate-fade-up">
          <span className="gold-text">Arabian Delight</span>
          <br />
          <span className="text-ivory text-3xl sm:text-4xl lg:text-5xl">Juice & Café</span>
        </h1>

        {/* Tagline */}
        <div className="ornament my-4 justify-center">
          <p className="font-serif text-lg sm:text-2xl text-gold italic">
            "Every Order in 15 Minutes"
          </p>
        </div>

        {/* Location & Rating */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6 text-sm sm:text-base">
          <div className="flex items-center gap-1.5 text-foreground/80">
            <MapPin className="w-4 h-4 text-gold" />
            <span>Korutla, Telangana, India</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-gold font-semibold">4.2</span>
            <span className="text-foreground/60">(65 reviews)</span>
          </div>
          <div className="flex items-center gap-1.5 text-foreground/80">
            <Clock className="w-4 h-4 text-gold" />
            <span>Opens 11 AM</span>
          </div>
          <div className="flex items-center gap-1.5 text-foreground/80">
            <span className="text-gold font-semibold">₹200–₹400</span>
            <span className="text-foreground/60">for two</span>
          </div>
        </div>

        {/* Service Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {[
            { icon: Utensils, label: 'Dine-in' },
            { icon: ShoppingBag, label: 'Takeaway' },
            { icon: Bike, label: 'No-contact Delivery' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 bg-gold/10 text-sm font-medium text-foreground/90 backdrop-blur-sm"
            >
              <Icon className="w-4 h-4 text-gold" />
              {label}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/menu"
            search={{ category: undefined }}
            className="btn-gold px-8 py-3 rounded-full text-base font-semibold shadow-gold inline-flex items-center gap-2"
          >
            <Utensils className="w-5 h-5" />
            Explore Menu
          </Link>
          <Link
            to="/table-reservation"
            className="px-8 py-3 rounded-full text-base font-semibold border border-gold/60 text-gold hover:bg-gold/10 transition-colors inline-flex items-center gap-2"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gold/40 flex items-start justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-gold/60" />
          </div>
        </div>
      </div>
    </section>
  );
}
