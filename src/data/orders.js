// src/data/orders.js

export const mockOrders = [
  {
    order_id: "order-1",
    buyer_id: "user-buyer-1",
    vendor_id: "user-vendor-2",
    items: [
      {
        product_id: "prod-9",
        quantity: 1,
        price_ugx: 60000
      }
    ],
    total_ugx: 60000,
    delivery_address: "Plot 24, Ntinda Shopping Centre, Ntinda",
    delivery_method: "safeboda (manual coordination)",
    delivery_status: "delivered",
    payment_method: "mtn_mobile_money",
    payment_status: "paid",
    cancellation_allowed: false,
    created_at: "2026-05-15T14:00:00Z"
  },
  {
    order_id: "order-2",
    buyer_id: "user-buyer-2",
    vendor_id: "user-vendor-1",
    items: [
      {
        product_id: "prod-10",
        quantity: 1,
        price_ugx: 55000
      }
    ],
    total_ugx: 55000,
    delivery_address: "Tower 2, Kololo Heights, Kololo",
    delivery_method: "safeboda (manual coordination)",
    delivery_status: "delivered",
    payment_method: "cash_on_delivery",
    payment_status: "paid",
    cancellation_allowed: false,
    created_at: "2026-05-16T15:30:00Z"
  },
  {
    order_id: "order-3",
    buyer_id: "user-buyer-1",
    vendor_id: "user-vendor-1",
    items: [
      {
        product_id: "prod-1",
        quantity: 1,
        price_ugx: 45000
      },
      {
        product_id: "prod-2",
        quantity: 1,
        price_ugx: 25000
      }
    ],
    total_ugx: 70000,
    delivery_address: "Plot 24, Ntinda Shopping Centre, Ntinda",
    delivery_method: "safeboda (manual coordination)",
    delivery_status: "dispatched",
    payment_method: "airtel_money",
    payment_status: "pending",
    cancellation_allowed: false,
    created_at: "2026-06-08T09:00:00Z"
  },
  {
    order_id: "order-4",
    buyer_id: "user-buyer-2",
    vendor_id: "user-vendor-2",
    items: [
      {
        product_id: "prod-4",
        quantity: 1,
        price_ugx: 85000
      }
    ],
    total_ugx: 85000,
    delivery_address: "Tower 2, Kololo Heights, Kololo",
    delivery_method: "safeboda (manual coordination)",
    delivery_status: "pending",
    payment_method: "mtn_mobile_money",
    payment_status: "pending",
    cancellation_allowed: false,
    created_at: "2026-06-09T17:15:00Z"
  }
];
