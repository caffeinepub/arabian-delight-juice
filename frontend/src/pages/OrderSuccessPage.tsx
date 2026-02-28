import React from 'react';
import { Link, useSearch } from '@tanstack/react-router';
import { CheckCircle, ShoppingBag, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderSuccessPage() {
  const search = useSearch({ from: '/order-success' }) as { orderId?: string };
  const orderId = search.orderId || 'N/A';

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500/50 flex items-center justify-center animate-glow">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>

        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
          Order <span className="gold-text">Confirmed!</span>
        </h1>
        <p className="text-muted-foreground mb-6">
          Your order has been placed successfully. We'll have it ready in 15 minutes!
        </p>

        {/* Order ID */}
        <div className="card-luxury rounded-2xl p-6 mb-6 text-left">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Order ID</span>
            <span className="font-mono text-sm font-bold text-gold">{orderId}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-gold" />
            <span>Arabian Delight Juice, Korutla, Telangana</span>
          </div>
          <div className="mt-3 p-3 rounded-xl bg-gold/10 border border-gold/20">
            <p className="text-sm text-gold font-medium text-center">
              ⏱ Every Order in 15 Minutes
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link to="/order-tracking">
            <Button className="w-full btn-gold border-0 py-3 font-semibold">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Track Your Order
            </Button>
          </Link>
          <Link to="/menu" search={{ category: undefined }}>
            <Button variant="outline" className="w-full border-gold/40 text-gold hover:bg-gold/10 py-3">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
