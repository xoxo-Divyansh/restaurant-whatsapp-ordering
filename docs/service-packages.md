# Service Packages

## Package Mindset

This product should be sold as one scalable restaurant website system with three service variants. The variants are business packages, not separate products.

## Package Overview

| Package | Best For | Core Outcome | Technical Complexity | Maintenance Level |
| --- | --- | --- | --- | --- |
| Starter | Small restaurants, dhabas, cafes, food stalls | Professional online menu presence | Low | Low |
| Growth | Restaurants wanting better direct enquiries | Cart-based WhatsApp order flow | Medium | Medium |
| Premium | Serious restaurants, cloud kitchens, cafe chains | Admin-managed website and menu | High | High |

## Feature Comparison

| Feature | Starter | Growth | Premium |
| --- | --- | --- | --- |
| Home page | Yes | Yes | Yes |
| Restaurant branding | Yes | Yes | Yes |
| Category-wise menu | Yes | Yes | Yes |
| Food item cards | Yes | Yes | Yes |
| Item-level WhatsApp button | Yes | Optional | Optional |
| Add to cart | No | Yes | Yes |
| Quantity controls | No | Yes | Yes |
| Cart total calculation | No | Yes | Yes |
| Search food items | No | Yes | Yes |
| Category filter | Basic | Yes | Yes |
| Offers/combo section | Optional | Yes | Yes |
| Customer details fields | No | Yes | Yes |
| Full WhatsApp checkout summary | No | Yes | Yes |
| Admin dashboard | No | No | Yes |
| Menu CRUD | No | No | Yes |
| Category management | No | No | Yes |
| Availability toggle | No | No | Yes |
| Image upload | No | No | Yes |
| Optional enquiry storage | No | No | Optional |
| Basic analytics | No | Optional manual reporting | Optional |
| Database required | No | No initially | Yes |

## Starter Variant

### Purpose

For food businesses that need a simple but professional digital menu and contact presence.

### Features

- Home page
- Menu display
- Category-wise food list
- Food item cards
- WhatsApp order/contact button
- Google Map
- Contact details
- Opening hours
- Mobile responsive design
- Basic SEO

### WhatsApp Behavior

Each menu item can have an `Order on WhatsApp` button with a simple pre-filled message:

```text
Hello, I want to order Veg Burger.
```

### Technical Level

- Static menu data
- No cart
- No admin dashboard
- No database

### Selling Line

“Launch a professional restaurant menu website customers can browse and contact directly on WhatsApp.”

### Suggested Pricing

- One-time: ₹2,999 – ₹5,999
- Maintenance: ₹499/month

## Growth Variant

### Purpose

For restaurants that want a stronger customer experience and more structured WhatsApp order enquiries.

### Features

- Everything in Starter
- Add to cart
- Quantity increase/decrease
- Remove item from cart
- Total price calculation
- Category filter
- Search food item
- Offers/combo section
- Customer name/address/payment note fields
- Full order summary sent to WhatsApp

### Technical Level

- Frontend cart state
- Optional localStorage
- Static menu data initially
- No database required initially
- No admin dashboard required initially

### Selling Line

“Give customers a cart-like ordering experience and receive clean WhatsApp order summaries.”

### Suggested Pricing

- One-time: ₹6,999 – ₹12,999
- Maintenance: ₹799 – ₹1,499/month

## Premium Variant

### Purpose

For serious restaurants, cloud kitchens, and cafe chains that want control over menu, offers, content, and optional enquiry data.

### Features

- Everything in Growth
- Admin login
- Add/edit/delete menu items
- Manage categories
- Update prices
- Mark items available/unavailable
- Manage offers/combo
- Upload/update food images
- Update restaurant details
- Update opening hours
- Optional order enquiry storage
- Basic analytics

### Technical Level

- Backend/database required
- Authentication required
- Protected admin dashboard
- Image upload solution
- Possible MongoDB or Supabase integration

### Selling Line

“Manage your restaurant website, menu, offers, and availability from your own admin dashboard.”

### Suggested Pricing

- One-time: ₹15,000 – ₹35,000+
- Maintenance: ₹1,999 – ₹4,999/month

## Pricing Note

Pricing is a starting suggestion only. Final pricing should be adjusted based on client scope, location, content readiness, number of menu items, image needs, custom requirements, urgency, and maintenance expectations.

