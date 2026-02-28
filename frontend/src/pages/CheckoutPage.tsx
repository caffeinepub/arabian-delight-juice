import React, { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../contexts/CartContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { usePlaceOrder } from '../hooks/useQueries';
import { ShoppingBag, CreditCard, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type { Order, OrderItem } from '../backend';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CheckoutPage() {
  const { items, totalAmount, discount, clearCart } = useCart();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const placeOrder = usePlaceOrder();

  const finalAmount = Math.max(0, totalAmount - discount);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  useEffect(() => {
    if (items.length === 0) {
      navigate({ to: '/menu', search: { category: undefined } });
    }
  }, [items.length, navigate]);

  if (!identity || items.length === 0) return null;

  const handlePayWithRazorpay = () => {
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const principal = identity.getPrincipal();

    const orderItems: OrderItem[] = items.map(item => ({
      itemId: item.itemId,
      name: item.name,
      qty: BigInt(item.qty),
      price: BigInt(item.price + item.addOns.reduce((s, a) => s + a.extraPrice, 0)),
    }));

    const options = {
      key: 'rzp_test_1DP5mmOlF5G5ag',
      amount: finalAmount * 100,
      currency: 'INR',
      name: 'Arabian Delight Juice',
      description: `Order ${orderId}`,
      image: '/assets/generated/logo-emblem.dim_256x256.png',
      handler: async function () {
        try {
          const order: Order = {
            orderId,
            userId: principal,
            items: orderItems,
            totalAmount: BigInt(finalAmount),
            status: 'Confirmed',
            createdAt: BigInt(Date.now()),
            tableNumber: undefined,
          };
          await placeOrder.mutateAsync(order);
          clearCart();
          navigate({ to: '/order-success', search: { orderId } });
        } catch {
          toast.error('Failed to save order. Please contact support.');
        }
      },
      prefill: {
        name: '',
        email: '',
      },
      theme: {
        color: '#C9A84C',
      },
      modal: {
        ondismiss: () => {
          toast.info('Payment cancelled');
        },
      },
    };

    if (typeof window.Razorpay === 'undefined') {
      toast.error('Payment gateway not loaded. Please refresh the page.');
      return;
    }

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Checkout</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Order <span className="gold-text">Summary</span>
          </h1>
        </div>

        {/* Order Items */}
        <div className="card-luxury rounded-2xl p-6 mb-6">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold" />
            Your Items
          </h2>
          <div className="space-y-3">
            {items.map(item => {
              const addOnTotal = item.addOns.reduce((s, a) => s + a.extraPrice, 0);
              const itemTotal = (item.price + addOnTotal) * item.qty;
              return (
                <div key={item.id} className="flex justify-between items-start text-sm">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.name}</p>
                    {item.addOns.length > 0 && (
                      <p className="text-xs text-muted-foreground">
                        + {item.addOns.map(a => a.name).join(', ')}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      ₹{item.price + addOnTotal} × {item.qty}
                    </p>
                  </div>
                  <span className="font-semibold text-gold ml-4">₹{itemTotal}</span>
                </div>
              );
            })}
          </div>

          <Separator className="my-4 bg-gold/20" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-400">
                <span className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Loyalty Discount
                </span>
                <span>-₹{discount}</span>
              </div>
            )}
            <Separator className="bg-gold/20" />
            <div className="flex justify-between font-bold text-base">
              <span className="text-foreground">Total Amount</span>
              <span className="text-gold text-lg">₹{finalAmount}</span>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="card-luxury rounded-2xl p-6">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-gold" />
            Payment
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Secure payment powered by Razorpay. Supports UPI, cards, net banking & wallets.
          </p>
          <Button
            onClick={handlePayWithRazorpay}
            disabled={placeOrder.isPending}
            className="w-full btn-gold border-0 py-4 text-base font-semibold"
          >
            {placeOrder.isPending ? 'Processing...' : `Pay ₹${finalAmount} with Razorpay`}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">
            🔒 Your payment is secured with 256-bit SSL encryption
          </p>
        </div>
      </div>
    </main>
  );
}
