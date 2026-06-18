'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type MockProduct, formatPrice } from './mock-data';

export type CartItem = {
  product: MockProduct;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: MockProduct, qty: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  groupedByVendor: { vendor: string; vendorId: string; verified: boolean; items: CartItem[]; subtotal: number }[];
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((product: MockProduct, qty: number) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { product, qty }];
    });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setItems(prev => prev.filter(i => i.product.id !== productId));
    } else {
      setItems(prev => prev.map(i => i.product.id === productId ? { ...i, qty } : i));
    }
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  const vendorMap = new Map<string, CartItem[]>();
  for (const item of items) {
    const key = item.product.vendorId;
    if (!vendorMap.has(key)) vendorMap.set(key, []);
    vendorMap.get(key)!.push(item);
  }

  const groupedByVendor = Array.from(vendorMap.entries()).map(([vendorId, vItems]) => ({
    vendor: vItems[0].product.vendor,
    vendorId,
    verified: vItems[0].product.verified,
    items: vItems,
    subtotal: vItems.reduce((s, i) => s + i.product.price * i.qty, 0),
  }));

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, totalItems, subtotal, groupedByVendor }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
