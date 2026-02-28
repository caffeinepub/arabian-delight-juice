# Specification

## Summary
**Goal:** Add a full checkout flow with delivery details, WhatsApp order submission, UPI/COD payment options, and a phone-number-based loyalty points program.

**Planned changes:**
- Add a "Delivery Details" form on the checkout page with Full Name, Phone Number, and Area fields (with placeholder examples like "Near Gandhi Road, Metpally Road"); all fields required before submission
- Wire the Submit button to open WhatsApp (wa.me/918074418521) in a new tab with a pre-filled, human-readable message containing customer info, cart items, totals, and payment method
- Add a "Payment Method" section to checkout with two options: "Pay via UPI" (shows a UPI QR code image) and "Cash on Delivery" (shows a confirmation note); selected method is included in the WhatsApp message
- Add backend stable map storing loyalty points keyed by phone number, with `addLoyaltyPoints(phone, juiceCount)` and `getLoyaltyPoints(phone)` methods, preserved across upgrades
- Add a Loyalty Program section on checkout: after order submission, award 1 point per juice item to the customer's phone number, fetch updated total, and display a highlighted congratulatory message if total reaches 10 or more ("Congratulations! You've earned a free Arabian Delight Special!")
- Serve the UPI QR code as a static asset at `frontend/public/assets/generated/upi-qr.png`

**User-visible outcome:** Customers can fill in delivery details, choose UPI or Cash on Delivery, and submit their order directly to the owner's WhatsApp. They also earn loyalty points per juice purchased, tracked by phone number, and receive a reward message after accumulating 10 points.
