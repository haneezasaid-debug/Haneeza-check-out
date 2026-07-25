# Haneeza Modest Activewear — CLOSERS & Affordance Persuasive Cart Prototype

This repository contains a responsive, interactive web application prototype demonstrating the **CLOSERS** persuasion framework alongside **Affordance** principles on a single e-commerce **Shopping Cart Page** for **Haneeza**, a modest swimwear and activewear brand.

---

## 🛍️ Baseline Product Context
- **Brand:** Haneeza (Modest Swimwear & Activewear)
- **Product:** Hera Dress Top, Size XS, $72.00
- **Free Shipping Threshold:** $150.00 ($78.00 remaining for single quantity)

---

## 🧠 Persuasive Framework Matrix (CLOSERS + Affordance)

| Letter / Principle | Persuasive Category | Applied Cart Element in "AFTER" State | BEFORE State vs. AFTER State | Psychological Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| **[L]** | **Loss Avoidance** | **Live Shipping Progress Bar** | *Before:* No threshold feedback.<br>*After:* "Add $78.00 more for FREE shipping" with filling percentage bar. | **Loss Aversion:** Non-loss (avoiding a $12 shipping fee) is weighted ~2x more heavily than equivalent gain; naming remaining amount increases cart additions. |
| **[O]** | **Own Identity** | **Header Values Statement** | *Before:* "Your Shopping Cart".<br>*After:* "Join 1,000+ women moving in faith and comfort". | **Social Identity Theory:** People prioritize purchases that reinforce self-concept and shared faith/modesty values. |
| **[R]** | **Recognition** | **Student & Peer Trust Strip** | *Before:* No customer validation.<br>*After:* "★ Loved by 1,000+ students & active women • 4.9/5 Rating". | **Social Proof:** Peer validation ("students & active women") reduces cognitive hesitation and purchase risk under uncertainty. |
| **[S]** | **Status** | **VIP Rewards Loyalty Badge** | *Before:* Plain pricing summary.<br>*After:* "VIP Activewear Circle • Earn 72 Haneeza Points on this order". | **Gamification & Status Drive:** Transforming expenditure into points/status triggers dopamine and elevates transaction value. |
| **[S]** | **Stickiness** | **Post-Order Referral Callout** | *Before:* Single transactional checkout.<br>*After:* "Refer a friend after this order and earn store credit". | **Reciprocal Habit Formation:** Introducing forward-looking incentives builds brand retention loops prior to final payment. |
| **[E]** | **Emotion** | **Reassurance Micro-line** | *Before:* Stark button with no warmth.<br>*After:* "You're going to love this one. Crafted with soft performance stretch." | **Affective Priming & Peak-End Rule:** Positive emotional touchpoints right before final commitment mitigate buyer's remorse. |
| **[C]** | **Convenience** | **Quantity Stepper & 1-Click Promo** | *Before:* Manual text input & multi-step coupon.<br>*After:* Tactile +/- stepper & 1-click `HANEEZA10` promo code chip. | **Processing Fluency:** Minimizing physical and mental effort lowers cognitive friction and speeds up conversion velocity. |
| **[A]** | **Affordance** | **Primary CTA Dominance** | *Before:* Flat grey button competing with remove links.<br>*After:* Dominant Haneeza Teal (`#21B8C9`) button with shadow and lock icon; secondary remove/promo links are muted text. | **Visual Hierarchy & Signifiers:** Visual dominance signals path of least resistance, guiding the eye directly to the primary desired action. |

---

## 🎓 Features & Interactive Controls

1. **BEFORE / AFTER / Side-by-Side Toggle:**
   - Compare the default bare-bones cart against the persuasive CLOSERS redesign in real time.
2. **Lecture Mode (ON/OFF):**
   - Displays numbered badges (`[L1]` through `[A8]`) overlaid directly next to redesigned elements.
   - Clicking any badge opens the **Lecture Mode Sidebar**, detailing psychological mechanisms, before/after contrasts, and design rationale.
3. **Interactive Quantity Stepper ($72 / $144 / $216):**
   - Adjust quantity to see the **Loss Avoidance Shipping Bar** dynamically fill and celebrate when the $150 free shipping threshold is unlocked!
4. **1-Click Promo Code Application:**
   - Toggle the `HANEEZA10` discount code to test price recalculations and convenience.
5. **Full In-App Framework Guide:**
   - Includes a built-in modal summarizing the full case study for academic presentations.

---

## 🚀 Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (Haneeza Teal `#21B8C9` accent palette)
- **Icons:** Lucide React
