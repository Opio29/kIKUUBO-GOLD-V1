// src/app/auth/register/page.js
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../context/AuthContext';

export default function Register() {
  const router = useRouter();
  const { register } = useAuth();

  // Basic info
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('buyer'); // 'buyer' or 'vendor'
  const [location, setLocation] = useState('Kampala, Uganda');

  // Vendor specific info
  const [shopName, setShopName] = useState('');
  const [bio, setBio] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !phone) {
      alert('Please fill out all required fields.');
      return;
    }

    const userData = {
      first_name: firstName,
      last_name: lastName,
      phone_number: phone,
      email,
      role,
      location,
      shop_name: role === 'vendor' ? shopName : null,
      bio: role === 'vendor' ? bio : null
    };

    register(userData);

    // Redirect based on role
    if (role === 'vendor') {
      router.push('/vendor/dashboard');
    } else {
      router.push('/');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card} className="glass-card animate-scale">
        
        {/* Brand Header */}
        <div style={styles.header}>
          <Link href="/" style={styles.logoContainer}>
            <span style={styles.logoText}>KIKUUBO <span style={styles.logoGold}>GOLD</span></span>
          </Link>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Sign up to join Kampala's elite clothing boutique corner.</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          {/* Row: First & Last Name */}
          <div style={styles.row}>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">First Name *</label>
              <input 
                type="text" 
                placeholder="Florence" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Last Name *</label>
              <input 
                type="text" 
                placeholder="Nsubuga" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label className="form-label">Phone Number (Uganda Format) *</label>
            <input 
              type="tel" 
              placeholder="+256 772 123 456" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-input"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address (Optional)</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Role selection */}
          <div className="form-group">
            <label className="form-label">Register me as a:</label>
            <div style={styles.radioGroup}>
              <label style={styles.radioLabel}>
                <input 
                  type="radio" 
                  name="register-role" 
                  value="buyer"
                  checked={role === 'buyer'}
                  onChange={() => setRole('buyer')}
                  style={styles.radio}
                />
                Buyer (Standard User)
              </label>
              <label style={styles.radioLabel}>
                <input 
                  type="radio" 
                  name="register-role" 
                  value="vendor"
                  checked={role === 'vendor'}
                  onChange={() => setRole('vendor')}
                  style={styles.radio}
                />
                Vendor / Shop Seller
              </label>
            </div>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label">Location (District / Area)</label>
            <input 
              type="text" 
              placeholder="e.g. Ntinda, Kampala" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Vendor Specific Inputs */}
          {role === 'vendor' && (
            <div style={styles.vendorFields} className="glass-card animate-slide">
              <h4 style={styles.vendorHeaderTitle}>🏪 Shop Details</h4>
              
              <div className="form-group" style={{ marginTop: 12 }}>
                <label className="form-label">Shop Name *</label>
                <input 
                  type="text" 
                  placeholder="e.g. Sarah's Vintage Corner" 
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Shop Bio / Description</label>
                <textarea 
                  placeholder="Tell buyers what clothing or shoe items you offer..." 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="form-input"
                  style={styles.textarea}
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-gold" style={styles.submitBtn}>
            Register & Get Started
          </button>
        </form>

        {/* Footer Link */}
        <div style={styles.authFooter}>
          Already have an account? <Link href="/auth/login" style={styles.link}>Log In</Link>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--background)',
    padding: '40px 24px',
    backgroundImage: 'radial-gradient(circle at 10% 20%, var(--gold-8) 0%, transparent 40%)'
  },
  card: {
    maxWidth: 480,
    width: '100%',
    padding: 40,
    backgroundColor: 'var(--card-bg)',
    borderRadius: 'var(--radius-lg)'
  },
  header: {
    textAlign: 'center',
    marginBottom: 32
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '800',
    letterSpacing: '0.05em',
    color: 'var(--text-primary)'
  },
  logoGold: {
    color: 'var(--gold)',
    background: 'var(--gold-gradient)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 8
  },
  subtitle: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.4
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  row: {
    display: 'flex',
    gap: 16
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
    gap: 8,
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    cursor: 'pointer'
  },
  radio: {
    accentColor: 'var(--gold)',
    width: 16,
    height: 16
  },
  vendorFields: {
    padding: 20,
    marginTop: 16,
    marginBottom: 16,
    backgroundColor: 'var(--background)',
    borderColor: 'var(--border)'
  },
  vendorHeaderTitle: {
    fontSize: '0.95rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    borderBottom: '1px solid var(--border)',
    paddingBottom: 8
  },
  textarea: {
    height: 80,
    resize: 'none'
  },
  submitBtn: {
    width: '100%',
    height: 48,
    marginTop: 20
  },
  authFooter: {
    textAlign: 'center',
    fontSize: '0.825rem',
    color: 'var(--text-secondary)',
    marginTop: 28
  },
  link: {
    color: 'var(--gold-dark)',
    fontWeight: '700'
  }
};
