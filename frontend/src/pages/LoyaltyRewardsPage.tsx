import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useUserPoints, useRedeemPoints } from '../hooks/useQueries';
import { useCart } from '../contexts/CartContext';
import { Star, Gift, Lock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

const REDEMPTION_MILESTONE = 50;

export default function LoyaltyRewardsPage() {
  const { identity, login } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const { data: pointsData, isLoading } = useUserPoints(principal);
  const redeemPoints = useRedeemPoints();
  const { setDiscount } = useCart();

  const points = pointsData ? Number(pointsData) : 0;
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

  const handleRedeem = async () => {
    if (!canRedeem) return;
    try {
      const discount = await redeemPoints.mutateAsync(BigInt(REDEMPTION_MILESTONE));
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
            Earn 1 point for every ₹10 spent. Redeem 50 points for ₹50 off!
          </p>
        </div>

        {/* Points Card */}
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
                <p className="text-gold font-semibold mt-1">= ₹{points} value</p>
              </>
            )}
          </div>
        </div>

        {/* Progress */}
        <div className="card-luxury rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-base font-semibold text-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-gold" />
              Progress to Next Reward
            </h3>
            <span className="text-sm text-gold font-semibold">{points}/{REDEMPTION_MILESTONE}</span>
          </div>
          <Progress
            value={progressPercent}
            className="h-3 bg-muted"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {canRedeem
              ? '🎉 You have enough points to redeem!'
              : `${REDEMPTION_MILESTONE - points} more points needed to redeem ₹${REDEMPTION_MILESTONE}`}
          </p>
        </div>

        {/* Redeem */}
        <div className="card-luxury rounded-2xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
              <Gift className="w-6 h-6 text-gold" />
            </div>
            <div className="flex-1">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                Redeem 50 Points
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Redeem 50 points for ₹50 off your next order. Discount will be applied to your cart.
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

        {/* How it works */}
        <div className="card-luxury rounded-2xl p-6">
          <h3 className="font-serif text-lg font-semibold text-foreground mb-4">How It Works</h3>
          <div className="space-y-3">
            {[
              { step: '1', text: 'Place an order at Arabian Delight Juice' },
              { step: '2', text: 'Earn 1 loyalty point for every ₹10 spent' },
              { step: '3', text: 'Accumulate 50 points to unlock a ₹50 discount' },
              { step: '4', text: 'Redeem points and enjoy your savings!' },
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
