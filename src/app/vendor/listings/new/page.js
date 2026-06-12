// src/app/vendor/listings/new/page.js
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../../../components/Header';
import Footer from '../../../../components/Footer';
import { useAuth } from '../../../../context/AuthContext';
import { useProductOrder } from '../../../../context/ProductOrderContext';

export default function NewListing() {
  const router = useRouter();
  const { currentUser, isVendor } = useAuth();
  const { addProduct } = useProductOrder();

  // Form Fields State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('tops');
  const [condition, setCondition] = useState('like_new');
  const [price, setPrice] = useState('');
  const [size, setSize] = useState('M');
  const [gender, setGender] = useState('unisex');
  const [stock, setStock] = useState(1);

  // Up to 7 image URLs
  const [imageUrls, setImageUrls] = useState(['']);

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

  const handleAddImageUrlInput = () => {
    if (imageUrls.length < 7) {
      setImageUrls([...imageUrls, '']);
    }
  };

  const handleImageUrlChange = (index, value) => {
    const updated = [...imageUrls];
    updated[index] = value;
    setImageUrls(updated);
  };

  const handleRemoveImageUrlInput = (index) => {
    setImageUrls(imageUrls.filter((_, idx) => idx !== index));
  };

  const handleUseRandomImage = (index) => {
    const fashionImages = [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop", // jeans
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop", // shirt
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop", // dress
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop", // sneakers
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop", // hoodie
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop", // jacket
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop"  // skirt
    ];
    const randomUrl = fashionImages[Math.floor(Math.random() * fashionImages.length)];
    handleImageUrlChange(index, randomUrl);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !size) {
      alert('Please fill out all required fields.');
      return;
    }

    // Filter out empty image inputs
    const validImages = imageUrls.filter(url => url.trim() !== '');
    
    const productData = {
      title,
      description,
      category,
      condition_grade: condition,
      price_ugx: price,
      size,
      gender,
      stock_count: stock,
      images: validImages
    };

    addProduct(productData, currentUser.user_id);
    alert('Product listed successfully!');
    router.push('/vendor/listings');
  };

  const categories = [
    'tops', 'bottoms', 'dresses', 'skirts', 'suits', 'jackets', 'coats', 'sweaters', 
    'hoodies', 'shirts', 't-shirts', 'blouses', 'shorts', 'jeans', 'trousers', 
    'leggings', 'activewear', 'shoes', 'sneakers', 'boots', 'sandals', 'bags', 'belts', 
    'hats', 'accessories', 'kids', 'other'
  ];

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        {/* Back Link */}
        <Link href="/vendor/listings" style={styles.backLink}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to listings
        </Link>

        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>NEW LISTING Form</span>
          <h1 style={styles.title}>List Clothes Item</h1>
          <p style={styles.subtitle}>Enter clothing specifications and image URLs to post on Kikuubo Gold.</p>
        </div>

        <main className="animate-slide" style={styles.main}>
          <form onSubmit={handleSubmit} style={styles.form} className="glass-card">
            
            {/* Title */}
            <div className="form-group">
              <label className="form-label">Product Title *</label>
              <input 
                type="text" 
                placeholder="e.g. Slim Fit Levi's Denim Jeans"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                required
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description / Condition details</label>
              <textarea 
                placeholder="Describe material, brand, fittings, tags, etc..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input"
                style={styles.textarea}
              />
            </div>

            {/* Grid for category, size, price, etc. */}
            <div style={styles.grid}>
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  style={styles.select}
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Condition Grade *</label>
                <select 
                  value={condition} 
                  onChange={(e) => setCondition(e.target.value)}
                  style={styles.select}
                >
                  <option value="new">New (Grade A+)</option>
                  <option value="like_new">Like New (Grade A)</option>
                  <option value="good">Good (Grade B)</option>
                  <option value="fair">Fair (Grade C)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Size (XS/S/M/L/Shoe size) *</label>
                <input 
                  type="text" 
                  placeholder="e.g. M, L, or 42 for shoes"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gender / Fit *</label>
                <select 
                  value={gender} 
                  onChange={(e) => setGender(e.target.value)}
                  style={styles.select}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="unisex">Unisex</option>
                  <option value="kids">Kids</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Price in UGX *</label>
                <input 
                  type="number" 
                  placeholder="e.g. 35000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stock Count *</label>
                <input 
                  type="number" 
                  placeholder="1"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div style={styles.divider}></div>

            {/* Image Inputs Section */}
            <div style={styles.imageSection}>
              <div style={styles.imageHeader}>
                <label className="form-label">Product Image URLs (Max 7) *</label>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{imageUrls.length}/7 inputs</span>
              </div>

              <div style={styles.imageList}>
                {imageUrls.map((url, index) => (
                  <div key={index} style={styles.imageRow}>
                    <input 
                      type="url" 
                      placeholder="https://images.unsplash.com/..."
                      value={url}
                      onChange={(e) => handleImageUrlChange(index, e.target.value)}
                      className="form-input"
                      style={styles.urlInput}
                    />
                    
                    <button 
                      type="button" 
                      onClick={() => handleUseRandomImage(index)}
                      className="btn btn-secondary"
                      style={styles.randomBtn}
                      title="Use pre-made fashion photo"
                    >
                      🎨 Demo Photo
                    </button>

                    {imageUrls.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => handleRemoveImageUrlInput(index)}
                        style={styles.removeBtn}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {imageUrls.length < 7 && (
                <button 
                  type="button" 
                  onClick={handleAddImageUrlInput}
                  className="btn btn-secondary"
                  style={styles.addImgBtn}
                >
                  ➕ Add Image Field
                </button>
              )}
            </div>

            <button type="submit" className="btn btn-gold" style={styles.submitBtn}>
              Publish Listing
            </button>
          </form>
        </main>
      </div>

      <Footer />
    </>
  );
}

const styles = {
  container: {
    paddingTop: 32,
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
  main: {
    maxWidth: 760,
    margin: '0 auto'
  },
  form: {
    padding: 32,
    backgroundColor: 'var(--card-bg)'
  },
  textarea: {
    height: 100,
    resize: 'none'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 16,
    marginTop: 20
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    cursor: 'pointer'
  },
  divider: {
    height: 1,
    backgroundColor: 'var(--border)',
    margin: '28px 0'
  },
  imageSection: {
    marginBottom: 28
  },
  imageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  imageList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  imageRow: {
    display: 'flex',
    gap: 8,
    alignItems: 'center'
  },
  urlInput: {
    flexGrow: 1
  },
  randomBtn: {
    padding: '0 16px',
    height: 44,
    fontSize: '0.8rem'
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--error)',
    fontWeight: '800',
    fontSize: '1.1rem',
    cursor: 'pointer',
    padding: '0 8px'
  },
  addImgBtn: {
    marginTop: 12,
    padding: '8px 16px',
    fontSize: '0.85rem'
  },
  submitBtn: {
    width: '100%',
    height: 48
  }
};
