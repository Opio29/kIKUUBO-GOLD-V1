// src/data/conversations.js

export const mockConversations = [
  {
    conversation_id: "conv-1",
    buyer_id: "user-buyer-1",
    vendor_id: "user-vendor-1",
    product_id: "prod-1", // Levi's Jeans
    last_message_at: "2026-06-08T08:45:00Z",
    created_at: "2026-06-07T10:00:00Z"
  },
  {
    conversation_id: "conv-2",
    buyer_id: "user-buyer-2",
    vendor_id: "user-vendor-2",
    product_id: "prod-4", // Nike Air Max
    last_message_at: "2026-06-09T16:30:00Z",
    created_at: "2026-06-09T16:00:00Z"
  }
];

export const mockMessages = [
  {
    message_id: "msg-1",
    conversation_id: "conv-1",
    sender_id: "user-buyer-1",
    receiver_id: "user-vendor-1",
    product_id: "prod-1",
    content: "Hello Sarah, is the Levi's jeans still available? Is the size standard M?",
    read: true,
    created_at: "2026-06-07T10:00:00Z"
  },
  {
    message_id: "msg-2",
    conversation_id: "conv-1",
    sender_id: "user-vendor-1",
    receiver_id: "user-buyer-1",
    product_id: "prod-1",
    content: "Hi Florence! Yes, it's still available. It's a standard US size 32 waist, so fits standard medium. Very good quality!",
    read: true,
    created_at: "2026-06-07T10:15:00Z"
  },
  {
    message_id: "msg-3",
    conversation_id: "conv-1",
    sender_id: "user-buyer-1",
    receiver_id: "user-vendor-1",
    product_id: "prod-1",
    content: "Perfect, I will place an order now. Can we coordinate delivery to Ntinda?",
    read: true,
    created_at: "2026-06-08T08:30:00Z"
  },
  {
    message_id: "msg-4",
    conversation_id: "conv-1",
    sender_id: "user-vendor-1",
    receiver_id: "user-buyer-1",
    product_id: "prod-1",
    content: "Yes, sure! I can send it via a SafeBoda once payment goes through. Let me know when you order.",
    read: true,
    created_at: "2026-06-08T08:45:00Z"
  },
  {
    message_id: "msg-5",
    conversation_id: "conv-2",
    sender_id: "user-buyer-2",
    receiver_id: "user-vendor-2",
    product_id: "prod-4",
    content: "Hello Moses, I'm interested in the Nike Air Max. What's your lowest price?",
    read: true,
    created_at: "2026-06-09T16:00:00Z"
  },
  {
    message_id: "msg-6",
    conversation_id: "conv-2",
    sender_id: "user-vendor-2",
    receiver_id: "user-buyer-2",
    product_id: "prod-4",
    content: "Hi Derrick! The shoes are practically new, original price is 85,000 UGX. I can do 80,000 UGX if you order today.",
    read: true,
    created_at: "2026-06-09T16:20:00Z"
  },
  {
    message_id: "msg-7",
    conversation_id: "conv-2",
    sender_id: "user-buyer-2",
    receiver_id: "user-vendor-2",
    product_id: "prod-4",
    content: "Alright, let me place the order for 85,000 UGX as listed. I will pay via MTN Mobile Money.",
    read: false,
    created_at: "2026-06-09T16:30:00Z"
  }
];
