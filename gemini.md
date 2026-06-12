# 📜 gemini.md — Project Constitution
> **Status:** ✅ PHASE 1 COMPLETE — Blueprint Approved. Proceeding to Phase 3 (Build) with Mock Data.
> **Last Updated:** 2026-06-10

---

## 🧭 Project Identity

| Field            | Value                                          |
|------------------|------------------------------------------------|
| **Project Name** | Kikuubo Gold                                   |
| **Tagline**      | Uganda's Hidden Treasure                       |
| **Pilot**        | System Pilot (Antigravity)                     |
| **Protocol**     | B.L.A.S.T.                                     |
| **Architecture** | A.N.T. 3-Layer                                 |
| **Phase**        | Phase 3 — Architect 🔓 UNLOCKED (Phase 2 skipped for v1) |
| **Target Market**| Uganda (All regions; primarily Kampala/Kikuubo)|
| **Currency**     | UGX — Ugandan Shillings                        |
| **Language**     | English only                                   |
| **Hosting**      | Vercel (frontend) + Supabase (backend/DB/auth) |

---

## 🌟 North Star
> The singular desired outcome of this project.

Build **Kikuubo Gold** — a web-based thrifting marketplace that connects:
- **Buyers** who want to browse and order second-hand clothing
- **Vendors/Sellers** who list items from Kikuubo market in Uganda

The platform must support the full lifecycle:
**item listing → buyer discovery → wishlist → in-app chat → order placement → payment → delivery coordination → reviews**

> Delivery is coordinated manually — either via **Safeboda** or the **vendor's own delivery motorcycle**. No API integration required.

---

## 👥 User Types (Confirmed ✅)

| Role      | Description                                                                   |
|-----------|-------------------------------------------------------------------------------|
| **Buyer** | Browses listings, wishlists items, chats with vendors, places orders, pays, receives delivery, leaves reviews |
| **Vendor**| Registers (immediately active — no approval gate), lists items (max 7 photos), manages inventory, has a public shop page, chats with buyers |
| **Admin** | ❌ No admin panel for v1                                                       |

---

## 📐 Data Schema
> ✅ LOCKED & APPROVED — Final version after user approval on 2026-06-10.

### Core Entities

#### 🧑 User / Account
```json
{
  "user_id": "uuid",
  "role": "buyer | vendor",
  "first_name": "string",
  "last_name": "string",
  "phone_number": "string (Uganda format: +256...)",
  "email": "string (optional)",
  "location": "string",
  "whatsapp_verified": "boolean",
  "created_at": "timestamp"
}
```

#### 👗 Product / Listing
```json
{
  "product_id": "uuid",
  "vendor_id": "uuid",
  "title": "string",
  "description": "string",
  "category": "tops | bottoms | dresses | skirts | suits | jackets | coats | sweaters | hoodies | shirts | t-shirts | blouses | shorts | jeans | trousers | leggings | activewear | underwear | socks | shoes | boots | sandals | sneakers | bags | belts | hats | scarves | ties | accessories | kids | swimwear | nightwear | traditional | other",
  "condition_grade": "new | like_new | good | fair",
  "price_ugx": "number",
  "images": ["url_1", "url_2", "...up to url_7"],
  "size": "string (XS | S | M | L | XL | XXL | XXXL | or numeric for shoes)",
  "gender": "male | female | unisex | kids",
  "stock_count": "number",
  "status": "active | sold | pending_review",
  "created_at": "timestamp"
}
```

#### 📦 Order
```json
{
  "order_id": "uuid",
  "buyer_id": "uuid",
  "vendor_id": "uuid",
  "items": [{"product_id": "uuid", "quantity": "number", "price_ugx": "number"}],
  "total_ugx": "number",
  "delivery_address": "string",
  "delivery_method": "safeboda (manual coordination)",
  "delivery_status": "pending | dispatched | delivered",
  "payment_method": "mtn_mobile_money | airtel_money | cash_on_delivery",
  "payment_status": "pending | paid | failed",
  "cancellation_allowed": false,
  "created_at": "timestamp"
}
```

> ⚠️ Note: No `delivery_fee_ugx` — delivery fee is REMOVED in v1. Delivery is free / negotiated outside app.

#### ❤️ Wishlist Item
```json
{
  "wishlist_id": "uuid",
  "buyer_id": "uuid",
  "product_id": "uuid",
  "created_at": "timestamp"
}
```

#### ⭐ Review
```json
{
  "review_id": "uuid",
  "reviewer_id": "uuid (buyer)",
  "vendor_id": "uuid",
  "product_id": "uuid (optional — can be vendor-level or item-level)",
  "rating": "number (1–5)",
  "comment": "string",
  "created_at": "timestamp"
}
```

#### 🏪 Vendor Profile / Shop Page
```json
{
  "vendor_id": "uuid",
  "shop_name": "string",
  "bio": "string",
  "profile_image_url": "string",
  "location": "string",
  "average_rating": "number",
  "total_sales": "number",
  "created_at": "timestamp"
}
```

> ⚠️ Note: No `approved` field — vendor approval is REMOVED in v1. All registered vendors are immediately active.

#### 💬 Chat / Message
```json
{
  "message_id": "uuid",
  "conversation_id": "uuid",
  "sender_id": "uuid",
  "receiver_id": "uuid",
  "product_id": "uuid (optional — conversation can be linked to a listing)",
  "content": "string",
  "read": "boolean",
  "created_at": "timestamp"
}
```

#### 🗂️ Conversation
```json
{
  "conversation_id": "uuid",
  "buyer_id": "uuid",
  "vendor_id": "uuid",
  "product_id": "uuid (optional)",
  "last_message_at": "timestamp",
  "created_at": "timestamp"
}
```

---

## 📏 Behavioral Rules (✅ ALL CONFIRMED & APPROVED)

- [x] **Rule 1:** Always ask clarifying questions before making assumptions about business logic.
- [x] **Rule 2:** Payment is limited to MTN Mobile Money, Airtel Money, or Cash on Delivery. No third-party payment gateway in v1.
- [x] **Rule 3:** ~~Vendor approval required~~ → **REMOVED in v1.** All registered vendors are immediately active and can list items.
- [x] **Rule 4:** Orders CANNOT be cancelled in v1. No cancellation or refund flow.
- [x] **Rule 5:** Delivery is manual — either via **Safeboda** or the **vendor's own motorcycle**. No API integration. Vendor coordinates with buyer outside the app.
- [x] **Rule 6:** WhatsApp is used exclusively for OTP authentication (account creation & sign-in). Not for notifications.
- [x] **Rule 7:** ~~Delivery fee paid by buyer~~ → **REMOVED in v1.** No delivery fee. Delivery cost handled outside the app.
- [x] **Rule 8:** Vendors can upload a maximum of 7 photos per listing.
- [x] **Rule 9:** Buyers can save items to a wishlist.
- [x] **Rule 10:** Buyers can leave reviews and ratings for vendors/items.
- [x] **Rule 11:** Vendors have a public shop/profile page visible to all buyers.
- [x] **Rule 12:** No admin panel in v1.
- [x] **Rule 13:** Buyers and vendors can message each other in-app via a real-time chat (included in v1).

---

## 🗺️ Page Structure (Approved)

```
/ (Home)               → Hero, featured listings, category shortcuts
/browse                → All listings with filters & search
/product/[id]          → Single product detail page
/vendor/[id]           → Vendor public shop page + all their listings
/wishlist              → Buyer's saved items
/cart                  → Cart & checkout (no delivery fee line item)
/orders                → Buyer's order history & status
/messages              → Inbox (list of conversations)
/messages/[id]         → Individual chat thread (real-time)
/auth/login            → Login (WhatsApp OTP / Email / Google)
/auth/register         → Signup page
/vendor/dashboard      → Vendor home (immediately active after signup)
/vendor/listings       → Vendor's own listings
/vendor/listings/new   → Create new listing (with 7-photo upload)
/vendor/listings/[id]  → Edit listing
/vendor/orders         → Vendor's incoming orders
/vendor/profile        → Edit shop profile
/vendor/messages       → Vendor's inbox
```

---

## 🔧 Tech Stack (Approved)

| Layer | Choice | Reason |
|-------|--------|--------|
| **Frontend** | Next.js (App Router) | SEO-friendly, Vercel-native, file-based routing |
| **Styling** | Vanilla CSS + CSS Modules | Full control, no Tailwind bloat |
| **Backend/DB** | Supabase (PostgreSQL) | Auth + DB + Storage + Realtime in one |
| **Auth** | Supabase Auth | Supports Email, Google, and Phone OTP (WhatsApp) |
| **Storage** | Supabase Storage | Product image uploads |
| **Realtime Chat** | Supabase Realtime | WebSocket subscriptions for in-app messaging |
| **Hosting** | Vercel | One-click deploy, Next.js native |
| **Payments** | Manual (MTN/Airtel USSD instructions shown + COD) | No API in v1 |

---

## 🔑 Integrations & Credentials
> ⏭️ PHASE 2 SKIPPED FOR V1 — All backend services replaced with mock/dummy data.
> Real integrations will be wired in a future version.

| Service              | Purpose                          | v1 Strategy                          | Status            |
|----------------------|----------------------------------|--------------------------------------|-------------------|
| **Supabase**         | DB + Auth + Storage + Realtime   | 🟡 Mock data (JSON files/constants)  | ⏭️ Deferred to v2 |
| **WhatsApp OTP**     | Auth — account creation/sign-in  | 🟡 Mock auth state (no real OTP)     | ⏭️ Deferred to v2 |
| **Google OAuth**     | Alternative sign-in              | 🟡 Mock auth state                   | ⏭️ Deferred to v2 |
| **Vercel**           | Frontend hosting                 | 🟡 Run locally with `npm run dev`    | ⏭️ Deferred to v2 |
| **Supabase Storage** | Product image uploads            | 🟡 Static/placeholder images         | ⏭️ Deferred to v2 |
| **MTN Mobile Money** | Payment (USSD shown to user)     | ✅ No API needed — UI only           | ✅ v1 Ready       |
| **Airtel Money**     | Payment (USSD shown to user)     | ✅ No API needed — UI only           | ✅ v1 Ready       |
| **Safeboda**         | Delivery — manual coordination   | ✅ No API needed — UI only           | ✅ v1 Ready       |

---

## 🗂️ Maintenance Log

| Date       | Change Type         | Description                                                | Author        |
|------------|---------------------|------------------------------------------------------------|---------------|
| 2026-06-07 | 🟢 Init             | Project Constitution created                               | System Pilot  |
| 2026-06-08 | 🟡 Schema Draft     | Discovery Round 1 & 2 answers received — Draft schema      | System Pilot  |
| 2026-06-08 | 🟡 Integrations     | Services identified: Supabase, WhatsApp, Safeboda, Vercel  | System Pilot  |
| 2026-06-10 | ✅ Blueprint Lock   | All Round 3 Discovery questions answered — Schema finalized | System Pilot  |
| 2026-06-10 | ✅ Blueprint Approved | User approved plan. 3 final decisions locked in:         | System Pilot  |
|            |                     | • In-app chat → included in v1                             |               |
|            |                     | • Vendor approval → removed in v1                          |               |
|            |                     | • Delivery fee → removed in v1                             |               |
| 2026-06-10 | ⏭️ Phase 2 Skipped  | User decision: skip backend integration for v1             | System Pilot  |
|            |                     | All services replaced with mock/dummy data for now         |               |
