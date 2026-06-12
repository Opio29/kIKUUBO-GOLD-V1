// src/app/auth/login/page.js
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../context/AuthContext';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();

  // Tabs: 'whatsapp' | 'email'
  const [activeTab, setActiveTab] = useState('whatsapp');
  
  // WhatsApp OTP inputs
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpRole, setOtpRole] = useState('buyer');

  // Email inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailRole, setEmailRole] = useState('buyer');

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (!phoneNumber) return;
    
    // In mock, we immediately simulate sending OTP via WhatsApp
    setOtpSent(true);
    alert('Mock WhatsApp OTP sent! Type any 6 digits to verify.');
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (!otpCode) return;
    
    // Complete login
    login(phoneNumber, otpRole);
    if (otpRole === 'vendor') {
      router.push('/vendor/dashboard');
    } else {
      router.push('/');
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    // Custom login with email
    const simulatedPhone = `+256${Math.floor(100000000 + Math.random() * 900000000)}`;
    login(simulatedPhone, emailRole);
    if (emailRole === 'vendor') {
      router.push('/vendor/dashboard');
    } else {
      router.push('/');
    }
  };

  const handleGoogleSubmit = () => {
    // Simulated Google Login
    const simulatedPhone = `+256772${Math.floor(100000 + Math.random() * 900000)}`;
    login(simulatedPhone, 'buyer');
    router.push('/');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card} className="glass-card animate-scale">
        
        {/* Brand Header */}
        <div style={styles.header}>
          <Link href="/" style={styles.logoContainer}>
            <span style={styles.logoText}>KIKUUBO <span style={styles.logoGold}>GOLD</span></span>
          </Link>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Log in to coordinate second-hand orders and in-app chats.</p>
        </div>

        {/* Tab Controls */}
        <div style={styles.tabs}>
          <button 
            onClick={() => setActiveTab('whatsapp')}
            style={{
              ...styles.tab,
              borderBottomColor: activeTab === 'whatsapp' ? 'var(--gold)' : 'transparent',
              color: activeTab === 'whatsapp' ? 'var(--gold-dark)' : 'var(--text-secondary)'
            }}
          >
            WhatsApp OTP
          </button>
          <button 
            onClick={() => setActiveTab('email')}
            style={{
              ...styles.tab,
              borderBottomColor: activeTab === 'email' ? 'var(--gold)' : 'transparent',
              color: activeTab === 'email' ? 'var(--gold-dark)' : 'var(--text-secondary)'
            }}
          >
            Email & Password
          </button>
        </div>

        {/* Tab content: WhatsApp OTP Form */}
        {activeTab === 'whatsapp' && (
          !otpSent ? (
            <form onSubmit={handleSendOTP} style={styles.form}>
              <div className="form-group">
                <label className="form-label">Phone Number (Uganda Format)</label>
                <input 
                  type="tel" 
                  placeholder="e.g. +256 772 123 456" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">I want to login as:</label>
                <div style={styles.radioGroup}>
                  <label style={styles.radioLabel}>
                    <input 
                      type="radio" 
                      name="role-otp" 
                      value="buyer"
                      checked={otpRole === 'buyer'}
                      onChange={() => setOtpRole('buyer')}
                      style={styles.radio}
                    />
                    Buyer
                  </label>
                  <label style={styles.radioLabel}>
                    <input 
                      type="radio" 
                      name="role-otp" 
                      value="vendor"
                      checked={otpRole === 'vendor'}
                      onChange={() => setOtpRole('vendor')}
                      style={styles.radio}
                    />
                    Vendor / Seller
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-gold" style={styles.submitBtn}>
                Send Verification Code
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} style={styles.form}>
              <div className="form-group">
                <label className="form-label">Enter 6-Digit OTP Code</label>
                <input 
                  type="text" 
                  maxLength="6"
                  placeholder="123456" 
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="form-input"
                  style={{ textAlign: 'center', letterSpacing: '0.5em', fontSize: '1.25rem' }}
                  required
                />
              </div>

              <button type="submit" className="btn btn-gold" style={styles.submitBtn}>
                Verify & Login
              </button>
              
              <button 
                type="button" 
                onClick={() => setOtpSent(false)} 
                className="btn btn-text"
                style={{ width: '100%', marginTop: 12 }}
              >
                Change Phone Number
              </button>
            </form>
          )
        )}

        {/* Tab content: Email Form */}
        {activeTab === 'email' && (
          <form onSubmit={handleEmailSubmit} style={styles.form}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">I want to login as:</label>
              <div style={styles.radioGroup}>
                <label style={styles.radioLabel}>
                  <input 
                    type="radio" 
                    name="role-email" 
                    value="buyer"
                    checked={emailRole === 'buyer'}
                    onChange={() => setEmailRole('buyer')}
                    style={styles.radio}
                  />
                  Buyer
                </label>
                <label style={styles.radioLabel}>
                  <input 
                    type="radio" 
                    name="role-email" 
                    value="vendor"
                    checked={emailRole === 'vendor'}
                    onChange={() => setEmailRole('vendor')}
                    style={styles.radio}
                  />
                  Vendor / Seller
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-gold" style={styles.submitBtn}>
              Log In
            </button>
          </form>
        )}

        {/* Google OAuth Option */}
        <div style={styles.dividerBox}>
          <div style={styles.line}></div>
          <span style={styles.dividerText}>or continue with</span>
          <div style={styles.line}></div>
        </div>

        <button onClick={handleGoogleSubmit} style={styles.googleBtn} className="btn btn-secondary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 8 }}>
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.09-.27-.19-.57-.19-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          Google Account
        </button>

        {/* Footer Link */}
        <div style={styles.authFooter}>
          New to Kikuubo Gold? <Link href="/auth/register" style={styles.link}>Create shop or buyer account</Link>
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
    padding: 24,
    backgroundImage: 'radial-gradient(circle at 10% 20%, var(--gold-8) 0%, transparent 40%)'
  },
  card: {
    maxWidth: 420,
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
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    marginBottom: 24
  },
  tab: {
    flex: 1,
    background: 'none',
    border: 'none',
    borderBottom: '3.5px solid transparent',
    padding: '10px 0',
    fontWeight: '700',
    fontSize: '0.875rem',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  radioGroup: {
    display: 'flex',
    gap: 24,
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
  submitBtn: {
    width: '100%',
    height: 48,
    marginTop: 20
  },
  dividerBox: {
    display: 'flex',
    alignItems: 'center',
    margin: '24px 0',
    width: '100%'
  },
  line: {
    flexGrow: 1,
    height: 1,
    backgroundColor: 'var(--border)'
  },
  dividerText: {
    padding: '0 12px',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: '0.05em'
  },
  googleBtn: {
    width: '100%',
    height: 44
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
