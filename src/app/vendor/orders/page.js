// src/app/vendor/orders/page.js
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useAuth } from '../../../context/AuthContext';
import { useProductOrder } from '../../../context/ProductOrderContext';
import { useChat } from '../../../context/ChatContext';

export default function VendorOrders() {
  const router = useRouter();
  const { currentUser, isVendor } = useAuth();
  const { orders, products, updateOrderStatus, users } = useProductOrder();
  const { createConversation } = useChat();

  const [activeTab, setActiveTab] = useState('pending'); // 'pending' or 'completed'

  if (!currentUser || !isVendor) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Access Denied</h2>
          <p>This panel is restricted to approved Kikuubo vendors.</p>
        </div>
        <Footer />
      </>
    );
  }

  // Filter orders for this vendor
  const vendorOrders = orders.filter(o => o.vendor_id === currentUser.user_id);
  
  // Tab split
  const pendingQueue = vendorOrders.filter(o => o.delivery_status !== 'delivered');
  const completedQueue = vendorOrders.filter(o => o.delivery_status === 'delivered');
  
  const displayOrders = activeTab === 'pending' ? pendingQueue : completedQueue;

  const handleUpdateStatus = (orderId, type, value) => {
    if (type === 'delivery') {
      updateOrderStatus(orderId, value, null);
    } else {
      updateOrderStatus(orderId, null, value);
    }
  };

  const handleChatWithBuyer = (buyerId, productId) => {
    const convId = createConversation(buyerId, currentUser.user_id, productId);
    router.push(`/messages/${convId}`);
  };

  const getStatusBadge = (status) => {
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

  const getPaymentBadge = (status) => {
    switch (status) {
      case 'paid':
        return 'badge-success';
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
          <span style={styles.tag}>SALES TRANSACTIONS</span>
          <h1 style={styles.title}>Incoming Orders</h1>
          <p style={styles.subtitle}>Coordinate manual delivery with buyers and track USSD payments.</p>
        </div>

        {/* Navigation Tabs */}
        <div style={styles.tabsContainer} className="animate-fade">
          <button 
            onClick={() => setActiveTab('pending')}
            style={{
              ...styles.tab,
              color: activeTab === 'pending' ? 'var(--gold-dark)' : 'var(--text-secondary)',
              borderBottomColor: activeTab === 'pending' ? 'var(--gold)' : 'transparent',
              fontWeight: activeTab === 'pending' ? '700' : '600'
            }}
          >
            Pending Shipments ({pendingQueue.length})
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            style={{
              ...styles.tab,
              color: activeTab === 'completed' ? 'var(--gold-dark)' : 'var(--text-secondary)',
              borderBottomColor: activeTab === 'completed' ? 'var(--gold)' : 'transparent',
              fontWeight: activeTab === 'completed' ? '700' : '600'
            }}
          >
            Delivered Orders ({completedQueue.length})
          </button>
        </div>

        <main className="animate-slide" style={styles.main}>
          {displayOrders.length === 0 ? (
            <div style={styles.empty} className="glass-card">
              <span style={{ fontSize: '3rem' }}>📦</span>
              <h3>No orders here</h3>
              <p>You do not have any orders in this queue.</p>
            </div>
          ) : (
            <div style={styles.ordersList}>
              {displayOrders.map(order => {
                const buyerProfile = users.find(u => u.user_id === order.buyer_id);
                return (
                  <div key={order.order_id} style={styles.orderCard} className="glass-card">
                    
                    {/* Header: Buyer Info and Statuses */}
                    <div style={styles.orderHeader}>
                      <div>
                        <span style={styles.metaLabel}>BUYER ACCOUNT</span>
                        <h3 style={styles.buyerName}>{buyerProfile ? `${buyerProfile.first_name} ${buyerProfile.last_name}` : 'Kampala Buyer'}</h3>
                        <span style={styles.buyerPhone}>{buyerProfile?.phone_number || '+256...'} • Ordered {new Date(order.created_at).toLocaleDateString()}</span>
                      </div>
                      
                      <div style={styles.statuses}>
                        <div style={styles.statusCol}>
                          <span style={styles.metaLabel}>Delivery</span>
                          <span className={`badge ${getStatusBadge(order.delivery_status)}`}>
                            {order.delivery_status.toUpperCase()}
                          </span>
                        </div>
                        <div style={styles.statusCol}>
                          <span style={styles.metaLabel}>Payment</span>
                          <span className={`badge ${getPaymentBadge(order.payment_status)}`}>
                            {order.payment_status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={styles.divider}></div>

                    {/* Order Items List */}
                    <div style={styles.itemsSection}>
                      <h4 style={styles.sectionTitle}>Order Items</h4>
                      <div style={styles.itemsList}>
                        {order.items.map(item => {
                          const productDetails = products.find(p => p.product_id === item.product_id);
                          return (
                            <div key={item.product_id} style={styles.itemRow}>
                              <div style={styles.itemLeft}>
                                <img 
                                  src={productDetails?.images[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop'} 
                                  alt="" 
                                  style={styles.itemImg}
                                />
                                <div>
                                  <span style={styles.itemTitle}>{productDetails?.title || 'Clothing item'}</span>
                                  <span style={styles.itemMeta}>Qty: {item.quantity} • Size: {productDetails?.size} • Cond: {productDetails?.condition_grade}</span>
                                </div>
                              </div>
                              <span style={styles.itemPrice}>{item.price_ugx.toLocaleString()} UGX</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div style={styles.divider}></div>

                    {/* Footer Address, Total & Status Controls */}
                    <div style={styles.orderFooter}>
                      <div style={styles.addressBox}>
                        <span style={styles.metaLabel}>Delivery Address</span>
                        <p style={styles.addressText}>{order.delivery_address}</p>
                        <span style={styles.methodTag}>Coordinating Method: SafeBoda / Motorcycle Delivery</span>
                      </div>
                      
                      <div style={styles.controlsBox}>
                        <div style={styles.totalRow}>
                          <span style={styles.metaLabel}>Total Value</span>
                          <span style={styles.totalVal}>{order.total_ugx.toLocaleString()} UGX</span>
                          <span style={styles.paymentMethodText}>Method: {order.payment_method.replace(/_/g, ' ').toUpperCase()}</span>
                        </div>

                        {/* Status update selector triggers */}
                        {order.delivery_status !== 'delivered' && (
                          <div style={styles.actionControls}>
                            <div style={styles.controlRow}>
                              <span style={styles.controlLabel}>Update Delivery:</span>
                              <div style={styles.btnGroup}>
                                <button 
                                  onClick={() => handleUpdateStatus(order.order_id, 'delivery', 'dispatched')}
                                  style={{
                                    ...styles.statusBtn,
                                    backgroundColor: order.delivery_status === 'dispatched' ? 'var(--info)' : 'transparent',
                                    color: order.delivery_status === 'dispatched' ? 'var(--foreground)' : 'var(--text-secondary)'
                                  }}
                                  className="btn btn-secondary"
                                >
                                  Dispatched
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(order.order_id, 'delivery', 'delivered')}
                                  className="btn btn-secondary"
                                  style={styles.statusBtn}
                                >
                                  Delivered
                                </button>
                              </div>
                            </div>

                            <div style={styles.controlRow}>
                              <span style={styles.controlLabel}>Update Payment:</span>
                              <div style={styles.btnGroup}>
                                <button 
                                  onClick={() => handleUpdateStatus(order.order_id, 'payment', 'paid')}
                                  style={{
                                    ...styles.statusBtn,
                                    backgroundColor: order.payment_status === 'paid' ? 'var(--success)' : 'transparent',
                                    color: order.payment_status === 'paid' ? 'var(--foreground)' : 'var(--text-secondary)'
                                  }}
                                  className="btn btn-secondary"
                                >
                                  Mark Paid
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        <button 
                          onClick={() => handleChatWithBuyer(order.buyer_id, order.items[0].product_id)} 
                          className="btn btn-gold" 
                          style={styles.chatBtn}
                        >
                          💬 Chat with Buyer
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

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
    marginBottom: 40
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
  tabsContainer: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    gap: 32,
    marginBottom: 32
  },
  tab: {
    background: 'none',
    border: 'none',
    borderBottom: '3.5px solid transparent',
    padding: '12px 4px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'var(--transition-fast)'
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
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16
  },
  metaLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 4
  },
  buyerName: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 2
  },
  buyerPhone: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)'
  },
  statuses: {
    display: 'flex',
    gap: 24
  },
  statusCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    alignItems: 'flex-end'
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
  itemMeta: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)'
  },
  itemPrice: {
    fontSize: '0.95rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 24
  },
  addressBox: {
    maxWidth: 400
  },
  addressText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginTop: 6,
    lineHeight: 1.5
  },
  methodTag: {
    fontSize: '0.75rem',
    color: 'var(--gold-dark)',
    fontWeight: '700',
    marginTop: 12,
    display: 'block'
  },
  controlsBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 16,
    minWidth: 320
  },
  totalRow: {
    textAlign: 'right'
  },
  totalVal: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--gold-dark)',
    display: 'block',
    marginTop: 4,
    marginBottom: 2
  },
  paymentMethodText: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
  },
  actionControls: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    padding: 16,
    backgroundColor: 'var(--background)'
  },
  controlRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12
  },
  controlLabel: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-secondary)'
  },
  btnGroup: {
    display: 'flex',
    gap: 8
  },
  statusBtn: {
    padding: '4px 10px',
    fontSize: '0.75rem',
    height: 'auto'
  },
  chatBtn: {
    width: '100%',
    height: 40
  }
};
