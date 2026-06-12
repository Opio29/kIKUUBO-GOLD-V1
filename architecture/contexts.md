# ⚙️ Contexts & State Logic — Standard Operating Procedure (SOP)

> **File:** `src/context/`
> **Purpose:** Document state management and business rules controllers.

---

## 🔑 State Providers Map

The application nests state providers in a wrapper component `src/context/Providers.js`:
1. **`AuthContext`:** Simulated user accounts, login, register, and quick role switching.
2. **`ProductOrderContext`:** Database wrapper managing catalog, orders, and ratings.
3. **`CartContext`:** Multi-vendor shopping cart and items counting.
4. **`WishlistContext`:** Persisted bookmark manager.
5. **`ChatContext`:** Live thread conversations and instant reply simulation.

---

## 1. Authentication State (`AuthContext.js`)
- **Initialization:** Defaults to Florence Nsubuga (`user-buyer-1`) as current user on mount to ensure immediate interactivity.
- **Login Action:** Finds user by phone. If phone does not match, auto-creates a mock user/shop in local states.
- **Role Selector Dropdown:** Header dropdown invokes `switchUser(userId)`, which sets the state, triggers Next.js re-renders, and redirects to dashboard/home accordingly.

---

## 2. Catalog & Orders State (`ProductOrderContext.js`)
- **Initialization:** Loads `kikuubo_products`, `kikuubo_orders`, and `kikuubo_reviews` from `localStorage`. If empty, defaults to mock files in `src/data/`.
- **Order Placement:** Calculates grand total. Decrements stock levels. Sets listing status to `"sold"` if stock hits zero.
- **Rating system:** Average ratings for vendor shops are dynamically calculated on the fly as reviews are submitted.

---

## 3. Shopping Cart (`CartContext.js`)
- **Constraint:** Cart allows adding items from multiple vendors.
- **Splitting Logic:** On checkout submission (`cart/page.js`), items are grouped by `vendor_id`. A separate order is created for each vendor. The cart is cleared, and success indicators are shown.

---

## 4. Chat Thread Simulation (`ChatContext.js`)
- **Real-Time Simulation:** To simulate buyer-vendor discussions, when a buyer sends a message, a `setTimeout` triggers after 2 seconds containing a random, contextual message from the vendor (e.g. asking for location or quoting SafeBoda rates).
- **Status Updates Integration:** When a vendor updates order status in the chat thread, a system message (prefixed with `📢`) is posted to notify the buyer and update the order state.
