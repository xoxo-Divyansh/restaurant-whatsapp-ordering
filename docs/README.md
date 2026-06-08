# Documentation Index

## Project

Restaurant WhatsApp Ordering System

## Current Project Status

Documentation foundation created. The initial implementation target is the Growth Variant MVP.

Mindset:

```text
One product. Three sellable variants. Growth MVP first. Premium admin later.
```

## Recommended Reading Order

1. [Product Requirements](product-requirements.md)
2. [Service Packages](service-packages.md)
3. [MVP Scope](mvp-scope.md)
4. [User Flows](user-flows.md)
5. [Technical Architecture](technical-architecture.md)
6. [Data Model](data-model.md)
7. [WhatsApp Ordering Flow](whatsapp-ordering-flow.md)
8. [Admin System Scope](admin-system-scope.md)
9. [Implementation Roadmap](implementation-roadmap.md)
10. [Client Delivery Checklist](client-delivery-checklist.md)
11. [Maintenance Model](maintenance-model.md)

## Document Guide

| File | Purpose |
| --- | --- |
| [Product Requirements](product-requirements.md) | Defines one scalable product, users, goals, promise, and success criteria |
| [Service Packages](service-packages.md) | Defines Starter, Growth, and Premium packages with pricing and feature comparison |
| [MVP Scope](mvp-scope.md) | Defines Growth Variant MVP inclusions and exclusions |
| [User Flows](user-flows.md) | Documents customer, cart, WhatsApp enquiry, contact, and future admin flows |
| [Technical Architecture](technical-architecture.md) | Explains frontend-first one-codebase architecture, static MVP data, and future backend path |
| [Data Model](data-model.md) | Defines TypeScript-style models for restaurant, menu, cart, offers, and packages |
| [WhatsApp Ordering Flow](whatsapp-ordering-flow.md) | Documents WhatsApp enquiry generation, URL format, validation, and edge cases |
| [Admin System Scope](admin-system-scope.md) | Defines Premium-only future admin scope and security considerations |
| [Implementation Roadmap](implementation-roadmap.md) | Breaks the build into phases from docs to Premium upgrade |
| [Client Delivery Checklist](client-delivery-checklist.md) | Provides client intake, testing, delivery, and walkthrough checklist |
| [Maintenance Model](maintenance-model.md) | Defines maintenance packages, boundaries, pricing, and communication process |

## Consistency Rules

- This is one scalable product with three sellable variants.
- Starter is the basic digital menu website.
- Growth is the initial MVP and includes cart-based WhatsApp enquiry flow.
- Premium is the future admin/dashboard/database upgrade.
- WhatsApp checkout creates an order request, not an automatic confirmed order.
- MVP architecture stays frontend-first with static data.

## Initial Target

Build the Growth Variant:

- Restaurant landing page
- Category-wise menu
- Search/filter
- Add to cart
- Quantity controls
- Customer details fields
- WhatsApp checkout message
- Contact/location section
- Mobile responsive layout
- Basic SEO

## Future Target

Build the Premium Admin System only after the Growth MVP is stable or a client requires it:

- Admin auth
- Menu CRUD
- Category management
- Offer management
- Image uploads
- Restaurant profile settings
- Optional enquiry logging
- Basic analytics

## Next Recommended Step

Create the Phase 1 project setup prompt using `implementation-roadmap.md`, `technical-architecture.md`, and `mvp-scope.md` as the main inputs.
