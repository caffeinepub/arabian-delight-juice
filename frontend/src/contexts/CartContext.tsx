import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface CartAddOn {
  name: string;
  extraPrice: number;
}

export interface CartItem {
  id: string;
  itemId: string;
  name: string;
  price: number;
  qty: number;
  addOns: CartAddOn[];
  category: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id' | 'qty'>) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
  discount: number;
  setDiscount: (amount: number) => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'arabian_delight_cart';

function generateCartItemId(itemId: string, addOns: CartAddOn[]): string {
  const addOnKey = addOns.map(a => a.name).sort().join('_');
  return `${itemId}_${addOnKey}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = useCallback((item: Omit<CartItem, 'id' | 'qty'>) => {
    const id = generateCartItemId(item.itemId, item.addOns);
    setItems(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) {
        return prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, id, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems(prev => prev.filter(i => i.id !== id));
    } else {
      setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setDiscount(0);
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = items.reduce((sum, i) => {
    const addOnTotal = i.addOns.reduce((s, a) => s + a.extraPrice, 0);
    return sum + (i.price + addOnTotal) * i.qty;
  }, 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      totalItems,
      totalAmount,
      discount,
      setDiscount,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
