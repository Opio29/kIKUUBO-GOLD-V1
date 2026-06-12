// src/context/AuthContext.js
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/users';
import { mockVendors } from '../data/vendors';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(mockUsers);
  const [vendors, setVendors] = useState(mockVendors);

  // Initialize with Florence Nsubuga (Buyer) as the default user for easy testing
  useEffect(() => {
    const defaultUser = mockUsers.find(u => u.user_id === 'user-buyer-1');
    setCurrentUser(defaultUser);
  }, []);

  const login = (phone_number, role) => {
    // Find user by phone number
    let user = users.find(u => u.phone_number === phone_number);
    
    if (!user) {
      // For mock login, if user doesn't exist, auto-create them
      const newUserId = `user-${role}-${Date.now()}`;
      user = {
        user_id: newUserId,
        role: role || 'buyer',
        first_name: 'Mock',
        last_name: role === 'vendor' ? 'Vendor' : 'Buyer',
        phone_number: phone_number,
        email: `${role || 'buyer'}@example.com`,
        location: 'Kampala, Uganda',
        whatsapp_verified: true,
        created_at: new Date().toISOString()
      };
      
      setUsers(prev => [...prev, user]);
      
      if (role === 'vendor') {
        const newVendor = {
          vendor_id: newUserId,
          shop_name: 'My New Kikuubo Shop',
          bio: 'Welcome to my shop! We offer quality thrifted items.',
          profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
          location: 'Kampala, Uganda',
          average_rating: 5.0,
          total_sales: 0,
          created_at: new Date().toISOString()
        };
        setVendors(prev => [...prev, newVendor]);
      }
    }
    
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const register = (userData) => {
    const newUserId = `user-${userData.role}-${Date.now()}`;
    const newUser = {
      user_id: newUserId,
      role: userData.role,
      first_name: userData.first_name,
      last_name: userData.last_name,
      phone_number: userData.phone_number,
      email: userData.email || '',
      location: userData.location || 'Kampala, Uganda',
      whatsapp_verified: true,
      created_at: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUser]);

    if (userData.role === 'vendor') {
      const newVendor = {
        vendor_id: newUserId,
        shop_name: userData.shop_name || `${userData.first_name}'s Boutique`,
        bio: userData.bio || 'Quality clothes from Kikuubo.',
        profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
        location: userData.location || 'Kampala, Uganda',
        average_rating: 5.0,
        total_sales: 0,
        created_at: new Date().toISOString()
      };
      setVendors(prev => [...prev, newVendor]);
    }

    setCurrentUser(newUser);
    return newUser;
  };

  const switchUser = (userId) => {
    const user = users.find(u => u.user_id === userId);
    if (user) {
      setCurrentUser(user);
    }
  };

  const value = {
    currentUser,
    users,
    vendors,
    login,
    logout,
    register,
    switchUser,
    isBuyer: currentUser?.role === 'buyer',
    isVendor: currentUser?.role === 'vendor'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
