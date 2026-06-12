// src/app/vendor/profile/page.js
'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useAuth } from '../../../context/AuthContext';

export default function EditVendorProfile() {
  const { currentUser, isVendor, vendors } = useAuth();
  
  const [shopName, setShopName] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [profileImgUrl, setProfileImgUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (currentUser && isVendor) {
      const profile = vendors.find(v => v.vendor_id === currentUser.user_id);
      if (profile) {
        setShopName(profile.shop_name);
        setBio(profile.bio || '');
        setLocation(profile.location);
        setProfileImgUrl(profile.profile_image_url || '');
      }
    }
  }, [currentUser, isVendor, vendors]);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!shopName || !location) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSaving(true);

    // Simulate saving in memory
    setTimeout(() => {
      setIsSaving(false);
      alert('Shop profile settings updated successfully!');
    }, 1000);
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>MERCHANT SETTINGS</span>
          <h1 style={styles.title}>Edit Shop Profile</h1>
          <p style={styles.subtitle}>Customize how your storefront appears to Kampala buyers.</p>
        </div>

        <main className="animate-slide" style={styles.main}>
          <form onSubmit={handleSubmit} className="glass-card" style={styles.form}>
            
            {/* Shop Name */}
            <div className="form-group">
              <label className="form-label">Shop Name *</label>
              <input 
                type="text" 
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="form-input"
                required
              />
            </div>

            {/* Shop Avatar / Profile Image URL */}
            <div className="form-group">
              <label className="form-label">Profile Avatar Image URL</label>
              <input 
                type="url" 
                placeholder="https://images.unsplash.com/photo-..."
                value={profileImgUrl}
                onChange={(e) => setProfileImgUrl(e.target.value)}
                className="form-input"
              />
              {profileImgUrl && (
                <div style={styles.avatarPreview}>
                  <span style={styles.previewLabel}>Preview:</span>
                  <img src={profileImgUrl} alt="" style={styles.previewImg} />
                </div>
              )}
            </div>

            {/* Bio */}
            <div className="form-group">
              <label className="form-label">Shop Bio / Description</label>
              <textarea 
                placeholder="Tell buyers about your selections, brands, condition grading policies..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="form-input"
                style={styles.textarea}
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label">Market Location (Kikuubo Stall / Area) *</label>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-gold" 
              style={styles.submitBtn}
              disabled={isSaving}
            >
              {isSaving ? 'Saving Changes...' : 'Save Profile settings'}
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
  main: {
    maxWidth: 600,
    margin: '0 auto'
  },
  form: {
    padding: 32,
    backgroundColor: 'var(--card-bg)'
  },
  textarea: {
    height: 120,
    resize: 'none'
  },
  avatarPreview: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    padding: 12,
    backgroundColor: 'var(--background)',
    borderRadius: 'var(--radius-sm)'
  },
  previewLabel: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-muted)'
  },
  previewImg: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid var(--gold)'
  },
  submitBtn: {
    width: '100%',
    height: 48,
    marginTop: 20
  }
};
