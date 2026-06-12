# 🔍 findings.md — Research & Discoveries Log
> **Protocol:** B.L.A.S.T. | **Phase:** Ongoing
> **Last Updated:** 2026-06-10

---

## 📌 Summary
> This file captures all research findings, discovered constraints, API quirks,
> third-party limitations, and architectural insights as the project evolves.

---

## 🧠 Discovery Session — Phase 1 (Blueprint)

### Status: ✅ ALL DISCOVERY QUESTIONS ANSWERED — Blueprint Ready

The 5 Blueprint Discovery Questions have been posed. Findings will be populated
once the user provides their answers.

| Question               | Status       | Answer |
|------------------------|--------------|--------|
| North Star (Goal)      | ✅ Answered  | Thrifting marketplace web app — buyers order, vendors sell second-hand clothes from Kikuubo market, Uganda |
| Integrations           | ✅ Answered  | WhatsApp, Supabase, Safeboda Uganda, Vercel (+ more TBD) |
| Source of Truth        | ✅ Answered  | User input (buyers and vendors) |
| Delivery Payload       | ✅ Answered  | Chrome browser website, hosted on Vercel |
| Behavioral Rules       | ✅ Answered  | Always ask clarifying questions; do not assume business logic |

---

## 🌐 External Research

> To be populated during Phase 1 Research step (GitHub repos, docs, APIs).

### ⚠️ Key Open Questions — Round 2 (ALL ANSWERED ✅)

| # | Question | Answer |
|---|----------|--------|
| 1 | Authentication method? | Phone OTP (WhatsApp) + Email/Password + Google Sign-In. First+Last name required. |
| 2 | Payment methods? | MTN Mobile Money + Airtel Money + Cash on Delivery |
| 3 | Safeboda API? | No API — simulate for now, manual fallback, may remove later |
| 4 | Vendor approval? | Admin must approve before vendor can list |
| 5 | Condition grades? | New / Like New / Good / Fair |
| 6 | Commission model? | Free — no platform cut |
| 7 | Delivery zone? | All of Uganda |
| 8 | In-app chat? | Yes — buyers can message vendors inside the app |
| 9 | Language? | English only |
| 10 | Admin dashboard? | ⚠️ Undecided — user unsure; recommend one and confirm |

### ✅ Key Open Questions — Round 3 (ALL ANSWERED)

| # | Question | Answer |
|---|----------|--------|
| 1 | Clothing categories? | **All possible clothing items** — comprehensive list (see schema in gemini.md) |
| 2 | Max photos per listing? | **7 photos max** per listing |
| 3 | Who pays delivery fee? | **Buyer pays** — shown separately at checkout |
| 4 | Payment gateway? | **No third-party gateway** — MTN Mobile Money, Airtel Money, Cash on Delivery only |
| 5 | WhatsApp triggers? | **Auth only** — WhatsApp OTP used exclusively for account creation / sign-in |
| 6 | Order cancellation? | **No cancellations** — orders cannot be cancelled (v1) |
| 7 | Vendor shop/profile pages? | **Yes** — vendors have a public profile page with all their listings |
| 8 | Reviews/ratings? | **Yes** — buyers can rate/review vendors or items |
| 9 | Admin panel? | **No** — no admin panel for now |
| 10 | Wishlist / save items? | **Yes** — buyers can wishlist items |

### Relevant GitHub Repositories
> None identified yet — research pending Discovery answers.

### Reference Documentation
> None identified yet.

### Known Constraints & Gotchas
> None identified yet.

---

## 🗓️ Findings Log (Chronological)

| Date       | Source         | Finding                                         |
|------------|----------------|-------------------------------------------------|
| 2026-06-07 | Protocol 0     | Project initialized. Workspace was empty.       |
| 2026-06-07 | User context   | Previous project exists at `c:\Users\Noella\Desktop\new app` with HTML/JS structure + existing `gemini.md` and `claude.md` — may be a related or reference project. |
