// src/app/messages/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useProductOrder } from '../../context/ProductOrderContext';

export default function Inbox() {
  const router = useRouter();
  const { currentUser, isVendor } = useAuth();
  const { getConversationsForUser, messages } = useChat();
  const { products, vendors, users } = useProductOrder();

  if (!currentUser) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Please Login</h2>
          <p>Login to view your chat messages.</p>
        </div>
        <Footer />
      </>
    );
  }

  const userConversations = getConversationsForUser(currentUser.user_id);

  // Helper to format timestamp
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    
    // If today, show time, else date
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>IN-APP CHATS</span>
          <h1 style={styles.title}>{isVendor ? 'Vendor Inbox' : 'My Messages'}</h1>
          <p style={styles.subtitle}>Coordinate order details, payments, and delivery with your contacts.</p>
        </div>

        <main style={styles.main} className="animate-slide">
          {userConversations.length === 0 ? (
            <div style={styles.empty} className="glass-card">
              <span style={{ fontSize: '3rem' }}>💬</span>
              <h3>No conversations yet</h3>
              <p>
                {isVendor 
                  ? "Awaiting messages from buyers. Make sure your listings are active!" 
                  : "Start a conversation from any product detail page to message the vendor."}
              </p>
              {!isVendor && (
                <Link href="/browse" className="btn btn-gold" style={{ marginTop: 20 }}>
                  Browse Products
                </Link>
              )}
            </div>
          ) : (
            <div style={styles.convsList}>
              {userConversations.map(conv => {
                // Find other participant details
                let otherPartyName = 'Other Party';
                let otherPartyAvatar = '?';
                
                if (isVendor) {
                  // Other party is buyer
                  const buyer = users.find(u => u.user_id === conv.buyer_id);
                  if (buyer) {
                    otherPartyName = `${buyer.first_name} ${buyer.last_name}`;
                    otherPartyAvatar = buyer.first_name[0];
                  }
                } else {
                  // Other party is vendor shop
                  const vendorShop = vendors.find(v => v.vendor_id === conv.vendor_id);
                  if (vendorShop) {
                    otherPartyName = vendorShop.shop_name;
                    otherPartyAvatar = vendorShop.shop_name[0];
                  }
                }

                // Linked product info
                const linkedProduct = products.find(p => p.product_id === conv.product_id);

                // Last message text
                const convMessages = messages.filter(m => m.conversation_id === conv.conversation_id)
                  .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
                
                const lastMsg = convMessages[convMessages.length - 1];
                const lastMsgText = lastMsg ? lastMsg.content : 'No messages yet';
                const hasUnread = lastMsg && !lastMsg.read && lastMsg.receiver_id === currentUser.user_id;

                return (
                  <Link 
                    href={`/messages/${conv.conversation_id}`} 
                    key={conv.conversation_id} 
                    style={{
                      ...styles.convCard,
                      borderLeftColor: hasUnread ? 'var(--gold)' : 'var(--border)',
                      borderLeftWidth: hasUnread ? 4 : 1
                    }}
                    className="glass-card"
                  >
                    <div style={styles.convLeft}>
                      <div style={styles.avatar}>
                        {otherPartyAvatar}
                      </div>
                      
                      <div style={styles.convInfo}>
                        <h4 style={{
                          ...styles.otherName,
                          fontWeight: hasUnread ? '800' : '700'
                        }}>
                          {otherPartyName}
                          {hasUnread && <span style={styles.unreadDot}></span>}
                        </h4>
                        
                        <p style={{
                          ...styles.lastSnippet,
                          fontWeight: hasUnread ? '600' : '400',
                          color: hasUnread ? 'var(--text-primary)' : 'var(--text-secondary)'
                        }}>
                          {lastMsgText}
                        </p>
                      </div>
                    </div>

                    <div style={styles.convRight}>
                      <span style={styles.time}>{formatTime(conv.last_message_at)}</span>
                      {linkedProduct && (
                        <div style={styles.productBadge} className="glass-card">
                          <img src={linkedProduct.images[0]} alt="" style={styles.prodThumbnail} />
                          <div style={styles.prodText}>
                            <span style={styles.prodTitle}>{linkedProduct.title}</span>
                            <span style={styles.prodPrice}>{linkedProduct.price_ugx.toLocaleString()} UGX</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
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
  header: {
    textAlign: 'center',
    marginBottom: 48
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
    maxWidth: 800,
    margin: '0 auto'
  },
  empty: {
    padding: '60px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--card-bg)'
  },
  convsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  convCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'var(--card-bg)',
    transition: 'var(--transition-fast)',
    flexWrap: 'wrap',
    gap: 16
  },
  convLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    flexGrow: 1,
    minWidth: 280
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    backgroundColor: 'var(--border)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.1rem',
    flexShrink: 0
  },
  convInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  otherName: {
    fontSize: '1.05rem',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: 8
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'var(--gold)',
    display: 'inline-block'
  },
  lastSnippet: {
    fontSize: '0.875rem',
    margin: 0,
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    maxWidth: 400
  },
  convRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 8,
    minWidth: 150
  },
  time: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
  },
  productBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 10px',
    backgroundColor: 'var(--background)',
    borderRadius: 'var(--radius-sm)',
    maxWidth: 220
  },
  prodThumbnail: {
    width: 32,
    height: 32,
    objectFit: 'cover',
    borderRadius: '4px',
    backgroundColor: 'var(--placeholder-bg)'
  },
  prodText: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1.2
  },
  prodTitle: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 120
  },
  prodPrice: {
    fontSize: '0.7rem',
    color: 'var(--gold-dark)',
    fontWeight: '700'
  }
};
