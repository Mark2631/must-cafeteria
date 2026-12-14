# MUST Cafeteria

A student-built demonstration prototype for a potential digital dining service at Meru University of Science and Technology.

## Current demo capabilities

- Seeded sample menus for Student Cafeteria and Premium Dining across breakfast, lunch and supper.
- Search and category filters, cart and order checkout.
- Browser-local demo wallet with simulated top-ups and transaction history.
- M-Pesa simulation that does not connect to Safaricom or move money.
- Order codes, local order history, tracking and management status changes.
- Demo management controls for availability, prices and adding sample menu items.
- Privacy notice and terms & conditions pages.
- Responsive interface and PWA manifest.

## Important prototype boundaries

This version uses browser localStorage only. It has no live database, real user authentication, live M-Pesa/Daraja integration, or server-side order queue. Demo wallet credits have no cash value. Menu items, pricing, sessions and collection points are illustrative and must be confirmed by MUST Catering Services before any live pilot.

The prototype is not an official university service and does not imply university endorsement. The MUST name and emblem are included for demonstration context only; public or operational use requires university authorisation.

## Run locally

Install dependencies with your package manager, then use:

- `npm run dev` for local development
- `npm run lint` for lint checks
- `npm run build` for a production build

## Production work required

Before launch, implement server-side order creation, database-backed menus and inventory, real manager authentication, role-based access control, RLS policies, verified Safaricom Daraja callbacks, payment reconciliation, retention controls, operational support, and an institution-approved privacy notice and terms. Do not rely on browser-side prices, wallet balances or payment success for production transactions.

## Image credits

Food images are sourced from Wikimedia Commons. Pilau by Cmwaura and chapati dinner by Ndungukamau are CC BY-SA 4.0. Githeri Meal and Chapati-1 by safaritravelplus are CC0. See the in-app footer for source links.
