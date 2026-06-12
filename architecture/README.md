# 🏛️ Architecture & System Design — Kikuubo Gold (v1 Mock Prototype)

> **Protocol:** B.L.A.S.T. | **Architecture:** A.N.T. 3-Layer (Mocked)
> **Last Updated:** 2026-06-10

---

## 📌 System Overview

Kikuubo Gold is built on Next.js (App Router) and uses React Context as a unified client-side state machine. All data entities reside in memory (in local states) and are persisted to `localStorage` to simulate a fully functional, serverless boutique thrifting experience.

```mermaid
graph TD
    A[src/app/layout.js] --> B[src/context/Providers.js]
    B --> C[AuthContext]
    B --> D[ProductOrderContext]
    B --> E[CartContext]
    B --> F[WishlistContext]
    B --> G[ChatContext]
    
    C -.-> |Reads User Profiles| H[src/data/users.js]
    D -.-> |Reads Products/Orders| I[src/data/products.js & src/data/orders.js]
    G -.-> |Simulates Chats| J[src/data/conversations.js]
```

---

## 📁 System Architecture Directory

### 1. [Mock Data Layer](file:///c:/Users/Noella/Desktop/Kikuubo%20Gold/architecture/mock-data.md)
Defines the schema structures, Ugandan naming conventions, and mock assets used to populate the marketplace.

### 2. [Routing & Navigation Map](file:///c:/Users/Noella/Desktop/Kikuubo%20Gold/architecture/routing.md)
Documents the file paths, access rules (Buyer vs Vendor vs Guest), and navigation behaviors across the app.

### 3. [Contexts & State Logic](file:///c:/Users/Noella/Desktop/Kikuubo%20Gold/architecture/contexts.md)
Detailed Standard Operating Procedures (SOPs) for the React Context controllers handling Auth, Cart, Wishlist, Chat, and Products/Orders.

---

## 🔑 The Golden Rule
> **If logic changes, update the architecture documentation *before* updating the code.**

All files in this directory are the single source of truth for Kikuubo Gold's behavior. They must be kept strictly up to date.
