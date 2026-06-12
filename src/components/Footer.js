// src/components/Footer.js
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={footerStyles.footer}>
      <div className="container" style={footerStyles.container}>
        <div style={footerStyles.brand}>
          <div style={footerStyles.logoContainer}>
            <span style={footerStyles.logoText}>KIKUUBO <span style={footerStyles.logoGold}>GOLD</span></span>
          </div>
          <p style={footerStyles.tagline}>Uganda's Hidden Treasure. Connect with Kampala's top clothing and shoe vendors directly from Kikuubo Market.</p>
        </div>
        
        <div style={footerStyles.linksGrid}>
          <div style={footerStyles.linksCol}>
            <h4 style={footerStyles.title}>Marketplace</h4>
            <Link href="/browse" style={footerStyles.link}>Browse All</Link>
            <Link href="/browse?category=jeans" style={footerStyles.link}>Vintage Jeans</Link>
            <Link href="/browse?category=sneakers" style={footerStyles.link}>Sneakers</Link>
            <Link href="/browse?category=jackets" style={footerStyles.link}>Jackets</Link>
          </div>
          
          <div style={footerStyles.linksCol}>
            <h4 style={footerStyles.title}>How It Works</h4>
            <span style={footerStyles.text}>1. Browse Grade A items</span>
            <span style={footerStyles.text}>2. Chat with vendors in-app</span>
            <span style={footerStyles.text}>3. Place order & pay via Mobile Money</span>
            <span style={footerStyles.text}>4. Coordinate SafeBoda delivery</span>
          </div>
          
          <div style={footerStyles.linksCol}>
            <h4 style={footerStyles.title}>Support & Safety</h4>
            <span style={footerStyles.text}>📍 Kampala, Uganda</span>
            <span style={footerStyles.text}>📞 WhatsApp OTP Authentication</span>
            <span style={footerStyles.text}>💬 Real-time in-app support</span>
            <span style={footerStyles.text}>🛡️ Safe boutique shopping</span>
          </div>
        </div>
      </div>
      
      <div style={footerStyles.copyright}>
        <div className="container" style={footerStyles.copyrightContainer}>
          <p style={footerStyles.copyrightText}>&copy; {new Date().getFullYear()} Kikuubo Gold. All rights reserved. Locally crafted in Kampala, Uganda.</p>
          <div style={footerStyles.legalLinks}>
            <span style={footerStyles.copyrightText}>Privacy Policy</span>
            <span style={footerStyles.copyrightText}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

const footerStyles = {
  footer: {
    backgroundColor: 'var(--card-bg)',
    borderTop: '1px solid var(--border)',
    paddingTop: 48,
    marginTop: 'auto'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 32,
    paddingBottom: 40
  },
  brand: {
    flex: '1 1 300px',
    maxWidth: 400
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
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
  tagline: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6
  },
  linksGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 48,
    flex: '2 1 400px',
    justifyContent: 'space-between'
  },
  linksCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    minWidth: 150
  },
  title: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 4
  },
  link: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'var(--transition-fast)'
  },
  text: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)'
  },
  copyright: {
    borderTop: '1px solid var(--border)',
    padding: '24px 0',
    backgroundColor: 'var(--background)'
  },
  copyrightContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12
  },
  copyrightText: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
  },
  legalLinks: {
    display: 'flex',
    gap: 20
  }
};
