import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export default function CartDrawer() {
  const { items, updateQty, removeItem, totalAmount, discount, isOpen, closeCart } = useCart();
  const { identity, login } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const finalAmount = Math.max(0, totalAmount - discount);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      login();
      return;
    }
    closeCart();
    navigate({ to: '/checkout' });
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:w-[420px] bg-card border-l border-gold/30 flex flex-col p-0"
      >
        <SheetHeader className="px-6 py-4 border-b border-gold/20">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-serif text-xl text-foreground flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-gold" />
              Your Cart
              {items.length > 0 && (
                <span className="text-sm font-normal text-muted-foreground">
                  ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
              )}
            </SheetTitle>
            <SheetClose asChild>
              <button className="p-1.5 rounded-md hover:bg-gold/10 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </SheetClose>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-gold/40" />
            </div>
            <div>
              <p className="font-serif text-lg text-foreground/80">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">Add items from our menu to get started</p>
            </div>
            <SheetClose asChild>
              <Button
                onClick={() => navigate({ to: '/menu', search: { category: undefined } })}
                className="btn-gold border-0 mt-2"
              >
                Browse Menu
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {items.map(item => {
                  const addOnTotal = item.addOns.reduce((s, a) => s + a.extraPrice, 0);
                  const itemTotal = (item.price + addOnTotal) * item.qty;
                  return (
                    <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-background/50 border border-gold/10">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">{item.name}</p>
                        {item.addOns.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            + {item.addOns.map(a => a.name).join(', ')}
                          </p>
                        )}
                        <p className="text-xs text-gold mt-1">₹{item.price + addOnTotal} each</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold/10 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-semibold w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold/10 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-gold">₹{itemTotal}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gold/20 space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Loyalty Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <Separator className="bg-gold/20" />
                <div className="flex justify-between font-bold text-base">
                  <span className="text-foreground">Total</span>
                  <span className="text-gold">₹{finalAmount}</span>
                </div>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full btn-gold border-0 py-3 text-base font-semibold"
              >
                {isAuthenticated ? 'Proceed to Checkout' : 'Sign In to Checkout'}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
