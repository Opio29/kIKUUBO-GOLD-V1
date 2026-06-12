// src/components/ProductCard.js
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

/**
 * Reusable ProductCard component.
 * Props:
 *  - product: product object
 *  - showCartBtn: boolean (default true for buyers)
 */
export default function ProductCard({ product, showCartBtn = true }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isBuyer } = useAuth();
  const [imgError, setImgError] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const wishlisted = isInWishlist(product.product_id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const conditionLabel = {
    new: 'New',
    like_new: 'Like New',
    good: 'Good',
    fair: 'Fair',
  }[product.condition_grade] || product.condition_grade;

  return (
    <div className="glass-card" style={styles.card}>
      {/* Image Container */}
      <div style={styles.imgContainer}>
        {imgError ? (
          <div className="img-placeholder">👕</div>
        ) : (
          <img
            src={product.images[0]}
            alt={product.title}
            style={styles.img}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        {/* Condition Badge */}
        <span className="badge badge-gold" style={styles.conditionBadge}>
          {conditionLabel}
        </span>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          style={{
            ...styles.wishlistBtn,
            color: wishlisted ? 'var(--error)' : 'var(--text-muted)'
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={wishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        {/* Quick Add to Cart */}
        {showCartBtn && isBuyer && product.status === 'active' && (
          <button
            onClick={handleAddToCart}
            style={{
              ...styles.quickAddBtn,
              backgroundColor: addedToast ? 'var(--success)' : 'var(--gold)',
            }}
            title="Add to cart"
            aria-label="Add to cart"
          >
            {addedToast ? '✓' : '+'}
          </button>
        )}
      </div>

      {/* Details */}
      <div style={styles.details}>
        <span style={styles.meta}>
          {product.category.toUpperCase()} • SIZE {product.size}
        </span>
        <h3 style={styles.title}>{product.title}</h3>
        <div style={styles.priceRow}>
          <span style={styles.price}>{product.price_ugx.toLocaleString()} UGX</span>
          <Link
            href={`/product/${product.product_id}`}
            className="btn btn-gold"
            style={styles.viewBtn}
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--card-bg)',
  },
  imgContainer: {
    height: 280,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'var(--placeholder-bg)',
    flexShrink: 0,
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  conditionBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: '50%',
    backgroundColor: 'var(--white-90)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition-fast)',
    zIndex: 10,
  },
  quickAddBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: '50%',
    border: 'none',
    color: 'var(--foreground)',
    fontWeight: '800',
    fontSize: '1.2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.2s ease',
    zIndex: 10,
  },
  details: {
    padding: '16px 20px 20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  meta: {
    fontSize: '0.7rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    marginBottom: 6,
    display: 'block',
  },
  title: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 12,
    lineHeight: 1.4,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    flexGrow: 1,
  },
  priceRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  price: {
    fontSize: '1.05rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  viewBtn: {
    padding: '6px 14px',
    fontSize: '0.8rem',
  },
};
