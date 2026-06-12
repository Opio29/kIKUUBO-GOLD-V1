// src/app/wishlist/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useWishlist } from '../../context/WishlistContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>SAVED FOR LATER</span>
          <h1 style={styles.title}>My Thrifting Wishlist</h1>
          <p style={styles.subtitle}>Manage the hidden treasures you've saved. Ready to make them yours?</p>
        </div>

        <main className="animate-slide">
          {wishlist.length === 0 ? (
            <div style={styles.empty} className="glass-card">
              <span style={styles.emptyIcon}>❤️</span>
              <h3>Your wishlist is empty</h3>
              <p>Explore Kikuubo Gold's collections and save items you love.</p>
              <Link href="/browse" className="btn btn-gold" style={{ marginTop: 20 }}>
                Browse Marketplace
              </Link>
            </div>
          ) : (
            <div className="grid-products">
              {wishlist.map(product => (
                <div key={product.product_id} className="glass-card" style={styles.productCard}>
                  <div style={styles.productImgContainer}>
                    <img 
                      src={product.images[0]} 
                      alt={product.title} 
                      style={styles.productImage}
                    />
                    <span className="badge badge-gold" style={styles.conditionBadge}>
                      {product.condition_grade.replace('_', ' ').toUpperCase()}
                    </span>
                    <button 
                      onClick={() => toggleWishlist(product)}
                      style={styles.wishlistBtn}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--error)' }}>
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
                  </div>

                  <div style={styles.productDetails}>
                    <span style={styles.productCategory}>{product.category.toUpperCase()} • SIZE {product.size}</span>
                    <h3 style={styles.productTitle}>{product.title}</h3>
                    <div style={styles.productPriceRow}>
                      <span style={styles.productPrice}>{product.price_ugx.toLocaleString()} UGX</span>
                      <Link href={`/product/${product.product_id}`} className="btn btn-gold" style={styles.viewBtn}>
                        Details
                      </Link>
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
    color: 'var(--text-secondary)',
    maxWidth: 600,
    margin: '0 auto'
  },
  empty: {
    padding: '80px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: 20,
    display: 'block'
  },
  productCard: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--card-bg)'
  },
  productImgContainer: {
    height: 280,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'var(--placeholder-bg)'
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  conditionBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10
  },
  wishlistBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: '50%',
    backgroundColor: 'var(--white-90)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition-fast)',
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
    marginBottom: 16,
    lineHeight: 1.4,
    height: '2.8em',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  },
  productPriceRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 'auto 0 0 0'
  },
  productPrice: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  viewBtn: {
    padding: '6px 12px',
    fontSize: '0.8rem'
  }
};
