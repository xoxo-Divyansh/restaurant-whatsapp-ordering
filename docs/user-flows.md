# User Flows

## Customer Browsing Flow

```text
Customer opens website
→ views restaurant hero and branding
→ checks popular dishes/offers
→ scrolls to menu
→ browses categories
→ views contact/location details
```

## Menu Selection Flow

```text
Customer opens menu
→ selects category or uses search
→ views matching food items
→ checks item price, type, description, and availability
→ adds desired item to cart
```

## Cart Flow

```text
Customer adds item
→ cart count updates
→ customer opens cart summary
→ increases/decreases quantity
→ removes items if needed
→ total price recalculates
```

## WhatsApp Checkout Flow

```text
Customer opens website
→ views restaurant info
→ browses menu
→ filters/searches items
→ adds items to cart
→ updates quantity
→ enters name/address/payment note
→ clicks Send Order on WhatsApp
→ WhatsApp opens with formatted order summary
→ restaurant receives an order enquiry
→ restaurant confirms availability, price, delivery/pickup, and payment manually
```

## Contact and Location Flow

```text
Customer needs more information
→ views contact section
→ taps phone or WhatsApp button
→ checks opening hours
→ opens Google Map link/embed
→ visits, calls, or sends enquiry
```

## Starter Variant Flow

```text
Customer opens website
→ browses menu
→ clicks item-level Order on WhatsApp
→ WhatsApp opens with simple pre-filled item enquiry
```

## Growth Variant Flow

```text
Customer opens website
→ builds cart
→ enters order details
→ sends full order summary to WhatsApp
→ restaurant confirms availability, delivery/pickup, and payment manually
```

## Future Admin Flow

```text
Admin logs in
→ views dashboard
→ manages categories/menu/offers
→ updates availability and prices
→ updates restaurant profile
→ optionally reviews enquiry stats
```

## Flow Rules

- Customers should never need to log in for the MVP.
- WhatsApp checkout should be one clear enquiry action.
- The restaurant manually confirms every order request.
- A WhatsApp message should not be treated as automatic order confirmation.
- If the cart is empty, checkout should be blocked.
- If an item is unavailable, it should not be added to the cart.
