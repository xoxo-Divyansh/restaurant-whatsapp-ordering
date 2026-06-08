# Data Model

## Overview

The initial MVP should use TypeScript-style static data models. These models should be simple enough for static files but structured enough to migrate into MongoDB, Supabase, or another database later.

## Restaurant

```ts
type Restaurant = {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  city: string;
  googleMapUrl: string;
  openingHours: OpeningHour[];
  socialLinks?: SocialLinks;
  logo?: string;
  brandColors?: {
    primary: string;
    secondary: string;
    accent?: string;
  };
};
```

## OpeningHour

```ts
type OpeningHour = {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
};
```

## SocialLinks

```ts
type SocialLinks = {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  website?: string;
};
```

## MenuCategory

```ts
type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  displayOrder: number;
  active: boolean;
};
```

## MenuItem

```ts
type MenuItem = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  type: "veg" | "non-veg" | "egg" | "other";
  description: string;
  image?: string;
  available: boolean;
  popular: boolean;
  spiceLevel?: "mild" | "medium" | "hot";
  tags?: string[];
};
```

## Offer

```ts
type Offer = {
  id: string;
  title: string;
  description: string;
  price?: number;
  originalPrice?: number;
  image?: string;
  active: boolean;
  validUntil?: string;
  itemIds?: string[];
};
```

## CartItem

```ts
type CartItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
};
```

## CustomerOrderDetails

```ts
type CustomerOrderDetails = {
  name: string;
  address: string;
  paymentMethod?: "cash" | "upi" | "card" | "other";
  note?: string;
};
```

## PackageConfig

```ts
type PackageKey = "starter" | "growth" | "premium";

type PackageConfig = {
  key: PackageKey;
  label: string;
  features: {
    cart: boolean;
    admin: boolean;
    search: boolean;
    offers: boolean;
    itemLevelWhatsApp: boolean;
    customerDetails: boolean;
    enquiryStorage: boolean;
    analytics: boolean;
  };
};
```

## Data Rules

- Menu item `id` should remain stable.
- Slugs should be URL-safe.
- Unavailable items should render visually but should not be orderable.
- Prices should be stored as numbers in INR.
- WhatsApp messages should calculate totals from cart state, not from text.
- Premium database fields can extend these models later.

