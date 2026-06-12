// src/context/Providers.js
'use client';

import React from 'react';
import { AuthProvider } from './AuthContext';
import { ProductOrderProvider } from './ProductOrderContext';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import { ChatProvider } from './ChatContext';

export function Providers({ children }) {
  return (
    <AuthProvider>
      <ProductOrderProvider>
        <CartProvider>
          <WishlistProvider>
            <ChatProvider>
              {children}
            </ChatProvider>
          </WishlistProvider>
        </CartProvider>
      </ProductOrderProvider>
    </AuthProvider>
  );
}
