# MVP Scope

## Initial MVP Target

The initial MVP should be the Growth Variant: Smart Menu + WhatsApp Cart System.

The MVP should generate WhatsApp order requests/enquiries. It should not treat a submitted WhatsApp message as an automatically confirmed order.

## Why Growth First

Starter is useful but too basic for a strong portfolio or client demo. Premium is powerful but heavier because it requires backend, auth, admin screens, database, image handling, and security decisions.

Growth is the sweet spot:

- Demonstrates clear business value.
- Shows practical UI/UX.
- Includes React/Next.js cart logic.
- Keeps implementation frontend-first.
- Converts visitors into WhatsApp enquiries.
- Leaves a clean path for Premium later.

## MVP Must Include

| Area | Requirement |
| --- | --- |
| Landing | Home page with restaurant hero section |
| Branding | Restaurant name, tagline, description, and visual identity |
| Highlights | Popular dishes section |
| Menu | Category-wise menu rendering |
| Discovery | Search and category filtering |
| Cards | Food item cards with name, description, price, type, image, and availability |
| Cart | Add to cart, remove item, quantity controls |
| Pricing | Total price calculation |
| Checkout | WhatsApp checkout message generation |
| Customer Fields | Name, address, and payment note/method |
| Offers | Offers/combo section |
| Contact | Phone, WhatsApp, address, opening hours |
| Location | Google Map embed/link |
| Responsive | Mobile-first responsive layout |
| SEO | Basic metadata and page structure |
| Deployment | Vercel-ready project structure |

## MVP Should Exclude

- Admin dashboard
- Database
- Online payment
- Delivery tracking
- User login
- Order storage
- Multi-branch management
- Inventory management
- Kitchen dashboard
- POS integration
- Automated order confirmation

## MVP Data Strategy

Use static TypeScript data files initially:

- `data/menu.ts`
- `data/restaurant.ts`
- `data/offers.ts`

This keeps the first build fast, reliable, and demo-ready while still allowing future migration to database-backed Premium features.

## MVP Completion Criteria

The MVP is complete when:

- A customer can browse the restaurant website on mobile.
- Menu items render from structured data.
- Search and category filters work.
- Cart operations work reliably.
- Cart total is correct.
- Customer details can be entered.
- WhatsApp opens with a formatted, URL-encoded order summary.
- Empty cart and unavailable item states are handled.
- Contact, map, and opening hours are visible.
- The website is ready for a Vercel deployment demo.
