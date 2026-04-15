'use client';

import React, { createContext, useContext } from 'react';
import { useStore, BagItem } from '@/lib/store';
import { Product } from '@/lib/products';

interface StoreContextType {
  bag: BagItem[];
  wishlist: string[];
  addToBag: (product: Product, size: string) => void;
  removeFromBag: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  toggleWishlist: (id: string) => void;
  clearBag: () => void;
  isInitialized: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const store = useStore();
  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStoreContext() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStoreContext must be used within a StoreProvider');
  }
  return context;
}
