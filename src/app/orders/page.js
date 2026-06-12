// src/app/orders/page.js
'use client';

import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useProductOrder } from '../../context/ProductOrderContext';
import { useAuth } from '../../context/AuthContext';

export default function BuyerOrders() {
  const { orders, products, vendors, addReview } = useProductOrder();
  const { currentUser } = useAuth();

  // Review Dialog State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVendorId, setSelectedVendorId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewedProductIds, setReviewedProductIds] = useState(new Set());

  if (!currentUser) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Please Login</h2>
          <p>Login to view your order history.</p>
        </div>
        <Footer />
      </>
    );
  }

  // Filter orders for the logged-in buyer
  const buyerOrders = orders
    .filter(o => o.buyer_id === currentUser.user_id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const handleOpenReviewModal = (product, vendorId) => {
    setSelectedProduct(product);
    setSelectedVendorId(vendorId);
    setRating(5);
    setComment('');
    setShowReviewModal(true);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    addReview(
      currentUser.user_id,
      selectedVendorId,
      selectedProduct.product_id,
      rating,
      comment
    );

    // Track locally which products are reviewed in this session
    setReviewedProductIds(prev => {
      const updated = new Set(prev);
      updated.add(selectedProduct.product_id);
      return updated;
    });

    setShowReviewModal(false);
    alert('Thank you! Your review has been posted.');
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'delivered':
        return 'badge-success';
      case 'dispatched':
        return 'badge-info';
      case 'pending':
      default:
        return 'badge-gold';
    }
  };

  const getPaymentStatusBadgeClass = (status) => {
    switch (status) {
      case 'paid':
        return 'badge-success';
      case 'failed':
        return 'badge-error';
      case 'pending':
      default:
        return 'badge-gold';
    }
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>TRACK TRANSACTIONS</span>
          <h1 style={styles.title}>My Order History</h1>
          <p style={styles.subtitle}>Check status updates or leave reviews for completed orders.</p>
        </div>

        <main className="animate-slide" style={styles.main}>
          {buyerOrders.length === 0 ? (
            <div style={styles.empty} className="glass-card">
              <span style={{ fontSize: '3rem' }}>📦</span>
              <h3>No orders found</h3>
              <p>You haven't placed any orders yet. Explore browse page to buy clothing items!</p>
            </div>
          ) : (
            <div style={styles.ordersList}>
              {buyerOrders.map(order => {
                const vendorProfile = vendors.find(v => v.vendor_id === order.vendor_id);
                return (
                  <div key={order.order_id} style={styles.orderCard} className="glass-card">
                    {/* Order Metadata Row */}
                    <div style={styles.orderMeta}>
                      <div>
                        <span style={styles.orderIdLabel}>ORDER ID</span>
                        <h4 style={styles.orderId}>{order.order_id}</h4>
                        <span style={styles.orderDate}>Placed on {new Date(order.created_at).toLocaleDateString()}</span>
                      </div>
                      
                      <div style={styles.statusBadges}>
                        <div style={styles.badgeCol}>
                          <span style={styles.badgeLabel}>Delivery</span>
                          <span className={`badge ${getStatusBadgeClass(order.delivery_status)}`}>
                            {order.delivery_status.toUpperCase()}
                          </span>
                        </div>
                        <div style={styles.badgeCol}>
                          <span style={styles.badgeLabel}>Payment</span>
                          <span className={`badge ${getPaymentStatusBadgeClass(order.payment_status)}`}>
                            {order.payment_status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={styles.divider}></div>

                    {/* Order Items */}
                    <div style={styles.itemsSection}>
                      <h5 style={styles.sectionTitle}>Vendor: {vendorProfile?.shop_name || 'Kikuubo Shop'}</h5>
                      <div style={styles.itemsList}>
                        {order.items.map(item => {
                          const productDetails = products.find(p => p.product_id === item.product_id);
                          const isReviewed = reviewedProductIds.has(item.product_id);
                          return (
                            <div key={item.product_id} style={styles.itemRow}>
                              <div style={styles.itemLeft}>
                                <img 
                                  src={productDetails?.images[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop'} 
                                  alt={productDetails?.title || 'Clothing item'} 
                                  style={styles.itemImg}
                                />
                                <div>
                                  <span style={styles.itemTitle}>{productDetails?.title || 'Clothing item'}</span>
                                  <span style={styles.itemQty}>Quantity: {item.quantity} • Size: {productDetails?.size || 'N/A'}</span>
                                </div>
                              </div>
                              
                              <div style={styles.itemRight}>
                                <span style={styles.itemPrice}>{item.price_ugx.toLocaleString()} UGX</span>
                                {/* Review Button for Delivered Items */}
                                {order.delivery_status === 'delivered' && (
                                  <button
                                    onClick={() => handleOpenReviewModal(productDetails, order.vendor_id)}
                                    style={styles.reviewBtn}
                                    className="btn btn-secondary"
                                    disabled={isReviewed}
                                  >
                                    {isReviewed ? 'Review Submitted' : 'Write Review'}
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div style={styles.divider}></div>

                    {/* Order Footer summary */}
                    <div style={styles.orderFooter}>
                      <div style={styles.addressCol}>
                        <span style={styles.badgeLabel}>Delivery Address</span>
                        <p style={styles.addressText}>{order.delivery_address}</p>
                      </div>
                      <div style={styles.totalCol}>
                        <span style={styles.badgeLabel}>Grand Total</span>
                        <span style={styles.totalVal}>{order.total_ugx.toLocaleString()} UGX</span>
                        <span style={styles.paymentMethodText}>via {order.payment_method.replace(/_/g, ' ').toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Write Review Modal */}
      {showReviewModal && selectedProduct && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal} className="glass-card animate-scale">
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Rate & Review Item</h2>
              <p style={styles.modalSubtitle}>{selectedProduct.title}</p>
            </div>

            <form onSubmit={handleReviewSubmit}>
              <div className="form-group" style={{ textAlign: 'center' }}>
                <label className="form-label" style={{ display: 'block' }}>Rating</label>
                <div style={styles.starRow}>
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      style={styles.starBtn}
                    >
                      <span style={{ fontSize: '2.5rem', color: num <= rating ? 'var(--gold)' : 'var(--border)' }}>★</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Review Comment</label>
                <textarea
                  placeholder="Tell others about the condition, fit, material, or vendor coordination..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="form-input"
                  style={styles.textarea}
                  required
                />
              </div>

              <div style={styles.modalActions}>
                <button 
                  type="button" 
                  onClick={() => setShowReviewModal(false)} 
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-gold"
                  style={{ flex: 1 }}
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <Footer />
    </>
  );
}

const styles = {
  container: {
    paddingTop: 40,
    paddingBottom: 80
  },
  header: {
    textAlign: 'center',
    marginBottom: 48
  },
  tag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--gold-dark)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 8
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 12
  },
  subtitle: {
    fontSize: '1rem',
    color: 'var(--text-secondary)'
  },
  main: {
    maxWidth: 900,
    margin: '0 auto'
  },
  empty: {
    padding: '60px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 32
  },
  orderCard: {
    padding: 32,
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--card-border)',
    borderRadius: 'var(--radius-lg)'
  },
  orderMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16
  },
  orderIdLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em'
  },
  orderId: {
    fontSize: '1.1rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    margin: '4px 0'
  },
  orderDate: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)'
  },
  statusBadges: {
    display: 'flex',
    gap: 24
  },
  badgeCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    alignItems: 'flex-end'
  },
  badgeLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  divider: {
    height: 1,
    backgroundColor: 'var(--border)',
    margin: '20px 0'
  },
  itemsSection: {
    display: 'flex',
    flexDirection: 'column'
  },
  sectionTitle: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 16
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  itemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12
  },
  itemLeft: {
    display: 'flex',
    gap: 16,
    alignItems: 'center'
  },
  itemImg: {
    width: 60,
    height: 60,
    objectFit: 'cover',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--placeholder-bg)'
  },
  itemTitle: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    display: 'block'
  },
  itemQty: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)'
  },
  itemRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 6
  },
  itemPrice: {
    fontSize: '0.95rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  reviewBtn: {
    padding: '6px 12px',
    fontSize: '0.75rem',
    height: 'auto'
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 20
  },
  addressCol: {
    maxWidth: 500
  },
  addressText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginTop: 6
  },
  totalCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  totalVal: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--gold-dark)',
    marginTop: 4,
    marginBottom: 2
  },
  paymentMethodText: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'var(--overlay-dark)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    padding: 16
  },
  modal: {
    backgroundColor: 'var(--card-bg)',
    maxWidth: 450,
    width: '100%',
    padding: 28,
    borderRadius: 'var(--radius-lg)'
  },
  modalHeader: {
    textAlign: 'center',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: '1.35rem',
    fontWeight: '800',
    marginBottom: 4
  },
  modalSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)'
  },
  starRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8
  },
  starBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer'
  },
  textarea: {
    height: 100,
    resize: 'none'
  },
  modalActions: {
    display: 'flex',
    gap: 12,
    marginTop: 20
  }
};
