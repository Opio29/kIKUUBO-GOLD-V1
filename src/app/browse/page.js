// src/app/browse/page.js
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { useProductOrder } from '../../context/ProductOrderContext';

function BrowseContent() {
  const searchParams = useSearchParams();
  const { products } = useProductOrder();

  // Filters State
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [maxPrice, setMaxPrice] = useState(100000);

  // Sync state with URL params
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlCategory = searchParams.get('category') || '';
    
    if (urlSearch) setSearch(urlSearch);
    if (urlCategory) setSelectedCategory(urlCategory);
  }, [searchParams]);

  // Handle URL change
  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedSize('');
    setSelectedGender('');
    setSelectedCondition('');
    setMaxPrice(100000);
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    if (p.status !== 'active') return false;
    
    // Search query matches title, description, or tags
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && 
        !p.description.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    // Category
    if (selectedCategory && p.category !== selectedCategory) {
      return false;
    }

    // Size
    if (selectedSize && !p.size.toLowerCase().includes(selectedSize.toLowerCase())) {
      return false;
    }

    // Gender
    if (selectedGender && p.gender !== selectedGender) {
      return false;
    }

    // Condition
    if (selectedCondition && p.condition_grade !== selectedCondition) {
      return false;
    }

    // Price
    if (p.price_ugx > maxPrice) {
      return false;
    }

    return true;
  });

  const categories = [
    'tops', 'bottoms', 'dresses', 'skirts', 'suits', 'jackets', 'coats', 'sweaters', 
    'hoodies', 'shirts', 't-shirts', 'blouses', 'shorts', 'jeans', 'trousers', 
    'leggings', 'activewear', 'shoes', 'sneakers', 'boots', 'sandals', 'bags', 'belts', 
    'hats', 'accessories', 'kids', 'other'
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', '38', '39', '40', '41', '42', '43', '44'];

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.layout} className="browse-layout">
          {/* Sidebar Filters */}
          <aside style={styles.sidebar} className="glass-card animate-fade browse-sidebar">
            <div style={styles.sidebarHeader}>
              <h3 style={styles.sidebarTitle}>Filters</h3>
              <button onClick={clearFilters} style={styles.clearBtn}>Clear All</button>
            </div>

            {/* Keyword Search */}
            <div style={styles.filterGroup}>
              <label style={styles.label}>Search Keywords</label>
              <input 
                type="text" 
                placeholder="Keywords..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-input"
                style={styles.searchInput}
              />
            </div>

            {/* Category */}
            <div style={styles.filterGroup}>
              <label style={styles.label}>Category</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={styles.select}
              >
                <option value="">All Categories</option>
                {categories.map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div style={styles.filterGroup}>
              <label style={styles.label}>Size</label>
              <select 
                value={selectedSize} 
                onChange={(e) => setSelectedSize(e.target.value)}
                style={styles.select}
              >
                <option value="">All Sizes</option>
                {sizes.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div style={styles.filterGroup}>
              <label style={styles.label}>Gender / Fit</label>
              <select 
                value={selectedGender} 
                onChange={(e) => setSelectedGender(e.target.value)}
                style={styles.select}
              >
                <option value="">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unisex">Unisex</option>
                <option value="kids">Kids</option>
              </select>
            </div>

            {/* Condition */}
            <div style={styles.filterGroup}>
              <label style={styles.label}>Condition Grade</label>
              <select 
                value={selectedCondition} 
                onChange={(e) => setSelectedCondition(e.target.value)}
                style={styles.select}
              >
                <option value="">All Conditions</option>
                <option value="new">New (Grade A+)</option>
                <option value="like_new">Like New (Grade A)</option>
                <option value="good">Good (Grade B)</option>
                <option value="fair">Fair (Grade C)</option>
              </select>
            </div>

            {/* Price Range */}
            <div style={styles.filterGroup}>
              <div style={styles.priceRow}>
                <label style={styles.label}>Max Price</label>
                <span style={styles.priceVal}>{maxPrice.toLocaleString()} UGX</span>
              </div>
              <input 
                type="range" 
                min="5000" 
                max="150000" 
                step="5000"
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={styles.range}
              />
            </div>
          </aside>

          {/* Product Listing Main Grid */}
          <main style={styles.main} className="animate-slide">
            <div style={styles.resultsBar}>
              <span style={styles.resultsCount}>
                Showing <strong>{filteredProducts.length}</strong> items available in Kampala
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div style={styles.noResults} className="glass-card">
                <span style={styles.noResultsIcon}>🔍</span>
                <h3>No items match your criteria</h3>
                <p>Try clearing your filters or searching for different terms.</p>
                <button onClick={clearFilters} className="btn btn-gold" style={{ marginTop: 16 }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid-products">
                {filteredProducts.map(product => (
                  <ProductCard key={product.product_id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
      
      <Footer />
    </>
  );
}

export default function Browse() {
  return (
    <Suspense fallback={<div style={{ padding: 100, textAlign: 'center', fontWeight: '700', color: 'var(--text-secondary)' }}>Loading Kampala Marketplace...</div>}>
      <BrowseContent />
    </Suspense>
  );
}

const styles = {
  container: {
    paddingTop: 40,
    paddingBottom: 80
  },
  layout: {
    display: 'flex',
    gap: 32,
    alignItems: 'flex-start'
  },
  sidebar: {
    width: 300,
    padding: 24,
    position: 'sticky',
    top: 96,
    flexShrink: 0,
    backgroundColor: 'var(--card-bg)'
  },
  sidebarHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottom: '1px solid var(--border)',
    paddingBottom: 12
  },
  sidebarTitle: {
    fontSize: '1.15rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: 0
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--gold-dark)',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer'
  },
  filterGroup: {
    marginBottom: 20
  },
  label: {
    display: 'block',
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    marginBottom: 8
  },
  searchInput: {
    padding: '10px 14px',
    fontSize: '0.875rem'
  },
  select: {
    width: '100%',
    padding: '10px 14px',
    backgroundColor: 'var(--input-bg)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    cursor: 'pointer'
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  priceVal: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  range: {
    width: '100%',
    accentColor: 'var(--gold)'
  },
  main: {
    flexGrow: 1
  },
  resultsBar: {
    marginBottom: 24,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  resultsCount: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)'
  },
  noResults: {
    padding: '60px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  noResultsIcon: {
    fontSize: '3rem',
    marginBottom: 16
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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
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
