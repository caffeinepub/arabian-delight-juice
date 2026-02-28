import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { getCategoryImage } from '../utils/menuImages';
import type { MenuItemData } from '../data/menuData';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface MenuItemCardProps {
  item: MenuItemData;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart();
  const [selectedAddOns, setSelectedAddOns] = useState<Set<string>>(new Set());
  const [added, setAdded] = useState(false);

  const toggleAddOn = (addOnName: string) => {
    setSelectedAddOns(prev => {
      const next = new Set(prev);
      if (next.has(addOnName)) next.delete(addOnName);
      else next.add(addOnName);
      return next;
    });
  };

  const selectedAddOnObjects = item.addOns.filter(a => selectedAddOns.has(a.name));
  const totalPrice = item.price + selectedAddOnObjects.reduce((s, a) => s + a.extraPrice, 0);

  const handleAddToCart = () => {
    addItem({
      itemId: item.id,
      name: item.name,
      price: item.price,
      addOns: selectedAddOnObjects,
      category: item.category,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="card-luxury rounded-2xl overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={getCategoryImage(item.category)}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <span className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm text-gold text-xs font-mono font-bold px-2 py-1 rounded-md border border-gold/30">
          #{item.itemNumber}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-serif text-base font-semibold text-foreground mb-1 leading-tight">
          {item.name}
        </h3>

        {/* Add-ons */}
        {item.addOns.length > 0 && (
          <div className="mt-2 mb-3 space-y-1.5">
            {item.addOns.map(addOn => (
              <div key={addOn.name} className="flex items-center gap-2">
                <Checkbox
                  id={`${item.id}-${addOn.name}`}
                  checked={selectedAddOns.has(addOn.name)}
                  onCheckedChange={() => toggleAddOn(addOn.name)}
                  className="border-gold/40 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                />
                <Label
                  htmlFor={`${item.id}-${addOn.name}`}
                  className="text-xs text-muted-foreground cursor-pointer"
                >
                  {addOn.name} <span className="text-gold">+₹{addOn.extraPrice}</span>
                </Label>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gold/10">
          <span className="font-display text-lg font-bold text-gold">₹{totalPrice}</span>
          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              added
                ? 'bg-green-600/20 text-green-400 border border-green-500/40'
                : 'btn-gold'
            }`}
          >
            {added ? (
              <>✓ Added</>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
