# Technical Architecture

## Architecture Mindset

Build one codebase that can support multiple restaurant website variants through configuration, data, and feature flags.

The initial MVP should avoid unnecessary backend complexity. Start with static data and frontend cart logic. Keep the architecture clean so database, auth, admin, and image uploads can be added later.

For the Growth MVP, WhatsApp checkout should be treated as an order enquiry flow. The app generates the message; the restaurant manually confirms the order outside the website.

## Recommended Stack

- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Static menu data initially
- WhatsApp `wa.me` integration
- Optional localStorage for cart persistence
- Vercel deployment
- Future Premium: MongoDB or Supabase, authentication, admin dashboard, image upload

## Suggested Folder Structure

```text
src/
  app/
    page.tsx
    menu/
    contact/
    admin/
  components/
    layout/
    sections/
    menu/
    cart/
    ui/
  data/
    menu.ts
    restaurant.ts
    offers.ts
  lib/
    whatsapp.ts
    formatPrice.ts
    packageConfig.ts
  types/
    menu.ts
    restaurant.ts
    cart.ts
  config/
    packages.ts
```

## App Layer

The app layer should define routes, metadata, and page composition.

Initial pages:

- Home page
- Menu section/page
- Contact section/page

Future pages:

- Admin login
- Admin dashboard
- Menu management
- Offer management
- Restaurant settings

These future admin pages belong to the Premium variant and should not be implemented during the Growth MVP.

## Components Layer

Components should be reusable and variant-aware where needed.

Recommended component groups:

- Layout components: header, footer, mobile navigation.
- Section components: hero, popular dishes, offers, contact, map.
- Menu components: category filter, search input, menu grid, menu item card.
- Cart components: cart button, cart drawer/summary, quantity controls, checkout form.
- UI components: buttons, badges, cards, inputs.

## Data Layer

The Growth MVP should use static TypeScript data files.

Benefits:

- Faster implementation.
- No backend setup.
- Easier client demos.
- Cleaner learning curve.
- Easy future migration to database models.

## Lib/Utilities Layer

Utilities should keep business logic away from UI components.

Recommended utilities:

- `whatsapp.ts`: build WhatsApp URLs and encoded order messages.
- `formatPrice.ts`: format INR prices consistently.
- `packageConfig.ts`: read enabled features for selected package.

## Types Layer

Types should define reusable domain models:

- Restaurant
- MenuItem
- MenuCategory
- Offer
- CartItem
- CustomerOrderDetails
- PackageConfig

## Config/Package Layer

Use package configuration so the same codebase can support Starter, Growth, and Premium.

```ts
const packageConfig = {
  starter: {
    cart: false,
    admin: false,
    search: false,
    offers: true,
  },
  growth: {
    cart: true,
    admin: false,
    search: true,
    offers: true,
  },
  premium: {
    cart: true,
    admin: true,
    search: true,
    offers: true,
  },
};
```

## Cart State Management

The Growth MVP can use React state or a lightweight custom hook.

Cart should support:

- Add item
- Increase quantity
- Decrease quantity
- Remove item
- Clear cart
- Calculate subtotal/total
- Optional localStorage persistence

## WhatsApp Message Generation

WhatsApp checkout should be generated from cart data and customer details.

The message should include:

- Greeting
- Restaurant name
- Numbered item summary
- Quantity
- Line total
- Total price
- Customer name
- Address
- Payment method or note
- Confirmation request

## Deployment Approach

The project should be Vercel-ready:

- Environment variables should be documented.
- Static data should work without backend services.
- Premium-only backend features should not be required for MVP deployment.

## Environment Variables

Possible environment values:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_RESTAURANT_WHATSAPP_NUMBER`
- Future: database URL
- Future: auth secret
- Future: image storage keys

## Future Backend/Admin Extension

Premium can add:

- API routes or server actions.
- Database-backed menu data.
- Authentication.
- Protected admin routes.
- Image upload service.
- Enquiry logging.
- Analytics.

The admin system should be an upgrade path, not a blocker for the Growth MVP.
