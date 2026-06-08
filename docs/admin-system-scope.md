# Admin System Scope

## Positioning

The admin system is a future Premium upgrade. It should not block the Growth MVP.

The first build should prove the customer-facing restaurant ordering experience. Admin can be added later when a paying client needs control over menu, prices, offers, images, and restaurant details.

For the Growth MVP, do not add admin routes, dashboards, database setup, authentication, image upload infrastructure, or enquiry storage.

## Premium Admin Goals

- Let restaurant owners or staff update website content without developer help.
- Keep menu, pricing, and availability current.
- Support richer maintenance plans.
- Enable premium pricing through client control and operational convenience.

## Admin Features

| Feature | Description |
| --- | --- |
| Admin auth | Secure login for restaurant owner/staff |
| Dashboard overview | Quick summary of menu items, offers, and optional enquiries |
| Menu CRUD | Add, edit, delete menu items |
| Category management | Create, rename, sort, activate/deactivate categories |
| Offer management | Add and manage combo/offers |
| Availability toggle | Mark food items available/unavailable |
| Restaurant profile settings | Update name, contact, address, map, opening hours |
| Image management | Upload/update food and brand images |
| Optional enquiry logging | Store WhatsApp checkout attempts or enquiries |
| Basic analytics | Enquiry count, popular items, checkout clicks |

## Security Considerations

- Use protected admin routes.
- Require authentication.
- Validate all admin inputs.
- Restrict image upload types and sizes.
- Store secrets in environment variables.
- Avoid exposing admin-only data on public pages.
- Add role-based access later if multiple staff accounts are needed.

## Possible Tech Choices

| Need | Possible Option |
| --- | --- |
| Database | Supabase, MongoDB, PostgreSQL |
| Authentication | Supabase Auth, NextAuth/Auth.js, Clerk |
| Image Upload | Supabase Storage, Cloudinary, UploadThing |
| Analytics | Custom event table, Vercel Analytics, simple database counters |

## What Admin Should Not Include Initially

- Full POS system
- Inventory management
- Kitchen display system
- Delivery rider tracking
- Multi-branch control
- Complex staff permissions
- Payment reconciliation
- Accounting reports

## Upgrade Trigger

Build Premium admin when:

- A client needs frequent menu/price updates.
- A client wants to manage offers independently.
- Multiple restaurants request the same admin capability.
- Maintenance work becomes repetitive enough to justify self-service tools.
