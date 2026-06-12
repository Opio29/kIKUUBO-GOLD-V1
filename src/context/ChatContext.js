// src/context/ChatContext.js
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockConversations, mockMessages } from '../data/conversations';

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);

  // Load from localStorage or initialize with mock data on mount
  useEffect(() => {
    const savedConvs = localStorage.getItem('kikuubo_conversations');
    const savedMsgs = localStorage.getItem('kikuubo_messages');

    if (savedConvs && savedMsgs) {
      try {
        setConversations(JSON.parse(savedConvs));
        setMessages(JSON.parse(savedMsgs));
      } catch (e) {
        console.error('Failed to parse chat data', e);
      }
    } else {
      setConversations(mockConversations);
      setMessages(mockMessages);
    }
  }, []);

  // Save to localStorage when states change
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('kikuubo_conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('kikuubo_messages', JSON.stringify(messages));
    }
  }, [messages]);

  const getConversationsForUser = (userId) => {
    return conversations.filter(c => c.buyer_id === userId || c.vendor_id === userId)
      .sort((a, b) => new Date(b.last_message_at) - new Date(a.last_message_at));
  };

  const getMessagesForConversation = (convId) => {
    return messages.filter(m => m.conversation_id === convId)
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  };

  const createConversation = (buyerId, vendorId, productId = null) => {
    // Check if conversation already exists for this buyer, vendor, and product
    const existing = conversations.find(c => 
      c.buyer_id === buyerId && 
      c.vendor_id === vendorId && 
      c.product_id === productId
    );

    if (existing) {
      return existing.conversation_id;
    }

    const newConvId = `conv-${Date.now()}`;
    const newConv = {
      conversation_id: newConvId,
      buyer_id,
      vendor_id,
      product_id: productId,
      last_message_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    setConversations(prev => [newConv, ...prev]);
    return newConvId;
  };

  const sendMessage = (conversationId, content, senderId, receiverId, productId = null) => {
    const newMsgId = `msg-${Date.now()}`;
    const newMsg = {
      message_id: newMsgId,
      conversation_id: conversationId,
      sender_id: senderId,
      receiver_id: receiverId,
      product_id: productId,
      content,
      read: false,
      created_at: new Date().toISOString()
    };

    // Update messages
    setMessages(prev => [...prev, newMsg]);

    // Update conversation last message timestamp
    setConversations(prev => 
      prev.map(c => 
        c.conversation_id === conversationId 
          ? { ...c, last_message_at: new Date().toISOString() }
          : c
      )
    );

    // Simulate quick vendor/buyer auto-response to make the chat feel alive!
    // We only simulate response if the user is chatting as a buyer to a vendor
    if (senderId.includes('buyer')) {
      setTimeout(() => {
        simulateVendorReply(conversationId, receiverId, senderId, productId);
      }, 2000);
    }
  };

  const simulateVendorReply = (convId, vendorId, buyerId, prodId) => {
    const replies = [
      "Hello! Thanks for reaching out. Yes, the item is available. We can organize Safeboda delivery tomorrow morning. Let me know if you are ready to order!",
      "Hi there! The item is in great condition. I can send it to you today. What's your location?",
      "Hello! Yes, the price is slightly negotiable if you're buying today. Let me know what you think.",
      "Hello, I can check the stock and let you know. But it should be available. SafeBoda is usually around 5,000 to 8,000 UGX depending on your side.",
      "Got your message! I'm currently at Kikuubo shop, I can pack it for you right now."
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    const autoMsgId = `msg-auto-${Date.now()}`;
    const autoMsg = {
      message_id: autoMsgId,
      conversation_id: convId,
      sender_id: vendorId,
      receiver_id: buyerId,
      product_id: prodId,
      content: randomReply,
      read: false,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, autoMsg]);
    setConversations(prev => 
      prev.map(c => 
        c.conversation_id === convId 
          ? { ...c, last_message_at: new Date().toISOString() }
          : c
      )
    );
  };

  const markAsRead = (convId, currentUserId) => {
    setMessages(prev => 
      prev.map(m => 
        m.conversation_id === convId && m.receiver_id === currentUserId
          ? { ...m, read: true }
          : m
      )
    );
  };

  const value = {
    conversations,
    messages,
    getConversationsForUser,
    getMessagesForConversation,
    createConversation,
    sendMessage,
    markAsRead
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
