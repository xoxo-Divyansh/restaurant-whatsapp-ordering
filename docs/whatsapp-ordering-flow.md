# WhatsApp Ordering Flow

## Flow Definition

WhatsApp ordering means WhatsApp order enquiry generation. The website should prepare and send a structured request message; the restaurant must manually confirm availability, final price, delivery/pickup timing, and payment.

## Why WhatsApp

WhatsApp is familiar, low-friction, and widely used by local restaurants and customers. It allows the MVP to create order enquiries without building payment, delivery tracking, order storage, or staff dashboards immediately.

## Core Behavior

The website should generate a structured message from selected cart items and customer details, then open WhatsApp using a `wa.me` URL.

## URL Format

```text
https://wa.me/91XXXXXXXXXX?text=ENCODED_MESSAGE
```

Rules:

- Use the restaurant WhatsApp number.
- Include country code.
- Remove spaces, plus signs, brackets, and hyphens from the phone number.
- URL-encode the message using `encodeURIComponent`.

## Message Generation Strategy

Build the message from:

- Restaurant name
- Cart items
- Quantity
- Item line totals
- Overall total
- Customer name
- Address
- Payment method or note
- Manual confirmation request

## Example Generated Message

```text
Hello, I want to place an order:

Restaurant: Zaika Junction

Items:
1. Veg Burger x 2 - ₹160
2. Cold Coffee x 1 - ₹90

Total: ₹250

Customer Details:
Name:
Address:
Payment Method:

Please confirm availability and delivery/pickup time.
```

## Required Customer Fields

For Growth MVP:

- Name
- Address

## Optional Customer Fields

- Payment method
- Delivery/pickup preference
- Notes
- Preferred time

## Checkout Button Rules

- Disable checkout when cart is empty.
- Show a clear error if WhatsApp number is missing.
- Do not include unavailable items.
- Recalculate totals before generating the message.
- Encode the final message before adding it to the URL.

## Edge Cases

### Empty Cart

Do not open WhatsApp. Show a friendly message such as:

```text
Please add at least one item before sending your order.
```

### Unavailable Item

Unavailable items should:

- Show an unavailable label.
- Disable add-to-cart.
- Be excluded from checkout message generation.

### Missing WhatsApp Number

If the restaurant WhatsApp number is missing:

- Hide or disable checkout.
- Show a configuration warning in development.
- Avoid generating invalid links.

### Long Messages

Large carts may create long URLs. Keep message formatting clean and compact. For very large orders, the UI can warn customers to split the order or contact directly.

### Mobile vs Desktop

- On mobile, the link should open WhatsApp app when available.
- On desktop, the link should open WhatsApp Web.
- The same `wa.me` URL works for both in most cases.

## Starter Variant Behavior

Starter may use item-level WhatsApp buttons:

```text
Hello, I want to order Veg Burger.
```

## Growth Variant Behavior

Growth should use cart-based checkout with full order summary.

## Premium Variant Behavior

Premium can optionally store enquiry logs before or after WhatsApp checkout, but WhatsApp should remain the primary customer communication channel.

Even in Premium, a WhatsApp checkout should not be treated as an automatically confirmed order unless a future custom workflow explicitly adds confirmation logic.
