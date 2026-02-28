import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useOrdersByUser } from '../hooks/useQueries';
import OrderStatusStepper from '../components/OrderStatusStepper';
import { ShoppingBag, Clock, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function OrderTrackingPage() {
  const { identity, login } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const { data: orders, isLoading } = useOrdersByUser(principal);

  if (!identity) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Sign In Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to view your order history.</p>
          <Button onClick={login} className="btn-gold border-0">Sign In</Button>
        </div>
      </main>
    );
  }

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp)).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Track</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            My <span className="gold-text">Orders</span>
          </h1>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Skeleton key={i} className="h-48 rounded-2xl bg-card" />
            ))}
          </div>
        ) : !orders || orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10 text-gold/40" />
            </div>
            <p className="font-serif text-xl text-foreground/80 mb-2">No orders yet</p>
            <p className="text-muted-foreground text-sm">Your order history will appear here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {[...orders].reverse().map(order => (
              <div key={order.orderId} className="card-luxury rounded-2xl p-6">
                {/* Order Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="font-mono text-sm font-bold text-gold">{order.orderId}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(order.createdAt)}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-gold">₹{order.totalAmount.toString()}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      order.status === 'Delivered'
                        ? 'border-green-500/40 text-green-400 bg-green-500/10'
                        : order.status === 'Confirmed'
                        ? 'border-gold/40 text-gold bg-gold/10'
                        : 'border-blue-500/40 text-blue-400 bg-blue-500/10'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Status Stepper */}
                <div className="mb-5">
                  <OrderStatusStepper status={order.status} />
                </div>

                {/* Items */}
                <div className="border-t border-gold/10 pt-4">
                  <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Items</p>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-foreground/80">
                          {item.name} × {item.qty.toString()}
                        </span>
                        <span className="text-gold font-medium">
                          ₹{(Number(item.price) * Number(item.qty)).toString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
