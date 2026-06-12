// src/app/vendor/[id]/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useProductOrder } from '../../../context/ProductOrderContext';
import { useAuth } from '../../../context/AuthContext';
import { useWishlist } from '../../../context/WishlistContext';
import { useChat } from '../../../context/ChatContext';

export default function VendorShop() {
  const { id } = useParams();
  const router = useRouter();
  const { products, vendors, getReviewsForVendor, getAverageRatingForVendor } = useProductOrder();
  const { currentUser, isBuyer } = useAuth();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { createConversation } = useChat();

  const [vendor, setVendor] = useState(null);
  const [activeTab, setActiveTab] = useState('items'); // 'items' or 'reviews'

  useEffect(() => {
    if (id) {
      const foundVendor = vendors.find(v => v.vendor_id === id);
      if (foundVendor) {
        setVendor(foundVendor);
      }
    }
  }, [id, vendors]);

  if (!vendor) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Shop Not Found</h2>
          <p>This vendor does not exist or has closed their shop.</p>
          <Link href="/browse" className="btn btn-gold" style={{ marginTop: 20 }}>
            Explore Marketplace
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const vendorProducts = products.filter(p => p.vendor_id === vendor.vendor_id && p.status === 'active');
  const vendorReviews = getReviewsForVendor(vendor.vendor_id);
  const averageRating = getAverageRatingForVendor(vendor.vendor_id);

  const handleChatWithVendor = () => {
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }
    const convId = createConversation(currentUser.user_id, vendor.vendor_id);
    router.push(`/messages/${convId}`);
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        {/* Vendor Bio Banner */}
        <section style={styles.banner} className="glass-card animate-fade">
          <div style={styles.bannerLeft}>
            <img src={vendor.profile_image_url} alt={vendor.shop_name} style={styles.avatar} />
            <div style={styles.info}>
              <h1 style={styles.shopName}>{vendor.shop_name}</h1>
              <p style={styles.location}>📍 {vendor.location} • Joined April 2026</p>
              <div style={styles.ratingRow}>
                <span style={styles.stars}>⭐ {averageRating}</span>
                <span style={styles.reviewCount}>({vendorReviews.length} Ratings)</span>
                <span style={styles.divider}>•</span>
                <span style={styles.salesCount}>💼 {vendor.total_sales + (vendorProducts.length ? 3 : 0)} Sales</span>
              </div>
              <p style={styles.bio}>{vendor.bio}</p>
            </div>
          </div>
          
          <div style={styles.bannerRight}>
            {isBuyer && (
              <button onClick={handleChatWithVendor} className="btn btn-gold" style={styles.chatBtn}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                Message Shop
              </button>
            )}
          </div>
        </section>

        {/* Navigation Tabs */}
        <div style={styles.tabsContainer}>
          <button 
            onClick={() => setActiveTab('items')}
            style={{
              ...styles.tab,
              color: activeTab === 'items' ? 'var(--gold-dark)' : 'var(--text-secondary)',
              borderBottomColor: activeTab === 'items' ? 'var(--gold)' : 'transparent',
              fontWeight: activeTab === 'items' ? '700' : '600'
            }}
          >
            Items For Sale ({vendorProducts.length})
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            style={{
              ...styles.tab,
              color: activeTab === 'reviews' ? 'var(--gold-dark)' : 'var(--text-secondary)',
              borderBottomColor: activeTab === 'reviews' ? 'var(--gold)' : 'transparent',
              fontWeight: activeTab === 'reviews' ? '700' : '600'
            }}
          >
            Customer Reviews ({vendorReviews.length})
          </button>
        </div>

        {/* Tab Contents */}
        <main style={styles.main} className="animate-slide">
          {activeTab === 'items' && (
            vendorProducts.length === 0 ? (
              <div style={styles.empty} className="glass-card">
                <span style={{ fontSize: '3rem' }}>👗</span>
                <h3>No active items listed</h3>
                <p>This shop is temporarily out of stock. Check back later!</p>
              </div>
            ) : (
              <div className="grid-products">
                {vendorProducts.map(product => {
                  const wishlisted = isInWishlist(product.product_id);
                  return (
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
                          onClick={(e) => {
                            e.preventDefault();
                            toggleWishlist(product);
                          }}
                          style={{
                            ...styles.wishlistBtn,
                            color: wishlisted ? 'var(--error)' : 'var(--text-muted)'
                          }}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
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
                  );
                })}
              </div>
            )
          )}

          {activeTab === 'reviews' && (
            vendorReviews.length === 0 ? (
              <div style={styles.empty} className="glass-card">
                <span style={{ fontSize: '3rem' }}>⭐</span>
                <h3>No reviews yet</h3>
                <p>This shop hasn't received reviews. Buy items and leave the first feedback!</p>
              </div>
            ) : (
              <div style={styles.reviewsList}>
                {vendorReviews.map(review => (
                  <div key={review.review_id} style={styles.reviewCard} className="glass-card">
                    <div style={styles.reviewHeader}>
                      <span style={styles.reviewerName}>Anonymous Kampala Buyer</span>
                      <span style={styles.reviewStars}>{"⭐".repeat(review.rating)}</span>
                    </div>
                    <p style={styles.reviewComment}>"{review.comment}"</p>
                    <span style={styles.reviewDate}>Reviewed on {new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )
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
  banner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 32,
    backgroundColor: 'var(--card-bg)',
    marginBottom: 40,
    flexWrap: 'wrap',
    gap: 24
  },
  bannerLeft: {
    display: 'flex',
    gap: 24,
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    flex: '1 1 500px'
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2.5px solid var(--gold)',
    boxShadow: 'var(--shadow-md)'
  },
  info: {
    flexGrow: 1
  },
  shopName: {
    fontSize: '2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 4
  },
  location: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginBottom: 8
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: '0.85rem',
    fontWeight: '700',
    marginBottom: 16
  },
  stars: {
    color: 'var(--text-primary)'
  },
  reviewCount: {
    color: 'var(--text-muted)'
  },
  salesCount: {
    color: 'var(--text-secondary)'
  },
  divider: {
    color: 'var(--border)'
  },
  bio: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    maxWidth: 600
  },
  bannerRight: {
    display: 'flex',
    alignItems: 'center'
  },
  chatBtn: {
    height: 48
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
    width: '100%'
  },
  empty: {
    padding: '60px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  reviewsList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
    gap: 24
  },
  reviewCard: {
    padding: 24,
    backgroundColor: 'var(--card-bg)'
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  reviewerName: {
    fontWeight: '700',
    fontSize: '0.95rem'
  },
  reviewStars: {
    fontSize: '0.85rem'
  },
  reviewComment: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    marginBottom: 16,
    fontStyle: 'italic'
  },
  reviewDate: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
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
    marginTop: 'auto'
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
