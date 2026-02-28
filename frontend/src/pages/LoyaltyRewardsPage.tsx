import React, { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetLoyaltyPoints, useRedeemPoints } from '../hooks/useQueries';
import { useCart } from '../contexts/CartContext';
import { Star, Gift, Lock, Zap, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

const REDEMPTION_MILESTONE = 50;

export default function LoyaltyRewardsPage() {
  const { identity, login } = useInternetIdentity();
  const [phoneInput, setPhoneInput] = useState('');
  const [submittedPhone, setSubmittedPhone] = useState('');

  const { data: pointsData, isLoading } = useGetLoyaltyPoints(submittedPhone);
  const redeemPoints = useRedeemPoints();
  const { setDiscount } = useCart();

  const points = pointsData !== undefined ? Number(pointsData) : 0;
  const progressPercent = Math.min((points / REDEMPTION_MILESTONE) * 100, 100);
  const canRedeem = points >= REDEMPTION_MILESTONE;

  if (!identity) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Sign In Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to view your loyalty rewards.</p>
          <Button onClick={login} className="btn-gold border-0">Sign In</Button>
        </div>
      </main>
    );
  }

  const handleLookup = () => {
    if (phoneInput.trim().length < 10) {
      toast.error('Please enter a valid 10-digit phone number.');
      return;
    }
    setSubmittedPhone(phoneInput.trim());
  };

  const handleRedeem = async () => {
    if (!canRedeem || !submittedPhone) return;
    try {
      const discount = await redeemPoints.mutateAsync({
        phoneNumber: submittedPhone,
        points: BigInt(REDEMPTION_MILESTONE),
      });
      const discountAmount = Number(discount);
      setDiscount(discountAmount);
      toast.success(`🎉 ₹${discountAmount} discount applied to your cart!`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to redeem points';
      toast.error(message);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Rewards</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Loyalty <span className="gold-text">Rewards</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Earn 1 point for every juice you order. Collect 10 points for a free Arabian Delight Special!
          </p>
        </div>

        {/* Phone Number Lookup */}
        <div className="card-luxury rounded-2xl p-6 mb-6">
          <h3 className="font-serif text-base font-semibold text-foreground mb-3 flex items-center gap-2">
            <Phone className="w-4 h-4 text-gold" />
            Check Your Points
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Enter the phone number you use when ordering to see your loyalty points balance.
          </p>
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="loyaltyPhone" className="sr-only">Phone Number</Label>
              <Input
                id="loyaltyPhone"
                type="tel"
                placeholder="Enter your phone number"
                value={phoneInput}
                onChange={e => setPhoneInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLookup()}
                className="bg-background/50 border-gold/30 focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Button
              onClick={handleLookup}
              className="btn-gold border-0 shrink-0"
            >
              Check
            </Button>
          </div>
        </div>

        {/* Points Card — shown only after lookup */}
        {submittedPhone && (
          <>
            <div className="card-luxury rounded-2xl p-8 mb-6 text-center relative overflow-hidden">
              <div className="absolute inset-0 arabian-pattern opacity-20" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full bg-gold/20 border-2 border-gold/50 flex items-center justify-center mx-auto mb-4 animate-glow">
                  <Star className="w-10 h-10 text-gold fill-gold/30" />
                </div>
                {isLoading ? (
                  <Skeleton className="h-16 w-32 mx-auto rounded-xl bg-card" />
                ) : (
                  <>
                    <div className="font-display text-6xl font-bold gold-text mb-1">{points}</div>
                    <p className="text-muted-foreground text-sm">Loyalty Points</p>
                    <p className="text-xs text-muted-foreground mt-1">for {submittedPhone}</p>
                  </>
                )}
              </div>
            </div>

            {/* Free Item Reward Banner */}
            {!isLoading && points >= 10 && (
              <div className="card-luxury rounded-2xl p-5 mb-6 border-2 border-gold bg-gold/5">
                <div className="flex items-center gap-3">
                  <Gift className="w-8 h-8 text-gold shrink-0" />
                  <div>
                    <p className="font-bold text-gold text-base">🎉 Congratulations!</p>
                    <p className="text-sm text-foreground mt-0.5">
                      You've earned a free <span className="gold-text font-semibold">Arabian Delight Special!</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Show this to our staff when you visit to claim your reward.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Progress */}
            <div className="card-luxury rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-base font-semibold text-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-gold" />
                  Progress to Free Item
                </h3>
                <span className="text-sm text-gold font-semibold">{Math.min(points, 10)}/10</span>
              </div>
              <Progress
                value={Math.min((points / 10) * 100, 100)}
                className="h-3 bg-muted"
              />
              <p className="text-xs text-muted-foreground mt-2">
                {points >= 10
                  ? '🎉 You have earned a free Arabian Delight Special!'
                  : `${10 - points} more juice order(s) needed for a free Arabian Delight Special`}
              </p>
            </div>

            {/* Redeem 50 Points for Discount */}
            <div className="card-luxury rounded-2xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Gift className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                    Redeem 50 Points for ₹50 Off
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Redeem 50 points for ₹50 off your next order. Discount will be applied to your cart.
                  </p>
                  <Progress
                    value={progressPercent}
                    className="h-2 bg-muted mb-3"
                  />
                  <p className="text-xs text-muted-foreground mb-4">
                    {canRedeem
                      ? '🎉 You have enough points to redeem ₹50 off!'
                      : `${REDEMPTION_MILESTONE - points} more points needed`}
                  </p>
                  <Button
                    onClick={handleRedeem}
                    disabled={!canRedeem || redeemPoints.isPending}
                    className={`w-full py-3 font-semibold ${canRedeem ? 'btn-gold border-0' : 'opacity-50 cursor-not-allowed border border-gold/30 text-gold/50'}`}
                  >
                    {redeemPoints.isPending
                      ? 'Redeeming...'
                      : canRedeem
                      ? '🎁 Redeem 50 Points for ₹50 Off'
                      : `Need ${REDEMPTION_MILESTONE - points} more points`}
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* How it works */}
        <div className="card-luxury rounded-2xl p-6">
          <h3 className="font-serif text-lg font-semibold text-foreground mb-4">How It Works</h3>
          <div className="space-y-3">
            {[
              { step: '1', text: 'Place a juice order at Arabian Delight Juice' },
              { step: '2', text: 'Earn 1 loyalty point for every juice ordered' },
              { step: '3', text: 'Collect 10 points to earn a free Arabian Delight Special!' },
              { step: '4', text: 'Accumulate 50 points to redeem ₹50 off your order' },
            ].map(item => (
              <div key={item.step} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full btn-gold flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {item.step}
                </div>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
