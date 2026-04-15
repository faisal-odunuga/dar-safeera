'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from './products';

export interface BagItem extends Product {
  selectedSize: string;
  quantity: number;
}

export function useStore() {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const loadState = async () => {
      const savedBag = localStorage.getItem('dar_safeera_bag');
      const savedWishlist = localStorage.getItem('dar_safeera_wishlist');
      
      if (savedBag) setBag(JSON.parse(savedBag));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      
      setIsInitialized(true);
    };
    
    loadState();
  }, []);

  // Sync to localStorage on changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('dar_safeera_bag', JSON.stringify(bag));
    }
  }, [bag, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('dar_safeera_wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isInitialized]);

  const addToBag = useCallback((product: Product, size: string) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1 }];
    });
  }, []);

  const removeFromBag = useCallback((id: string, size: string) => {
    setBag((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
  }, []);

  const updateQuantity = useCallback((id: string, size: string, delta: number) => {
    setBag((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedSize === size
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  return {
    bag,
    wishlist,
    addToBag,
    removeFromBag,
    updateQuantity,
    toggleWishlist,
    clearBag,
    isInitialized,
  };
}
