// src/components/Header.js
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useChat } from '../context/ChatContext';
import { useWishlist } from '../context/WishlistContext';

export default function Header() {
  const { currentUser, users, switchUser, isBuyer, isVendor } = useAuth();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { getConversationsForUser } = useChat();
  const pathname = usePathname();
  const router = useRouter();

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const dropdownRef = useRef(null);

  // Dark mode toggle
  useEffect(() => {
    const saved = localStorage.getItem('kg-theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      setIsDark(true);
    }
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : '');
    localStorage.setItem('kg-theme', next ? 'dark' : 'light');
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Unread messages count
  const userConversations = currentUser ? getConversationsForUser(currentUser.user_id) : [];
  const unreadCount = userConversations.reduce((sum, conv) => {
    if (conv.conversation_id === 'conv-2' && currentUser?.user_id === 'user-vendor-2') {
      return sum + 1;
    }
    return sum;
  }, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/browse?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/browse');
    }
    setMobileMenuOpen(false);
  };

  const handleUserSwitch = (userId) => {
    switchUser(userId);
    setShowUserDropdown(false);
    const targetUser = users.find(u => u.user_id === userId);
    if (targetUser?.role === 'vendor') {
      router.push('/vendor/dashboard');
    } else {
      router.push('/');
    }
  };

  const navLinks = isBuyer ? [
    { href: '/browse', label: 'Browse' },
    { href: '/wishlist', label: 'Wishlist', badge: wishlist.length || null },
    { href: '/cart', label: 'Cart', badge: cartCount || null, badgeGold: true },
    { href: '/messages', label: 'Chat' },
    { href: '/orders', label: 'My Orders' },
  ] : isVendor ? [
    { href: '/vendor/dashboard', label: 'Dashboard' },
    { href: '/vendor/listings', label: 'My Items' },
    { href: '/vendor/orders', label: 'Orders' },
    { href: '/vendor/messages', label: 'Inbox', badge: unreadCount || null, badgeGold: true },
    { href: '/vendor/profile', label: 'Shop Profile' },
  ] : [
    { href: '/browse', label: 'Browse' },
    { href: '/auth/login', label: 'Sign In' },
  ];

  return (
    <>
      <header style={s.header}>
        <div className="container" style={s.container}>
          {/* Logo */}
          <Link href="/" style={s.logoContainer}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#goldGrad)" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="goldGrad" x1="2" y1="2" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--gold-light)"/>
                  <stop offset="1" stopColor="var(--gold)"/>
                </linearGradient>
              </defs>
            </svg>
            <span style={s.logoText}>KIKUUBO <span style={s.logoGold}>GOLD</span></span>
          </Link>

          {/* Desktop Search */}
          {(!isVendor || pathname === '/browse') && (
            <form onSubmit={handleSearchSubmit} style={s.searchForm} className="desktop-only">
              <input
                type="text"
                placeholder="Search clothes, shoes, bags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={s.searchInput}
              />
              <button type="submit" style={s.searchButton} aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </form>
          )}

          {/* Desktop Navigation */}
          <nav style={s.nav} className="desktop-only">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                style={pathname === link.href ? s.activeLink : s.link}
              >
                {link.label}
                {link.badge > 0 && (
                  <span style={link.badgeGold ? s.badgeGold : s.badge}>{link.badge}</span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div style={s.rightActions}>
            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              style={s.iconBtn}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            {/* User Switcher Dropdown */}
            <div style={s.userSelectorContainer} ref={dropdownRef}>
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                style={s.userSelectorButton}
                aria-label="Switch user"
              >
                <div style={s.avatar}>
                  {currentUser?.first_name?.[0] || '?'}
                </div>
                <div style={s.userInfo} className="desktop-only">
                  <span style={s.userName}>{currentUser?.first_name}</span>
                  <span style={s.userRole}>{currentUser?.role === 'vendor' ? 'Vendor' : 'Buyer'}</span>
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="desktop-only">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>

              {showUserDropdown && (
                <div style={s.dropdown}>
                  <div style={s.dropdownHeader}>Switch User / Role</div>
                  {users.map(u => (
                    <button
                      key={u.user_id}
                      onClick={() => handleUserSwitch(u.user_id)}
                      style={{
                        ...s.dropdownItem,
                        fontWeight: currentUser?.user_id === u.user_id ? '700' : '400',
                        backgroundColor: currentUser?.user_id === u.user_id ? 'var(--gold-10)' : 'transparent'
                      }}
                    >
                      <div style={s.dropdownAvatar}>{u.first_name[0]}</div>
                      <div style={{ textAlign: 'left' }}>
                        <div style={s.dropdownName}>{u.first_name} {u.last_name}</div>
                        <div style={s.dropdownRole}>{u.role.toUpperCase()} • {u.location.split(',')[0]}</div>
                      </div>
                    </button>
                  ))}
                  <div style={s.dropdownDivider}></div>
                  <Link
                    href="/auth/register"
                    style={s.dropdownItemLink}
                    onClick={() => setShowUserDropdown(false)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 8 }}>
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="8.5" cy="7" r="4"></circle>
                      <line x1="20" y1="8" x2="20" y2="14"></line>
                      <line x1="23" y1="11" x2="17" y2="11"></line>
                    </svg>
                    Register New Account
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={s.hamburger}
              aria-label="Toggle mobile menu"
              className="mobile-only"
            >
              {mobileMenuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div style={s.mobileMenu} className="animate-slide">
            {/* Mobile Search */}
            {(!isVendor || pathname === '/browse') && (
              <form onSubmit={handleSearchSubmit} style={s.mobileSearchForm}>
                <input
                  type="text"
                  placeholder="Search clothes, shoes, bags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={s.mobileSearchInput}
                />
                <button type="submit" style={s.mobileSearchBtn}>Search</button>
              </form>
            )}

            {/* Mobile Nav Links */}
            <nav style={s.mobileNav}>
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={pathname === link.href ? s.mobileLinkActive : s.mobileLink}
                >
                  <span>{link.label}</span>
                  {link.badge > 0 && (
                    <span style={link.badgeGold ? s.badgeGold : s.badge}>{link.badge}</span>
                  )}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Global Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </>
  );
}

const s = {
  header: {
    backgroundColor: 'var(--card-bg)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: 'var(--shadow-sm)',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    height: 72,
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  logoText: {
    fontSize: '1.2rem',
    fontWeight: '800',
    letterSpacing: '0.05em',
    color: 'var(--text-primary)',
  },
  logoGold: {
    color: 'var(--gold)',
    background: 'var(--gold-gradient)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  searchForm: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    maxWidth: 300,
    width: '100%',
    flex: '1 1 200px',
  },
  searchInput: {
    width: '100%',
    padding: '8px 40px 8px 16px',
    borderRadius: 'var(--radius-xl)',
    border: '1.5px solid var(--border)',
    fontSize: '0.875rem',
    backgroundColor: 'var(--background)',
    color: 'var(--text-primary)',
    transition: 'var(--transition-fast)',
  },
  searchButton: {
    position: 'absolute',
    right: 12,
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },
  link: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    padding: '6px 10px',
    borderRadius: 'var(--radius-sm)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    whiteSpace: 'nowrap',
    transition: 'var(--transition-fast)',
  },
  activeLink: {
    fontSize: '0.875rem',
    fontWeight: '700',
    color: 'var(--gold-dark)',
    backgroundColor: 'var(--gold-8)',
    padding: '6px 10px',
    borderRadius: 'var(--radius-sm)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    whiteSpace: 'nowrap',
  },
  badge: {
    backgroundColor: 'var(--border)',
    color: 'var(--text-primary)',
    fontSize: '0.65rem',
    fontWeight: '700',
    padding: '2px 5px',
    borderRadius: '10px',
    lineHeight: 1,
  },
  badgeGold: {
    backgroundColor: 'var(--gold)',
    color: 'var(--foreground)',
    fontSize: '0.65rem',
    fontWeight: '700',
    padding: '2px 5px',
    borderRadius: '10px',
    lineHeight: 1,
  },
  rightActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    borderRadius: 'var(--radius-sm)',
    transition: 'var(--transition-fast)',
  },
  userSelectorContainer: {
    position: 'relative',
  },
  userSelectorButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: 'var(--radius-md)',
    transition: 'var(--transition-fast)',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: 'var(--gold)',
    color: 'var(--foreground)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.95rem',
    flexShrink: 0,
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    lineHeight: 1.2,
  },
  userName: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  userRole: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
  },
  dropdown: {
    position: 'absolute',
    right: 0,
    top: '100%',
    marginTop: 12,
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-md)',
    width: 240,
    padding: '8px 0',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
  },
  dropdownHeader: {
    fontSize: '0.7rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    padding: '6px 16px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 16px',
    border: 'none',
    background: 'none',
    width: '100%',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  dropdownItemLink: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 16px',
    width: '100%',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    transition: 'var(--transition-fast)',
  },
  dropdownAvatar: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    backgroundColor: 'var(--border)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.8rem',
    flexShrink: 0,
  },
  dropdownName: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  dropdownRole: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: 'var(--border)',
    margin: '8px 0',
  },
  hamburger: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    borderRadius: 'var(--radius-sm)',
  },
  mobileMenu: {
    backgroundColor: 'var(--card-bg)',
    borderTop: '1px solid var(--border)',
    padding: '16px 24px 24px',
    boxShadow: 'var(--shadow-md)',
  },
  mobileSearchForm: {
    display: 'flex',
    gap: 8,
    marginBottom: 20,
  },
  mobileSearchInput: {
    flex: 1,
    padding: '10px 16px',
    borderRadius: 'var(--radius-xl)',
    border: '1.5px solid var(--border)',
    fontSize: '0.875rem',
    backgroundColor: 'var(--background)',
    color: 'var(--text-primary)',
  },
  mobileSearchBtn: {
    padding: '10px 20px',
    borderRadius: 'var(--radius-xl)',
    border: 'none',
    background: 'var(--gold-gradient)',
    color: 'var(--foreground)',
    fontWeight: '700',
    fontSize: '0.875rem',
    cursor: 'pointer',
  },
  mobileNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  mobileLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderRadius: 'var(--radius-md)',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    transition: 'var(--transition-fast)',
  },
  mobileLinkActive: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderRadius: 'var(--radius-md)',
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--gold-dark)',
    backgroundColor: 'var(--gold-8)',
  },
};
