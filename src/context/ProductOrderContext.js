// src/context/ProductOrderContext.js
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockProducts } from '../data/products';
import { mockOrders } from '../data/orders';
import { mockReviews } from '../data/reviews';

const ProductOrderContext = createContext();

export function ProductOrderProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Load from localStorage or initialize with mock data on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('kikuubo_products');
    const savedOrders = localStorage.getItem('kikuubo_orders');
    const savedReviews = localStorage.getItem('kikuubo_reviews');

    if (savedProducts && savedOrders && savedReviews) {
      try {
        setProducts(JSON.parse(savedProducts));
        setOrders(JSON.parse(savedOrders));
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        console.error('Failed to parse database state', e);
      }
    } else {
      setProducts(mockProducts);
      setOrders(mockOrders);
      setReviews(mockReviews);
    }
  }, []);

  // Save to localStorage when states change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('kikuubo_products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('kikuubo_orders', JSON.stringify(orders));
    }
  }, [orders]);

  useEffect(() => {
    if (reviews.length > 0) {
      localStorage.setItem('kikuubo_reviews', JSON.stringify(reviews));
    }
  }, [reviews]);

  const addProduct = (productData, vendorId) => {
    const newProductId = `prod-${Date.now()}`;
    const newProduct = {
      product_id: newProductId,
      vendor_id: vendorId,
      title: productData.title,
      description: productData.description,
      category: productData.category,
      condition_grade: productData.condition_grade,
      price_ugx: Number(productData.price_ugx),
      images: productData.images && productData.images.length > 0 
        ? productData.images 
        : ["https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop"], // default placeholder
      size: productData.size,
      gender: productData.gender,
      stock_count: Number(productData.stock_count || 1),
      status: 'active',
      created_at: new Date().toISOString()
    };

    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (productId, updatedData) => {
    setProducts(prev => 
      prev.map(p => 
        p.product_id === productId 
          ? { ...p, ...updatedData, price_ugx: Number(updatedData.price_ugx), stock_count: Number(updatedData.stock_count) }
          : p
      )
    );
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.product_id !== productId));
  };

  const placeOrder = (buyerId, vendorId, items, deliveryAddress, paymentMethod) => {
    const newOrderId = `order-${Date.now()}`;
    
    // Calculate total price of items
    const total_ugx = items.reduce((sum, item) => sum + (item.price_ugx * item.quantity), 0);

    const newOrder = {
      order_id: newOrderId,
      buyer_id: buyerId,
      vendor_id: vendorId,
      items,
      total_ugx,
      delivery_address: deliveryAddress,
      delivery_method: "safeboda (manual coordination)",
      delivery_status: "pending",
      payment_method: paymentMethod,
      payment_status: "pending",
      cancellation_allowed: false,
      created_at: new Date().toISOString()
    };

    // Update orders list
    setOrders(prev => [newOrder, ...prev]);

    // Update product stock / status
    items.forEach(item => {
      setProducts(prevProducts => 
        prevProducts.map(p => {
          if (p.product_id === item.product_id) {
            const newStock = Math.max(0, p.stock_count - item.quantity);
            return {
              ...p,
              stock_count: newStock,
              status: newStock === 0 ? 'sold' : p.status
            };
          }
          return p;
        })
      );
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId, deliveryStatus, paymentStatus) => {
    setOrders(prev => 
      prev.map(o => {
        if (o.order_id === orderId) {
          const updated = { ...o };
          if (deliveryStatus) updated.delivery_status = deliveryStatus;
          if (paymentStatus) updated.payment_status = paymentStatus;
          return updated;
        }
        return o;
      })
    );
  };

  const addReview = (reviewerId, vendorId, productId, rating, comment) => {
    const newReviewId = `rev-${Date.now()}`;
    const newReview = {
      review_id: newReviewId,
      reviewer_id: reviewerId,
      vendor_id: vendorId,
      product_id: productId || null,
      rating: Number(rating),
      comment,
      created_at: new Date().toISOString()
    };

    setReviews(prev => [newReview, ...prev]);
    return newReview;
  };

  const getReviewsForVendor = (vendorId) => {
    return reviews.filter(r => r.vendor_id === vendorId);
  };

  const getAverageRatingForVendor = (vendorId) => {
    const vendorReviews = getReviewsForVendor(vendorId);
    if (vendorReviews.length === 0) return 5.0;
    const sum = vendorReviews.reduce((s, r) => s + r.rating, 0);
    return Number((sum / vendorReviews.length).toFixed(1));
  };

  const value = {
    products,
    orders,
    reviews,
    addProduct,
    updateProduct,
    deleteProduct,
    placeOrder,
    updateOrderStatus,
    addReview,
    getReviewsForVendor,
    getAverageRatingForVendor
  };

  return (
    <ProductOrderContext.Provider value={value}>
      {children}
    </ProductOrderContext.Provider>
  );
}

export function useProductOrder() {
  const context = useContext(ProductOrderContext);
  if (!context) {
    throw new Error('useProductOrder must be used within a ProductOrderProvider');
  }
  return context;
}
