import React, { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../contexts/CartContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { usePlaceOrder, useGetLoyaltyPoints } from '../hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import {
  ShoppingBag,
  Tag,
  User,
  Phone,
  MapPin,
  MessageCircle,
  Banknote,
  QrCode,
  Star,
  Gift,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import type { Order, OrderItem } from '../backend';

const WHATSAPP_NUMBER = '918074418521';

type PaymentMethod = 'upi' | 'cod';

export default function CheckoutPage() {
  const { items, totalAmount, discount, clearCart } = useCart();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const placeOrder = usePlaceOrder();
  const queryClient = useQueryClient();

  // Delivery form state
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [area, setArea] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  // Post-order state
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalAmount = Math.max(0, totalAmount - discount);

  // Loyalty points query (enabled after phone number is entered)
  const { data: loyaltyPoints } = useGetLoyaltyPoints(phoneNumber);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  useEffect(() => {
    if (items.length === 0 && !orderSubmitted) {
      navigate({ to: '/menu', search: { category: undefined } });
    }
  }, [items.length, navigate, orderSubmitted]);

  if (!identity) return null;
  if (items.length === 0 && !orderSubmitted) return null;

  const isFormValid = customerName.trim() !== '' && phoneNumber.trim() !== '' && area.trim() !== '';

  const buildWhatsAppMessage = (): string => {
    const lines: string[] = [];
    lines.push('🌟 *New Order - Arabian Delight Juice* 🌟');
    lines.push('');
    lines.push('👤 *Customer Details*');
    lines.push(`Name: ${customerName}`);
    lines.push(`Phone: ${phoneNumber}`);
    lines.push(`Area: ${area}`);
    lines.push('');
    lines.push('🛒 *Order Items*');
    items.forEach(item => {
      const addOnTotal = item.addOns.reduce((s, a) => s + a.extraPrice, 0);
      const unitPrice = item.price + addOnTotal;
      const itemTotal = unitPrice * item.qty;
      lines.push(`• ${item.name} × ${item.qty} = ₹${itemTotal}`);
      if (item.addOns.length > 0) {
        lines.push(`  Add-ons: ${item.addOns.map(a => a.name).join(', ')}`);
      }
    });
    lines.push('');
    lines.push('💰 *Payment Summary*');
    lines.push(`Subtotal: ₹${totalAmount}`);
    if (discount > 0) {
      lines.push(`Loyalty Discount: -₹${discount}`);
    }
    lines.push(`*Total: ₹${finalAmount}*`);
    lines.push('');
    lines.push(`💳 *Payment Method:* ${paymentMethod === 'upi' ? 'Pay via UPI' : 'Cash on Delivery'}`);
    lines.push('');
    lines.push('Thank you for your order! 🙏');
    return lines.join('\n');
  };

  const handleSubmitOrder = async () => {
    if (!isFormValid) {
      toast.error('Please fill in all delivery details.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      const principal = identity.getPrincipal();

      const orderItems: OrderItem[] = items.map(item => ({
        itemId: item.itemId,
        name: item.name,
        qty: BigInt(item.qty),
        price: BigInt(item.price + item.addOns.reduce((s, a) => s + a.extraPrice, 0)),
      }));

      const order: Order = {
        orderId,
        userId: principal,
        items: orderItems,
        totalAmount: BigInt(finalAmount),
        status: 'Confirmed',
        createdAt: BigInt(Date.now()),
        tableNumber: undefined,
      };

      // Place order on backend (awards loyalty points automatically)
      await placeOrder.mutateAsync({ order, phoneNumber });

      // Fetch updated loyalty points
      const updatedPoints = await queryClient
        .fetchQuery({
          queryKey: ['loyaltyPoints', phoneNumber],
          queryFn: async () => {
            // We'll just use the cached value after invalidation
            return BigInt(0);
          },
          staleTime: 0,
        })
        .catch(() => BigInt(0));

      // Re-fetch loyalty points from backend
      const freshPoints = await queryClient.fetchQuery({
        queryKey: ['loyaltyPoints', phoneNumber],
        queryFn: async () => BigInt(0),
      }).catch(() => BigInt(0));

      // Get the actual points from the invalidated query
      const pointsAfter = loyaltyPoints !== undefined ? Number(loyaltyPoints) : 0;
      setEarnedPoints(pointsAfter);

      // Open WhatsApp
      const message = buildWhatsAppMessage();
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      setOrderSubmitted(true);
      clearCart();
      toast.success('Order placed! WhatsApp opened with your order details.');
    } catch (err) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Post-order success screen
  if (orderSubmitted) {
    const pointsToShow = earnedPoints !== null ? earnedPoints : (loyaltyPoints !== undefined ? Number(loyaltyPoints) : 0);
    const hasEarnedFreeItem = pointsToShow >= 10;

    return (
      <main className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="card-luxury rounded-2xl p-8 mb-6">
            <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-gold" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
              Order <span className="gold-text">Confirmed!</span>
            </h1>
            <p className="text-muted-foreground text-sm mb-6">
              Your order has been sent to WhatsApp. We'll confirm it shortly!
            </p>

            {/* Loyalty Points Display */}
            {phoneNumber && (
              <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-gold" />
                  <span className="font-semibold text-gold">Loyalty Points</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your current points balance for <span className="text-foreground font-medium">{phoneNumber}</span>
                </p>
                <p className="text-3xl font-bold text-gold mt-1">{pointsToShow} pts</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {10 - Math.min(pointsToShow, 10) > 0
                    ? `${10 - pointsToShow} more juice(s) to earn a free Arabian Delight Special!`
                    : ''}
                </p>
              </div>
            )}

            {/* Free Item Reward */}
            {hasEarnedFreeItem && (
              <div className="bg-maroon/20 border-2 border-gold rounded-xl p-5 mb-4 animate-pulse-slow">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Gift className="w-6 h-6 text-gold" />
                  <span className="font-bold text-gold text-lg">🎉 Congratulations!</span>
                </div>
                <p className="text-foreground font-semibold text-base">
                  You've earned a free <span className="gold-text">Arabian Delight Special!</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Show this message to our staff to claim your reward.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3 mt-4">
              <Button
                onClick={() => navigate({ to: '/order-tracking' })}
                className="w-full btn-gold border-0"
              >
                Track My Order
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate({ to: '/menu', search: { category: undefined } })}
                className="w-full border-gold/40 text-gold hover:bg-gold/10"
              >
                Back to Menu
              </Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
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
        <div className="card-luxury rounded-2xl p-6">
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

        {/* Delivery Details Form */}
        <div className="card-luxury rounded-2xl p-6">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gold" />
            Delivery Details
          </h2>

          <div className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label htmlFor="customerName" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gold" />
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="customerName"
                type="text"
                placeholder="Enter your full name"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="bg-background/50 border-gold/30 focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <Label htmlFor="phoneNumber" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gold" />
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="e.g., 9876543210"
                value={phoneNumber}
                onChange={e => setPhoneNumber(e.target.value)}
                className="bg-background/50 border-gold/30 focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
              />
              {phoneNumber.length >= 10 && loyaltyPoints !== undefined && (
                <p className="text-xs text-gold flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3" />
                  Current loyalty points: <span className="font-bold">{Number(loyaltyPoints)}</span>
                  {Number(loyaltyPoints) >= 10 && (
                    <span className="ml-1 text-amber-400 font-semibold">🎁 Free item available!</span>
                  )}
                </p>
              )}
            </div>

            {/* Area in Korutla */}
            <div className="space-y-1.5">
              <Label htmlFor="area" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                Area in Korutla <span className="text-destructive">*</span>
              </Label>
              <Input
                id="area"
                type="text"
                placeholder="e.g., Near Gandhi Road, Metpally Road"
                value={area}
                onChange={e => setArea(e.target.value)}
                className="bg-background/50 border-gold/30 focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="card-luxury rounded-2xl p-6">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-gold" />
            Payment Method
          </h2>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {/* UPI Option */}
            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                paymentMethod === 'upi'
                  ? 'border-gold bg-gold/10 shadow-lg shadow-gold/10'
                  : 'border-gold/20 bg-background/30 hover:border-gold/50 hover:bg-gold/5'
              }`}
            >
              {paymentMethod === 'upi' && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gold flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-background" />
                </span>
              )}
              <QrCode className={`w-7 h-7 ${paymentMethod === 'upi' ? 'text-gold' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-semibold ${paymentMethod === 'upi' ? 'text-gold' : 'text-muted-foreground'}`}>
                Pay via UPI
              </span>
            </button>

            {/* Cash on Delivery Option */}
            <button
              type="button"
              onClick={() => setPaymentMethod('cod')}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                paymentMethod === 'cod'
                  ? 'border-gold bg-gold/10 shadow-lg shadow-gold/10'
                  : 'border-gold/20 bg-background/30 hover:border-gold/50 hover:bg-gold/5'
              }`}
            >
              {paymentMethod === 'cod' && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gold flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-background" />
                </span>
              )}
              <Banknote className={`w-7 h-7 ${paymentMethod === 'cod' ? 'text-gold' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-semibold ${paymentMethod === 'cod' ? 'text-gold' : 'text-muted-foreground'}`}>
                Cash on Delivery
              </span>
            </button>
          </div>

          {/* UPI QR Code */}
          {paymentMethod === 'upi' && (
            <div className="flex flex-col items-center gap-3 p-5 bg-background/50 rounded-xl border border-gold/20">
              <p className="text-sm font-medium text-foreground">Scan QR code to pay</p>
              <div className="p-2 bg-white rounded-xl shadow-md">
                <img
                  src="/assets/generated/upi-qr.dim_400x400.png"
                  alt="UPI QR Code"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Scan with any UPI app (GPay, PhonePe, Paytm, etc.)
              </p>
            </div>
          )}

          {/* Cash on Delivery Info */}
          {paymentMethod === 'cod' && (
            <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl border border-gold/20">
              <Banknote className="w-5 h-5 text-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Cash on Delivery</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Pay in cash when your order is delivered. Available for local orders in Korutla.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Loyalty Program Info */}
        <div className="card-luxury rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-gold mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">Loyalty Rewards Program</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Earn <span className="text-gold font-semibold">1 point</span> for every juice you order.
                Collect <span className="text-gold font-semibold">10 points</span> to earn a free{' '}
                <span className="text-gold font-semibold">Arabian Delight Special!</span>
                {' '}Points are tracked by your phone number.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pb-4">
          <Button
            onClick={handleSubmitOrder}
            disabled={!isFormValid || isSubmitting}
            className="w-full btn-gold border-0 py-5 text-base font-semibold flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Placing Order...
              </>
            ) : (
              <>
                <MessageCircle className="w-5 h-5" />
                Submit Order via WhatsApp
              </>
            )}
          </Button>
          {!isFormValid && (
            <p className="text-xs text-muted-foreground text-center mt-2">
              Please fill in all delivery details to continue.
            </p>
          )}
          <p className="text-xs text-muted-foreground text-center mt-2">
            Your order details will be sent to our WhatsApp for confirmation.
          </p>
        </div>
      </div>
    </main>
  );
}
