# 🗺️ Routing & Navigation Map — Standard Operating Procedure (SOP)

> **File Paths:** `src/app/`
> **Purpose:** Document Next.js routing, roles permission, and layout map.

---

## 🗺️ Page Routes Map

| Path | View Role | Description |
|------|-----------|-------------|
| `/` | Guest / Buyer | Hero banner, category grid, featured products |
| `/browse` | Guest / Buyer | Search and filters sidebar, active listing cards |
| `/product/[id]` | Guest / Buyer | Image gallery, specs grid, vendor bio, Add-to-Cart / Chat |
| `/vendor/[id]` | Guest / Buyer | Vendor storefront, active items tab, client reviews tab |
| `/wishlist` | Buyer | saved products grid |
| `/cart` | Buyer | Shopping cart, checkout inputs, split orders submission |
| `/orders` | Buyer | Order history, status tags, item reviews posting |
| `/messages` | Buyer / Vendor | Chats list (inbox) showing snippets & unread dots |
| `/messages/[id]` | Buyer / Vendor | Live chat stream, MM instructions (buyer), Status panel (vendor) |
| `/auth/login` | Guest | Login form (tabs for WhatsApp OTP and Email) |
| `/auth/register` | Guest | Register form (role toggle, vendor shop inputs) |
| `/vendor/dashboard`| Vendor | Earnings, items count, pending orders queue, quick links |
| `/vendor/listings` | Vendor | Inventory manager with edit/delete actions |
| `/vendor/listings/new`| Vendor | New product listing form (category, specs, up to 7 image links) |
| `/vendor/listings/[id]`| Vendor | Edit product listing form |
| `/vendor/orders` | Vendor | Pending/Delivered incoming queues, Status toggles, Chat link |
| `/vendor/profile` | Vendor | Edit shop storefront name, location, avatar link, bio |
| `/vendor/messages` | Vendor | Maps directly to main messages inbox |

---

## 🔒 Access Controls & Redirection Rules

Since this is a client-side mock system, role enforcement is managed inside components by inspecting `isBuyer` and `isVendor` properties from `useAuth()`:

1. **Vendor Area Protection:**
   - If a buyer or guest attempts to load any path prefixing `/vendor/` (e.g. `/vendor/dashboard`), they are shown an "Access Denied" page with a CTA to return to the home screen.
2. **Buyer Area Protection:**
   - If a vendor attempts to load buyer-only pages (like `/cart` or `/wishlist`), they are shown a friendly notification or redirect option.
3. **Guest Actions Redirection:**
   - Guests can browse (`/`, `/browse`, `/product/[id]`, `/vendor/[id]`) but if they click "Add to Cart", "Wishlist", or "Chat", they are redirected to `/auth/login`.
4. **Header Navigation:**
   - The global header dynamically hides/shows menu items based on the active role and includes a dropdown at all times allowing the user to swap roles instantly.
