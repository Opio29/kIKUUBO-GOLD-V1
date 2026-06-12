// src/app/cart/page.js
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useProductOrder } from '../../context/ProductOrderContext';

export default function Cart() {
  const router = useRouter();
  const { cartItems, removeFromCart, cartTotal, getItemsByVendor, clearCart } = useCart();
  const { currentUser } = useAuth();
  const { placeOrder, vendors } = useProductOrder();

  // Checkout Form State
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mtn_mobile_money');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Success Modal State
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successOrders, setSuccessOrders] = useState([]);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }

    if (!address.trim()) {
      alert('Please provide a delivery address.');
      return;
    }

    setIsSubmitting(true);

    // Group items by vendor to create separate orders
    const itemsByVendor = getItemsByVendor();
    const createdOrders = [];

    // Place an order for each vendor group
    Object.keys(itemsByVendor).forEach(vendorId => {
      const vendorItems = itemsByVendor[vendorId].map(item => ({
        product_id: item.product.product_id,
        quantity: item.quantity,
        price_ugx: item.product.price_ugx
      }));

      const newOrder = placeOrder(
        currentUser.user_id,
        vendorId,
        vendorItems,
        address,
        paymentMethod
      );

      const vendorProfile = vendors.find(v => v.vendor_id === vendorId);
      createdOrders.push({
        ...newOrder,
        shop_name: vendorProfile?.shop_name || 'Kikuubo Vendor'
      });
    });

    setSuccessOrders(createdOrders);
    setIsSubmitting(false);
    setShowSuccessModal(true);
    clearCart();
  };

  const getUSSDInstructions = () => {
    if (paymentMethod === 'mtn_mobile_money') {
      return {
        code: '*165#',
        steps: [
          'Dial *165# on your phone',
          'Select Option 1 (Send Money)',
          'Select Option 1 (To Mobile User)',
          'Enter the Vendor\'s phone number (provided in the chat)',
          'Enter the exact order amount',
          'Enter your PIN to authorize payment'
        ]
      };
    } else if (paymentMethod === 'airtel_money') {
      return {
        code: '*185#',
        steps: [
          'Dial *185# on your phone',
          'Select Option 1 (Send Money)',
          'Enter the Vendor\'s phone number (provided in the chat)',
          'Enter the exact order amount',
          'Enter your PIN to authorize payment'
        ]
      };
    }
    return null;
  };

  const ussdInfo = getUSSDInstructions();

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>YOUR SELECTIONS</span>
          <h1 style={styles.title}>Shopping Cart</h1>
          <p style={styles.subtitle}>Review your items and proceed to coordinate checkout.</p>
        </div>

        <div style={styles.layout} className="cart-layout">
          {cartItems.length === 0 ? (
            <div style={styles.empty} className="glass-card animate-slide">
              <span style={styles.emptyIcon}>🛒</span>
              <h3>Your cart is empty</h3>
              <p>Discover products in the browse section and add them here.</p>
              <Link href="/browse" className="btn btn-gold" style={{ marginTop: 20 }}>
                Browse Clothes
              </Link>
            </div>
          ) : (
            <>
              {/* Left: Cart Items List */}
              <main style={styles.main} className="animate-slide">
                <div style={styles.itemsList}>
                  {cartItems.map(item => (
                    <div key={item.product.product_id} style={styles.itemCard} className="glass-card">
                      <img src={item.product.images[0]} alt={item.product.title} style={styles.itemImg} />
                      <div style={styles.itemInfo}>
                        <h3 style={styles.itemTitle}>{item.product.title}</h3>
                        <span style={styles.itemMeta}>Size: {item.product.size} • Category: {item.product.category}</span>
                        <span style={styles.itemPrice}>{item.product.price_ugx.toLocaleString()} UGX</span>
                      </div>
                      
                      <div style={styles.qtyDisplay}>{item.quantity} pcs</div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => removeFromCart(item.product.product_id)} 
                        style={styles.removeBtn}
                        title="Remove item"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </main>

              {/* Right: Checkout Sidebar */}
              <aside style={styles.sidebar} className="glass-card animate-fade cart-sidebar">
                <h3 style={styles.sidebarTitle}>Order Summary</h3>
                
                <div style={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span style={styles.summaryVal}>{cartTotal.toLocaleString()} UGX</span>
                </div>
                
                {/* Note about delivery fee being handled outside */}
                <div style={styles.deliveryNote} className="glass-card">
                  <strong>🛵 Manual Delivery Coordination</strong>
                  <p>Delivery is coordinated manually with vendors via SafeBoda or private transport. Cost is settled outside the app.</p>
                </div>

                <div style={styles.divider}></div>

                <div style={{ ...styles.summaryRow, marginBottom: 24 }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '800' }}>Total Cost</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--gold-dark)' }}>
                    {cartTotal.toLocaleString()} UGX
                  </span>
                </div>

                {/* Checkout Form */}
                <form onSubmit={handleCheckoutSubmit}>
                  <div className="form-group">
                    <label className="form-label">Delivery Address (Kampala / Uganda)</label>
                    <textarea 
                      placeholder="e.g. Plot 12, Wandegeya Road, near Makerere Main Gate..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="form-input"
                      style={styles.textarea}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Payment Method</label>
                    <div style={styles.radioGroup}>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="mtn_mobile_money"
                          checked={paymentMethod === 'mtn_mobile_money'}
                          onChange={() => setPaymentMethod('mtn_mobile_money')}
                          style={styles.radioInput}
                        />
                        MTN Mobile Money (USSD)
                      </label>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="airtel_money"
                          checked={paymentMethod === 'airtel_money'}
                          onChange={() => setPaymentMethod('airtel_money')}
                          style={styles.radioInput}
                        />
                        Airtel Money (USSD)
                      </label>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="cash_on_delivery"
                          checked={paymentMethod === 'cash_on_delivery'}
                          onChange={() => setPaymentMethod('cash_on_delivery')}
                          style={styles.radioInput}
                        />
                        Cash on Delivery
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-gold" 
                    style={styles.checkoutBtn}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing Order...' : 'Submit Order'}
                  </button>
                </form>
              </aside>
            </>
          )}
        </div>
      </div>

      {/* Checkout Success / USSD Instructions Modal */}
      {showSuccessModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal} className="glass-card animate-scale">
            <div style={styles.modalHeader}>
              <span style={{ fontSize: '3rem' }}>🎉</span>
              <h2 style={styles.modalTitle}>Order Submitted Successfully!</h2>
              <p style={styles.modalSubtitle}>Your order has been split and sent to the vendors.</p>
            </div>

            <div style={styles.orderSummaryBox}>
              <h4 style={styles.boxTitle}>Created Orders:</h4>
              {successOrders.map(order => (
                <div key={order.order_id} style={styles.orderSummaryItem}>
                  <span><strong>{order.shop_name}</strong></span>
                  <span>{order.total_ugx.toLocaleString()} UGX</span>
                </div>
              ))}
            </div>

            {/* USSD Instructions Panel */}
            {ussdInfo && (
              <div style={styles.ussdBox} className="glass-card">
                <span style={styles.ussdTitle}>📲 Payment Instructions ({paymentMethod === 'mtn_mobile_money' ? 'MTN' : 'Airtel'})</span>
                <p style={styles.ussdInstruction}>Please dial the code below to transfer funds to the vendor's line:</p>
                <div style={styles.ussdCode}>{ussdInfo.code}</div>
                <ol style={styles.ussdSteps}>
                  {ussdInfo.steps.map((step, i) => (
                    <li key={i} style={styles.ussdStep}>{step}</li>
                  ))}
                </ol>
                <p style={styles.ussdWarning}>⚠️ Share your payment confirmation message in the vendor chat thread to verify your order.</p>
              </div>
            )}

            {paymentMethod === 'cash_on_delivery' && (
              <div style={styles.codBox} className="glass-card">
                <span style={styles.ussdTitle}>💵 Cash on Delivery Verified</span>
                <p style={styles.ussdInstruction}>Please ensure you have the exact cash amount ready at delivery. The vendor will contact you to coordinate drop-off.</p>
              </div>
            )}

            <button 
              onClick={() => {
                setShowSuccessModal(false);
                router.push('/orders');
              }} 
              className="btn btn-gold" 
              style={{ width: '100%', marginTop: 24 }}
            >
              Go to My Orders
            </button>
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
  layout: {
    display: 'flex',
    gap: 32,
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  main: {
    flex: '1 1 600px'
  },
  sidebar: {
    width: 400,
    padding: 24,
    backgroundColor: 'var(--card-bg)',
    flexShrink: 0
  },
  empty: {
    padding: '80px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--card-bg)',
    width: '100%'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: 20,
    display: 'block'
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20
  },
  itemCard: {
    display: 'flex',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'var(--card-bg)',
    gap: 20
  },
  itemImg: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--placeholder-bg)'
  },
  itemInfo: {
    flexGrow: 1
  },
  itemTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 4
  },
  itemMeta: {
    display: 'block',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginBottom: 8
  },
  itemPrice: {
    fontSize: '0.95rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  qtyDisplay: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    padding: '4px 12px',
    background: 'var(--background)',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)'
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: '50%',
    transition: 'var(--transition-fast)'
  },
  sidebarTitle: {
    fontSize: '1.25rem',
    fontWeight: '800',
    marginBottom: 20,
    borderBottom: '1px solid var(--border)',
    paddingBottom: 12
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    fontSize: '0.95rem',
    color: 'var(--text-secondary)'
  },
  summaryVal: {
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  deliveryNote: {
    padding: 16,
    fontSize: '0.8rem',
    backgroundColor: 'var(--background)',
    color: 'var(--text-secondary)',
    marginBottom: 20
  },
  divider: {
    height: 1,
    backgroundColor: 'var(--border)',
    margin: '20px 0'
  },
  textarea: {
    height: 80,
    resize: 'none'
  },
  radioGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    marginTop: 8
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    cursor: 'pointer'
  },
  radioInput: {
    accentColor: 'var(--gold)',
    width: 18,
    height: 18
  },
  checkoutBtn: {
    width: '100%',
    height: 48,
    marginTop: 24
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
    maxWidth: 500,
    width: '100%',
    padding: 32,
    borderRadius: 'var(--radius-lg)',
    maxHeight: '90vh',
    overflowY: 'auto'
  },
  modalHeader: {
    textAlign: 'center',
    marginBottom: 24
  },
  modalTitle: {
    fontSize: '1.5rem',
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 8
  },
  modalSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)'
  },
  orderSummaryBox: {
    backgroundColor: 'var(--background)',
    borderRadius: 'var(--radius-sm)',
    padding: 16,
    marginBottom: 20
  },
  boxTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    marginBottom: 8,
    textTransform: 'uppercase'
  },
  orderSummaryItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    marginBottom: 8,
    color: 'var(--text-primary)'
  },
  ussdBox: {
    padding: 20,
    backgroundColor: 'var(--card-bg)',
    borderColor: 'var(--gold)',
    borderRadius: 'var(--radius-md)'
  },
  ussdTitle: {
    fontWeight: '800',
    fontSize: '0.95rem',
    color: 'var(--gold-dark)',
    display: 'block',
    marginBottom: 12
  },
  ussdInstruction: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginBottom: 12
  },
  ussdCode: {
    fontSize: '1.5rem',
    fontWeight: '900',
    textAlign: 'center',
    backgroundColor: 'var(--background)',
    padding: '12px 0',
    borderRadius: 'var(--radius-sm)',
    letterSpacing: '0.05em',
    color: 'var(--text-primary)',
    border: '1px dashed var(--border)',
    marginBottom: 16
  },
  ussdSteps: {
    paddingLeft: 20,
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginBottom: 16,
    lineHeight: 1.6
  },
  ussdStep: {
    marginBottom: 4
  },
  ussdWarning: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)'
  },
  codBox: {
    padding: 20,
    backgroundColor: 'var(--card-bg)',
    borderColor: 'var(--border)',
    borderRadius: 'var(--radius-md)'
  }
};
