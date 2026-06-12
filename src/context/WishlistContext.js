// src/context/WishlistContext.js
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockWishlist } from '../data/wishlists';
import { mockProducts } from '../data/products';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist from localStorage or initialize with mock data on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('kikuubo_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist', e);
      }
    } else {
      // Map mockWishlist (ids) to actual product objects
      const initialWishlist = mockWishlist
        .map(w => mockProducts.find(p => p.product_id === w.product_id))
        .filter(Boolean);
      setWishlist(initialWishlist);
    }
  }, []);

  // Save to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('kikuubo_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.product_id === product.product_id);
      if (exists) {
        return prev.filter(item => item.product_id !== product.product_id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.product_id === productId);
  };

  const value = {
    wishlist,
    toggleWishlist,
    isInWishlist
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
