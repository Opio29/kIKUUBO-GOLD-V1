// src/app/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useProductOrder } from '../context/ProductOrderContext';

export default function Home() {
  const { products } = useProductOrder();

  // Get active products (max 8 for featured section)
  const featuredProducts = products
    .filter(p => p.status === 'active')
    .slice(0, 8);

  const categories = [
    { name: 'Jeans', slug: 'jeans', icon: '👖', count: '12 Items' },
    { name: 'Shirts', slug: 'shirts', icon: '👔', count: '8 Items' },
    { name: 'Dresses', slug: 'dresses', icon: '👗', count: '15 Items' },
    { name: 'Sneakers', slug: 'sneakers', icon: '👟', count: '10 Items' },
    { name: 'Hoodies', slug: 'hoodies', icon: '🧥', count: '6 Items' },
    { name: 'Jackets', slug: 'jackets', icon: '🧥', count: '9 Items' },
  ];

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent} className="animate-slide">
            <span style={styles.heroTag}>✨ UGANDA'S HIDDEN TREASURE</span>
            <h1 style={styles.heroTitle}>
              Bespoke Thrifting <br />
              Direct From <span style={styles.goldText}>Kikuubo Market</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Connect with top vendors in Kampala. Discover premium Grade-A second-hand clothing, shoes, and vintage treasures, all from the comfort of your home.
            </p>
            <div style={styles.heroBtns}>
              <Link href="/browse" className="btn btn-gold">
                Start Exploring
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <Link href="/auth/register?role=vendor" className="btn btn-secondary">
                Sell on Kikuubo Gold
              </Link>
            </div>
          </div>
          <div style={styles.heroImageContainer} className="animate-fade">
            <div style={styles.heroCardBack}></div>
            <div style={styles.heroCard}>
              <img 
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop" 
                alt="Bespoke Thrifting clothes"
                style={styles.heroImage}
              />
              <div style={styles.heroCardFloatingBadge}>
                <span style={styles.badgeLabel}>Kampala's Best Deals</span>
                <span style={styles.badgeValue}>100% Thrift Gold</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <div>
              <span style={styles.sectionTag}>EXPLORE SELECTIONS</span>
              <h2 style={styles.sectionTitle}>Shop by Category</h2>
            </div>
            <Link href="/browse" style={styles.viewAllLink}>
              View all collections 
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: 4 }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          
          <div style={styles.categoryGrid}>
            {categories.map((cat, idx) => (
              <Link href={`/browse?category=${cat.slug}`} key={idx} style={styles.categoryCard} className="glass-card">
                <span style={styles.catIcon}>{cat.icon}</span>
                <h3 style={styles.catName}>{cat.name}</h3>
                <span style={styles.catCount}>{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section style={{ ...styles.section, backgroundColor: 'var(--placeholder-bg-light)' }}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <div>
              <span style={styles.sectionTag}>HANDPICKED GOLD</span>
              <h2 style={styles.sectionTitle}>Featured Thrift Finds</h2>
            </div>
            <Link href="/browse" style={styles.viewAllLink}>
              Explore all items
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: 4 }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '40px 0' }}>No active listings available right now. Check back soon!</p>
          ) : (
            <div className="grid-products">
              {featuredProducts.map(product => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trust & Features Section */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.featuresHeader}>
            <span style={styles.sectionTag}>WHY KIKUUBO GOLD</span>
            <h2 style={styles.sectionTitle}>Kampala's Digital Thrift Corner</h2>
          </div>
          <div style={styles.featuresGrid}>
            <div style={styles.featureItem} className="glass-card">
              <div style={styles.featureIcon}>🛵</div>
              <h3 style={styles.featureTitle}>SafeBoda Delivery</h3>
              <p style={styles.featureText}>Coordinate directly with vendors for fast, manual motorcycle delivery via SafeBoda anywhere in Kampala.</p>
            </div>
            <div style={styles.featureItem} className="glass-card">
              <div style={styles.featureIcon}>💵</div>
              <h3 style={styles.featureTitle}>Direct Payment</h3>
              <p style={styles.featureText}>Pay safely using MTN Mobile Money, Airtel Money, or Cash on Delivery. Simply run the USSD code shown on checkout.</p>
            </div>
            <div style={styles.featureItem} className="glass-card">
              <div style={styles.featureIcon}>💬</div>
              <h3 style={styles.featureTitle}>Real-time In-App Chat</h3>
              <p style={styles.featureText}>Ask questions, negotiate prices, and align on sizing directly with Kikuubo vendors via in-app message threads.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

const styles = {
  hero: {
    padding: '80px 0',
    backgroundColor: 'var(--card-bg)',
    borderBottom: '1px solid var(--border)',
    overflow: 'hidden'
  },
  heroContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 48,
    flexWrap: 'wrap'
  },
  heroContent: {
    flex: '1 1 500px',
    maxWidth: 600
  },
  heroTag: {
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: 'var(--gold-dark)',
    display: 'block',
    marginBottom: 16
  },
  heroTitle: {
    fontSize: '3.25rem',
    fontWeight: '900',
    lineHeight: 1.15,
    marginBottom: 24,
    color: 'var(--text-primary)'
  },
  goldText: {
    color: 'var(--gold)',
    background: 'var(--gold-gradient)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    marginBottom: 36,
    lineHeight: 1.6
  },
  heroBtns: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  },
  heroImageContainer: {
    flex: '1 1 400px',
    display: 'flex',
    justifyContent: 'center',
    position: 'relative'
  },
  heroCardBack: {
    position: 'absolute',
    width: '320px',
    height: '400px',
    border: '2px solid var(--gold)',
    borderRadius: 'var(--radius-lg)',
    top: 20,
    right: 20,
    zIndex: 1
  },
  heroCard: {
    position: 'relative',
    width: '320px',
    height: '400px',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 2,
    border: '1px solid var(--card-border)'
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  heroCardFloatingBadge: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: 'var(--overlay-dark-heavy)',
    border: '1px solid var(--gold)',
    backdropFilter: 'blur(8px)',
    padding: '12px 20px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    flexDirection: 'column',
    color: 'var(--foreground)'
  },
  badgeLabel: {
    fontSize: '0.75rem',
    color: 'var(--gold)',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  badgeValue: {
    fontSize: '1.1rem',
    fontWeight: '800'
  },
  section: {
    padding: '80px 0'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 48,
    flexWrap: 'wrap',
    gap: 16
  },
  sectionTag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 8
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 0
  },
  viewAllLink: {
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--gold-dark)',
    transition: 'var(--transition-fast)'
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: 24
  },
  categoryCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '32px 16px',
    textAlign: 'center',
    cursor: 'pointer'
  },
  catIcon: {
    fontSize: '2.5rem',
    marginBottom: 16,
    display: 'block'
  },
  catName: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 4
  },
  catCount: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)'
  },
  productCard: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--card-bg)'
  },
  productImgContainer: {
    height: 320,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'var(--placeholder-bg)'
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'var(--transition)'
  },
  conditionBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10
  },
  wishlistBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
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
    padding: 24,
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
    fontSize: '1.15rem',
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
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  viewBtn: {
    padding: '8px 16px',
    fontSize: '0.85rem'
  },
  featuresHeader: {
    textAlign: 'center',
    marginBottom: 60
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 32
  },
  featureItem: {
    padding: 40,
    textAlign: 'center'
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: 24
  },
  featureTitle: {
    fontSize: '1.35rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 16
  },
  featureText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6
  }
};
