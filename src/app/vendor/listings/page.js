// src/app/vendor/listings/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useAuth } from '../../../context/AuthContext';
import { useProductOrder } from '../../../context/ProductOrderContext';

export default function VendorListings() {
  const { currentUser, isVendor } = useAuth();
  const { products, deleteProduct } = useProductOrder();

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

  // Filter products listed by this vendor
  const vendorProducts = products.filter(p => p.vendor_id === currentUser.user_id);

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      deleteProduct(productId);
      alert('Listing deleted successfully.');
    }
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <div style={styles.titleRow}>
            <div>
              <span style={styles.tag}>INVENTORY STORAGE</span>
              <h1 style={styles.title}>My Active Listings</h1>
            </div>
            <Link href="/vendor/listings/new" className="btn btn-gold">
              ➕ Create New Listing
            </Link>
          </div>
          <p style={styles.subtitle}>Manage your clothes, shoes, and bags catalog. Stock counts automatically adjust upon purchase.</p>
        </div>

        <main className="animate-slide">
          {vendorProducts.length === 0 ? (
            <div style={styles.empty} className="glass-card">
              <span style={{ fontSize: '3rem' }}>👗</span>
              <h3>No items listed yet</h3>
              <p>Start listing clothing items from Kikuubo Market to attract Kampala buyers!</p>
              <Link href="/vendor/listings/new" className="btn btn-gold" style={{ marginTop: 20 }}>
                List Your First Item
              </Link>
            </div>
          ) : (
            <div style={styles.listingsGrid}>
              {vendorProducts.map(product => (
                <div key={product.product_id} style={styles.productCard} className="glass-card">
                  <div style={styles.productImgContainer}>
                    <img 
                      src={product.images[0]} 
                      alt={product.title} 
                      style={styles.productImage}
                    />
                    <span className={`badge ${product.status === 'active' ? 'badge-success' : 'badge-error'}`} style={styles.statusBadge}>
                      {product.status.toUpperCase()}
                    </span>
                  </div>

                  <div style={styles.productDetails}>
                    <span style={styles.productCategory}>{product.category.toUpperCase()} • SIZE {product.size}</span>
                    <h3 style={styles.productTitle}>{product.title}</h3>
                    
                    <div style={styles.productStats}>
                      <span>Stock: <strong>{product.stock_count} pcs</strong></span>
                      <span>Cond: <strong>{product.condition_grade.replace('_', ' ')}</strong></span>
                    </div>

                    <div style={styles.productPriceRow}>
                      <span style={styles.productPrice}>{product.price_ugx.toLocaleString()} UGX</span>
                      
                      {/* Action buttons */}
                      <div style={styles.btnRow}>
                        <Link href={`/vendor/listings/${product.product_id}`} className="btn btn-secondary" style={styles.editBtn} title="Edit listing">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </Link>
                        <button 
                          onClick={() => handleDelete(product.product_id)} 
                          className="btn btn-secondary" 
                          style={styles.deleteBtn}
                          title="Delete listing"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--error)' }}>
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
    marginBottom: 40
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 12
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
    marginBottom: 0
  },
  subtitle: {
    fontSize: '1rem',
    color: 'var(--text-secondary)'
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
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 24
  },
  productCard: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--card-bg)'
  },
  productImgContainer: {
    height: 240,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'var(--placeholder-bg)'
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10
  },
  productDetails: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1
  },
  productCategory: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    marginBottom: 8
  },
  productTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 12,
    lineHeight: 1.4,
    height: '2.8em',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  },
  productStats: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    marginBottom: 16
  },
  productPriceRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto'
  },
  productPrice: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  btnRow: {
    display: 'flex',
    gap: 8
  },
  editBtn: {
    width: 32,
    height: 32,
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  deleteBtn: {
    width: 32,
    height: 32,
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
