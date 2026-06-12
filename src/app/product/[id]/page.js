// src/app/product/[id]/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useProductOrder } from '../../../context/ProductOrderContext';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import { useChat } from '../../../context/ChatContext';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { products, getReviewsForVendor } = useProductOrder();
  const { currentUser, isBuyer, vendors } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { createConversation } = useChat();

  const [product, setProduct] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (id && products && vendors) {
      const foundProduct = products.find(p => p.product_id === id);
      if (foundProduct) {
        setProduct(foundProduct);
        setActiveImage(foundProduct.images?.[0] || '');
        
        const foundVendor = vendors.find(v => v.vendor_id === foundProduct.vendor_id);
        if (foundVendor) {
          setVendor(foundVendor);
        }
      }
    }
  }, [id, products, vendors]);

  if (!product) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Listing Not Found</h2>
          <p>This item may have been sold or removed by the vendor.</p>
          <Link href="/browse" className="btn btn-gold" style={{ marginTop: 20 }}>
            Back to Browse
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
    setToastMessage('Item added to cart!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleChatWithVendor = () => {
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }
    
    // Create or retrieve conversation
    const convId = createConversation(currentUser.user_id, product.vendor_id, product.product_id);
    router.push(`/messages/${convId}`);
  };

  const wishlisted = isInWishlist(product.product_id);
  const vendorReviews = vendor ? getReviewsForVendor(vendor.vendor_id) : [];

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        {/* Back Link */}
        <Link href="/browse" style={styles.backLink}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to all listings
        </Link>

        <div style={styles.grid} className="product-grid">
          {/* Left: Image Gallery */}
          <div style={styles.galleryContainer} className="animate-fade">
            <div style={styles.mainImgWrapper} className="glass-card product-main-img">
              <img src={activeImage} alt={product.title} style={styles.mainImage} />
            </div>
            {product.images.length > 1 && (
              <div style={styles.thumbnails}>
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    style={{
                      ...styles.thumbnailBtn,
                      borderColor: activeImage === img ? 'var(--gold)' : 'var(--border)'
                    }}
                    className="glass-card"
                  >
                    <img src={img} alt="" style={styles.thumbnailImg} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details Panel */}
          <div style={styles.detailsPanel} className="animate-slide">
            <div style={styles.metaRow}>
              <span className="badge badge-gold">
                {product.condition_grade.replace('_', ' ').toUpperCase()}
              </span>
              <span style={styles.categoryTag}>{product.category.toUpperCase()}</span>
            </div>

            <h1 style={styles.title}>{product.title}</h1>
            <span style={styles.price}>{product.price_ugx.toLocaleString()} UGX</span>

            <div style={styles.divider}></div>

            {/* Description */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Description</h3>
              <p style={styles.descriptionText}>{product.description}</p>
            </div>

            {/* Specs Grid */}
            <div style={styles.specsGrid}>
              <div style={styles.specItem} className="glass-card">
                <span style={styles.specLabel}>Size</span>
                <span style={styles.specValue}>{product.size}</span>
              </div>
              <div style={styles.specItem} className="glass-card">
                <span style={styles.specLabel}>Fit / Gender</span>
                <span style={styles.specValue}>{product.gender.toUpperCase()}</span>
              </div>
              <div style={styles.specItem} className="glass-card">
                <span style={styles.specLabel}>Stock Left</span>
                <span style={styles.specValue}>{product.stock_count}</span>
              </div>
            </div>

            <div style={styles.divider}></div>

            {/* Buy / Action Section */}
            {isBuyer && product.status === 'active' && (
              <div style={styles.actions}>
                <span style={styles.qtyDisplay}>1 pc</span>

                <button onClick={handleAddToCart} className="btn btn-gold" style={styles.cartBtn}>
                  Add to Cart
                </button>

                <button 
                  onClick={() => toggleWishlist(product)}
                  style={{
                    ...styles.wishlistBtn,
                    color: wishlisted ? 'var(--error)' : 'var(--text-secondary)'
                  }}
                  className="btn btn-secondary"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
              </div>
            )}

            {product.status === 'sold' && (
              <div style={styles.soldBanner} className="glass-card">
                <span>SOLD OUT</span>
                <p>This item has already been purchased. Explore browse to find similar items!</p>
              </div>
            )}

            {/* Vendor Profile Card */}
            {vendor && (
              <div style={styles.vendorCard} className="glass-card">
                <div style={styles.vendorHeader}>
                  <img src={vendor.profile_image_url} alt={vendor.shop_name} style={styles.vendorAvatar} />
                  <div style={styles.vendorInfo}>
                    <Link href={`/vendor/${vendor.vendor_id}`} style={styles.vendorName}>
                      {vendor.shop_name}
                    </Link>
                    <span style={styles.vendorRating}>
                      ⭐ {vendor.average_rating} ({vendorReviews.length} reviews) • 📍 {vendor.location}
                    </span>
                  </div>
                </div>
                <p style={styles.vendorBio}>{vendor.bio}</p>
                <button onClick={handleChatWithVendor} className="btn btn-secondary" style={styles.chatBtn}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  Chat with Vendor
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast Alert */}
      {showToast && (
        <div style={styles.toast} className="animate-slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 8, color: 'var(--success)' }}>
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          {toastMessage}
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
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '0.9rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    marginBottom: 24,
    cursor: 'pointer'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: 48,
    alignItems: 'flex-start'
  },
  galleryContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  mainImgWrapper: {
    height: 520,
    overflow: 'hidden',
    backgroundColor: 'var(--placeholder-bg)',
    borderRadius: 'var(--radius-lg)'
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  thumbnails: {
    display: 'flex',
    gap: 12,
    overflowX: 'auto',
    paddingBottom: 8
  },
  thumbnailBtn: {
    width: 80,
    height: 80,
    overflow: 'hidden',
    padding: 0,
    borderWidth: 2,
    borderStyle: 'solid',
    cursor: 'pointer',
    borderRadius: 'var(--radius-sm)',
    flexShrink: 0
  },
  thumbnailImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  detailsPanel: {
    display: 'flex',
    flexDirection: 'column'
  },
  metaRow: {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    marginBottom: 16
  },
  categoryTag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em'
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 8,
    lineHeight: 1.2
  },
  price: {
    fontSize: '1.75rem',
    fontWeight: '800',
    color: 'var(--gold-dark)',
    marginBottom: 24,
    display: 'block'
  },
  divider: {
    height: 1,
    backgroundColor: 'var(--border)',
    margin: '24px 0'
  },
  section: {
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 8
  },
  descriptionText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6
  },
  specsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 16,
    marginTop: 20
  },
  specItem: {
    padding: '16px 12px',
    textAlign: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  specLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    display: 'block',
    marginBottom: 4
  },
  specValue: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  actions: {
    display: 'flex',
    gap: 12,
    alignItems: 'center'
  },
  qtyDisplay: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    padding: '12px 16px',
    background: 'var(--background)',
    borderRadius: 'var(--radius-md)',
    border: '1.5px solid var(--border)'
  },
  cartBtn: {
    height: 48,
    flexGrow: 1
  },
  wishlistBtn: {
    height: 48,
    width: 48,
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  soldBanner: {
    padding: 24,
    backgroundColor: 'var(--error-bg)',
    borderColor: 'var(--error)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--error)',
    textAlign: 'center'
  },
  vendorCard: {
    marginTop: 40,
    padding: 24,
    backgroundColor: 'var(--card-bg)'
  },
  vendorHeader: {
    display: 'flex',
    gap: 16,
    alignItems: 'center',
    marginBottom: 16
  },
  vendorAvatar: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid var(--gold)'
  },
  vendorInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  vendorName: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  vendorRating: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)'
  },
  vendorBio: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    marginBottom: 20
  },
  chatBtn: {
    width: '100%',
    height: 44
  },
  toast: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--gold)',
    boxShadow: 'var(--shadow-md)',
    padding: '16px 24px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    zIndex: 9999
  }
};
