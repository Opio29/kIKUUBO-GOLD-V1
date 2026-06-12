# 🗂️ Mock Data Layer — Standard Operating Procedure (SOP)

> **File:** `src/data/`
> **Purpose:** Populate the app prototype with realistic, localized Ugandan data.

---

## 🧑 User Data (`users.js`)
Stores buyers and vendors. Used by `AuthContext` to simulate sign-in and switching roles.

```javascript
// Properties:
// - user_id (string)
// - role ("buyer" | "vendor")
// - first_name (string)
// - last_name (string)
// - phone_number (string, Uganda format +256...)
// - email (string, optional)
// - location (string, Kampala neighborhoods)
// - whatsapp_verified (boolean)
// - created_at (ISO timestamp)
```

**Ugandan Context:**
- Phone numbers follow `+256` country code followed by standard MTN (`77`, `78`, `76`) or Airtel (`70`, `75`) prefixes.
- Locations map to popular Kampala suburbs: Ntinda, Kololo, Wandegeya, Nakasero, Bugolobi, Muyenga, Makindye.

---

## 👗 Product Data (`products.js`)
Contains thrifting listings spanning 36 categories, condition grades, and UGX prices.

```javascript
// Properties:
// - product_id (string)
// - vendor_id (string)
// - title (string)
// - description (string)
// - category (enum: jeans, shirts, dresses, sneakers, etc.)
// - condition_grade ("new" | "like_new" | "good" | "fair")
// - price_ugx (number)
// - images (array of strings, max 7 URLs)
// - size (string)
// - gender ("male" | "female" | "unisex" | "kids")
// - stock_count (number)
// - status ("active" | "sold")
// - created_at (ISO timestamp)
```

**Assets Policy:**
- All image URLs pull from high-resolution, specific clothing photographs on Unsplash to prevent broken links.

---

## 📦 Order Data (`orders.js`)
Simulates completed, dispatched, and pending transactions.

```javascript
// Properties:
// - order_id (string)
// - buyer_id (string)
// - vendor_id (string)
// - items (array of {product_id, quantity, price_ugx})
// - total_ugx (number)
// - delivery_address (string)
// - delivery_method ("safeboda (manual coordination)")
// - delivery_status ("pending" | "dispatched" | "delivered")
// - payment_method ("mtn_mobile_money" | "airtel_money" | "cash_on_delivery")
// - payment_status ("pending" | "paid" | "failed")
// - cancellation_allowed (false)
// - created_at (ISO timestamp)
```

**Constraint Rules:**
- **No delivery fee:** Field `delivery_fee_ugx` is excluded. Delivery is negotiated outside the app.
- **No cancellation:** Cancellation is locked to `false` for v1.

---

## 💬 Conversations & Messages (`conversations.js`)
Holds chat logs. Used by `ChatContext` to simulate live discussions between buyers and vendors.

```javascript
// Conversations Properties:
// - conversation_id (string)
// - buyer_id (string)
// - vendor_id (string)
// - product_id (string, optional)
// - last_message_at (ISO timestamp)
// - created_at (ISO timestamp)

// Messages Properties:
// - message_id (string)
// - conversation_id (string)
// - sender_id (string)
// - receiver_id (string)
// - product_id (string, optional)
// - content (string)
// - read (boolean)
// - created_at (ISO timestamp)
```
