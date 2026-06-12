// src/app/messages/[id]/page.js
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useChat } from '../../../context/ChatContext';
import { useAuth } from '../../../context/AuthContext';
import { useProductOrder } from '../../../context/ProductOrderContext';

export default function ChatThread() {
  const { id } = useParams();
  const router = useRouter();
  const { currentUser, isVendor } = useAuth();
  const { getMessagesForConversation, sendMessage, markAsRead, conversations } = useChat();
  const { products, vendors, users, updateOrderStatus, orders } = useProductOrder();

  const [conversation, setConversation] = useState(null);
  const [inputText, setInputText] = useState('');
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);
  const [showStatusPanel, setShowStatusPanel] = useState(false);
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (id && conversations.length > 0) {
      const conv = conversations.find(c => c.conversation_id === id);
      if (conv) {
        setConversation(conv);
        if (currentUser) {
          markAsRead(id, currentUser.user_id);
        }
      }
    }
  }, [id, conversations, currentUser]);

  const threadMessages = conversation ? getMessagesForConversation(conversation.conversation_id) : [];

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [threadMessages]);

  if (!currentUser || !conversation) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Conversation Loading...</h2>
          <p>Please wait or verify your connection.</p>
          <Link href="/messages" className="btn btn-secondary" style={{ marginTop: 20 }}>
            Back to Inbox
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  // Find other participant details
  let otherPartyName = 'Other Party';
  let otherPartyAvatar = '?';
  let otherPartyPhone = '';
  
  if (isVendor) {
    const buyerObj = users.find(u => u.user_id === conversation.buyer_id);
    if (buyerObj) {
      otherPartyName = `${buyerObj.first_name} ${buyerObj.last_name}`;
      otherPartyAvatar = buyerObj.first_name[0];
      otherPartyPhone = buyerObj.phone_number;
    }
  } else {
    const vendorObj = vendors.find(v => v.vendor_id === conversation.vendor_id);
    if (vendorObj) {
      otherPartyName = vendorObj.shop_name;
      otherPartyAvatar = vendorObj.shop_name[0];
      // Get phone number from users list for this vendor ID
      const vendorUserObj = users.find(u => u.user_id === conversation.vendor_id);
      otherPartyPhone = vendorUserObj ? vendorUserObj.phone_number : '+256...';
    }
  }

  // Linked Product Info
  const product = products.find(p => p.product_id === conversation.product_id);

  // Associated Order
  const associatedOrder = orders.find(o => 
    o.buyer_id === conversation.buyer_id && 
    o.vendor_id === conversation.vendor_id &&
    o.items.some(item => item.product_id === conversation.product_id)
  );

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const senderId = currentUser.user_id;
    const receiverId = isVendor ? conversation.buyer_id : conversation.vendor_id;

    sendMessage(
      conversation.conversation_id,
      inputText.trim(),
      senderId,
      receiverId,
      conversation.product_id
    );

    setInputText('');
  };

  const handleUpdateStatus = (statusType, statusVal) => {
    if (!associatedOrder) return;
    
    if (statusType === 'delivery') {
      updateOrderStatus(associatedOrder.order_id, statusVal, null);
    } else {
      updateOrderStatus(associatedOrder.order_id, null, statusVal);
    }
    
    // Auto-send a chat message alerting the other party of the status update!
    const alertText = statusType === 'delivery' 
      ? `📢 Order delivery status updated to: ${statusVal.toUpperCase()}`
      : `📢 Order payment status updated to: ${statusVal.toUpperCase()}`;
      
    sendMessage(
      conversation.conversation_id,
      alertText,
      currentUser.user_id,
      isVendor ? conversation.buyer_id : conversation.vendor_id,
      conversation.product_id
    );
    
    setShowStatusPanel(false);
  };

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.chatLayout} className="glass-card animate-fade">
          {/* Thread Header */}
          <header style={styles.threadHeader}>
            <Link href="/messages" style={styles.backBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </Link>

            <div style={styles.otherPartyInfo}>
              <div style={styles.avatar}>{otherPartyAvatar}</div>
              <div>
                <h3 style={styles.otherName}>{otherPartyName}</h3>
                <span style={styles.otherPhone}>{otherPartyPhone} • Active Shop</span>
              </div>
            </div>

            {/* Right: Product Thumbnail */}
            {product && (
              <div style={styles.headerProduct} className="glass-card">
                <img src={product.images[0]} alt="" style={styles.headerProdImg} />
                <div style={styles.headerProdText}>
                  <Link href={`/product/${product.product_id}`} style={styles.headerProdTitle}>
                    {product.title}
                  </Link>
                  <span style={styles.headerProdPrice}>{product.price_ugx.toLocaleString()} UGX</span>
                </div>
              </div>
            )}
          </header>

          {/* Action Row - Mobile Money USSD instructions for buyers, order status switcher for vendors */}
          <div style={styles.actionRow}>
            {!isVendor && (
              <button 
                onClick={() => setShowPaymentInfo(!showPaymentInfo)}
                className="btn btn-secondary"
                style={styles.actionRowBtn}
              >
                📲 Mobile Money Instructions
              </button>
            )}

            {isVendor && associatedOrder && (
              <button 
                onClick={() => setShowStatusPanel(!showStatusPanel)}
                className="btn btn-secondary"
                style={styles.actionRowBtn}
              >
                📦 Manage Order Status ({associatedOrder.delivery_status})
              </button>
            )}
            
            {associatedOrder && (
              <span style={styles.orderSummaryTag}>
                Order status: <strong>{associatedOrder.delivery_status.toUpperCase()}</strong> ({associatedOrder.payment_status.toUpperCase()})
              </span>
            )}
          </div>

          {/* Collapsible Panel: Mobile Money Info */}
          {showPaymentInfo && (
            <div style={styles.panelBox} className="glass-card animate-slide">
              <h4 style={styles.panelTitle}>Uganda Mobile Money Instructions</h4>
              <p style={styles.panelText}>To pay the vendor, dial the code below and send to line <strong>{otherPartyPhone}</strong>:</p>
              <div style={styles.ussdRow}>
                <div>
                  <strong>MTN Money:</strong> Dial <code>*165#</code>
                </div>
                <div>
                  <strong>Airtel Money:</strong> Dial <code>*185#</code>
                </div>
              </div>
              <p style={{ ...styles.panelText, fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 8 }}>
                Once sent, copy the txn ID and paste it in the chat box below to confirm your transfer.
              </p>
            </div>
          )}

          {/* Collapsible Panel: Manage Status (Vendor Only) */}
          {showStatusPanel && isVendor && associatedOrder && (
            <div style={styles.panelBox} className="glass-card animate-slide">
              <h4 style={styles.panelTitle}>Update Order Status</h4>
              <div style={styles.statusSelectors}>
                <div>
                  <span style={styles.panelSub}>Delivery:</span>
                  <div style={styles.btnGroup}>
                    <button 
                      onClick={() => handleUpdateStatus('delivery', 'pending')}
                      style={styles.smallBtn}
                      className="btn btn-secondary"
                    >Pending</button>
                    <button 
                      onClick={() => handleUpdateStatus('delivery', 'dispatched')}
                      style={styles.smallBtn}
                      className="btn btn-secondary"
                    >Dispatched</button>
                    <button 
                      onClick={() => handleUpdateStatus('delivery', 'delivered')}
                      style={styles.smallBtn}
                      className="btn btn-secondary"
                    >Delivered</button>
                  </div>
                </div>
                
                <div style={{ marginTop: 12 }}>
                  <span style={styles.panelSub}>Payment:</span>
                  <div style={styles.btnGroup}>
                    <button 
                      onClick={() => handleUpdateStatus('payment', 'pending')}
                      style={styles.smallBtn}
                      className="btn btn-secondary"
                    >Pending</button>
                    <button 
                      onClick={() => handleUpdateStatus('payment', 'paid')}
                      style={styles.smallBtn}
                      className="btn btn-secondary"
                    >Paid</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Messages Stream */}
          <div style={styles.messageStream}>
            {threadMessages.map(msg => {
              const isMine = msg.sender_id === currentUser.user_id;
              const isSystemAlert = msg.content.startsWith('📢');
              
              if (isSystemAlert) {
                return (
                  <div key={msg.message_id} style={styles.systemAlertWrapper}>
                    <div style={styles.systemAlertBadge}>{msg.content}</div>
                  </div>
                );
              }

              return (
                <div 
                  key={msg.message_id} 
                  style={{
                    ...styles.msgWrapper,
                    justifyContent: isMine ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div 
                    style={{
                      ...styles.bubble,
                      backgroundColor: isMine ? 'var(--gold)' : 'var(--background)',
                      borderColor: isMine ? 'transparent' : 'var(--border)',
                      color: isMine ? 'var(--foreground)' : 'var(--text-primary)',
                      borderBottomRightRadius: isMine ? '0px' : 'var(--radius-md)',
                      borderBottomLeftRadius: isMine ? 'var(--radius-md)' : '0px'
                    }}
                    className="glass-card"
                  >
                    <p style={styles.msgText}>{msg.content}</p>
                    <span style={{
                      ...styles.msgTime,
                      color: isMine ? 'var(--overlay-dark)' : 'var(--text-muted)'
                    }}>
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSend} style={styles.inputFooter}>
            <input 
              type="text" 
              placeholder="Type your message to coordinate sizing/delivery..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="form-input"
              style={styles.chatInput}
            />
            <button type="submit" className="btn btn-gold" style={styles.sendBtn}>
              Send
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
      
      <Footer />
    </>
  );
}

const styles = {
  container: {
    paddingTop: 32,
    paddingBottom: 60
  },
  chatLayout: {
    display: 'flex',
    flexDirection: 'column',
    height: 600,
    backgroundColor: 'var(--card-bg)',
    overflow: 'hidden'
  },
  threadHeader: {
    padding: '16px 24px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    backgroundColor: 'var(--background)'
  },
  backBtn: {
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer'
  },
  otherPartyInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexGrow: 1
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    backgroundColor: 'var(--gold)',
    color: 'var(--foreground)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.05rem'
  },
  otherName: {
    fontSize: '1.05rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 2
  },
  otherPhone: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)'
  },
  headerProduct: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 12px',
    backgroundColor: 'var(--card-bg)',
    maxWidth: 240
  },
  headerProdImg: {
    width: 36,
    height: 36,
    objectFit: 'cover',
    borderRadius: 'var(--radius-sm)'
  },
  headerProdText: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1.2
  },
  headerProdTitle: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 140
  },
  headerProdPrice: {
    fontSize: '0.75rem',
    color: 'var(--gold-dark)',
    fontWeight: '700'
  },
  actionRow: {
    padding: '8px 24px',
    borderBottom: '1px solid var(--border)',
    backgroundColor: 'var(--card-bg)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12
  },
  actionRowBtn: {
    padding: '6px 12px',
    fontSize: '0.75rem',
    height: 'auto'
  },
  orderSummaryTag: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)'
  },
  panelBox: {
    padding: 20,
    margin: '0 24px 16px 24px',
    marginTop: 16,
    backgroundColor: 'var(--background)',
    borderColor: 'var(--gold-light)'
  },
  panelTitle: {
    fontSize: '0.9rem',
    fontWeight: '700',
    marginBottom: 8,
    color: 'var(--text-primary)'
  },
  panelText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.4
  },
  panelSub: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    display: 'block',
    marginBottom: 6
  },
  ussdRow: {
    display: 'flex',
    gap: 20,
    fontSize: '0.85rem',
    backgroundColor: 'var(--card-bg)',
    padding: 12,
    borderRadius: 'var(--radius-sm)',
    marginTop: 8,
    border: '1px solid var(--border)'
  },
  statusSelectors: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  },
  btnGroup: {
    display: 'flex',
    gap: 8
  },
  smallBtn: {
    padding: '4px 10px',
    fontSize: '0.75rem',
    height: 'auto'
  },
  messageStream: {
    flexGrow: 1,
    padding: 24,
    overflowY: 'auto',
    backgroundColor: 'var(--placeholder-bg-light)',
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  msgWrapper: {
    display: 'flex',
    width: '100%'
  },
  systemAlertWrapper: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    margin: '8px 0'
  },
  systemAlertBadge: {
    backgroundColor: 'var(--gold-12)',
    border: '1px solid var(--gold)',
    color: 'var(--gold-dark)',
    padding: '6px 14px',
    borderRadius: 'var(--radius-md)',
    fontSize: '0.8rem',
    fontWeight: '700',
    textAlign: 'center'
  },
  bubble: {
    maxWidth: '65%',
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border)'
  },
  msgText: {
    fontSize: '0.9rem',
    lineHeight: 1.5,
    margin: 0
  },
  msgTime: {
    fontSize: '0.7rem',
    display: 'block',
    textAlign: 'right',
    marginTop: 6,
    fontWeight: '600'
  },
  inputFooter: {
    padding: '16px 24px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: 12,
    backgroundColor: 'var(--background)'
  },
  chatInput: {
    flexGrow: 1,
    borderRadius: 'var(--radius-xl)'
  },
  sendBtn: {
    borderRadius: 'var(--radius-xl)',
    padding: '0 24px',
    height: 44
  }
};
