# Specification

## Summary
**Goal:** Build a full professional café website for "Arabian Delight Juice" with an Arabian luxury theme, interactive menu, shopping cart, authentication, payments, order tracking, loyalty rewards, and table reservations.

**Planned changes:**

### Visual Theme & Layout
- Apply Arabian luxury theme site-wide: deep jewel-toned palette (gold #C9A84C, deep maroon/burgundy, warm ivory, near-black), Arabic geometric pattern accents, elegant serif/display typography, shimmer/glow hover effects
- Hero section with restaurant name, tagline "Every Order in 15 Minutes", location "Korutla, Telangana", rating "4.2 ⭐ (65 reviews)", price range "₹200–₹400", and Dine-in/Takeaway/No-contact Delivery badges
- Sticky top navigation bar with logo, links (Home, Menu, Special Offers, Order Tracking, Loyalty Rewards, Table Reservation), cart icon with live item count badge, and mobile hamburger menu
- Footer with Instagram links (@arabiandelightjuice, @rahil_yafai_muzammil), location, hours, service options, tagline, and quick nav links

### Menu
- Interactive menu page with 14 category tabs: Fresh Juices, Ice Creams, Milk Shakes, Mojito Mocktails, Special Milkshakes, Special Kunafa Treats, Falooda, Brownies, Specials, Fruit Salads, Veg Starters, Veg Chinese Main, Non-Veg Starters, Non-Veg Chinese
- Each item card: item name, item number, price in ₹, food photo, Add to Cart button
- Selectable add-ons (+₹30 With Ice Cream, +₹30 With Dry Fruits, +₹40 Extra Malai) on applicable items

### Backend (Motoko — single main.mo)
- Stable menu catalog with all 136+ items; query methods: `getMenuItems()`, `getMenuItemsByCategory(category)`
- Order management: `placeOrder()`, `getOrdersByUser()`, `updateOrderStatus()`; order fields include orderId, userId, items, totalAmount, status (Confirmed/Preparing/Ready/Delivered), createdAt, optional tableNumber
- Loyalty rewards: stable HashMap per Principal; `getUserPoints()`, `addPoints()` (auto after order, 1 point/₹10), `redeemPoints()` (min 50 points, 1 point = ₹1 discount)
- Table reservation: `makeReservation()`, `getReservationsByUser()`, `cancelReservation()`; fields: reservationId, userId, date, time, partySize, name, phone, status (Pending/Confirmed/Cancelled)

### Shopping Cart
- React context-based cart with add, quantity adjust, remove, and add-on selection
- Slide-out cart drawer showing items, subtotals, total in ₹
- Cart persisted in localStorage

### Authentication
- Internet Identity sign-in/sign-out via navbar button
- Authenticated state shows user principal-derived name
- Order placement, Order Tracking, Loyalty Rewards, and Table Reservation are gated behind authentication

### Payment
- Checkout summary page showing order items and total
- "Pay with Razorpay" button opens Razorpay modal (test mode, JS SDK via script tag)
- On payment success, order is stored in backend with status "Confirmed" and confirmation screen with order ID is shown

### Order Tracking Page
- Authenticated users see all their orders with order ID, date/time, items, total
- Visual 4-stage status stepper (Confirmed → Preparing → Ready → Delivered) with current stage highlighted

### Loyalty Rewards Page
- Displays points balance and ₹ equivalent value
- Progress bar toward 50-point milestone
- "Redeem Points" button (active ≥ 50 points) applies discount at checkout

### Table Reservation Page
- Form: name, phone, date picker, time slot dropdown (11:00 AM–10:00 PM in 30-min increments), party size (1–20)
- Confirmation shown after submission with reservation ID
- User's existing reservations listed with status and Cancel option for Pending/Confirmed

### Special Offers
- Home page section and dedicated Offers page with 4+ hardcoded promotional offer cards
- Each card: title, description, validity, "Grab Offer" button that navigates to menu with relevant category filter

### Images
- All generated images served from `/assets/generated/`; hero background, logo emblem in navbar/footer, per-category food photos on menu cards

**User-visible outcome:** Users can browse the full Arabian Delight Juice menu with food photos, add items to a persistent cart with add-ons, sign in via Internet Identity, place and pay for orders via Razorpay, track order status, earn and redeem loyalty points, make table reservations, and view special offers — all within a consistent Arabian luxury visual theme.
