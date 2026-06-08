export type WhatsAppMessagePlaceholder = {
  restaurantName: string;
  whatsappNumber: string;
};

export function getWhatsAppOrderingDocsPath() {
  return "docs/whatsapp-ordering-flow.md";
}

export function createWhatsAppPlaceholderMessage({
  restaurantName,
}: WhatsAppMessagePlaceholder) {
  return `WhatsApp order enquiry generation for ${restaurantName} will be implemented in a later phase.`;
}

// TODO: Implement encoded wa.me order enquiry generation in Phase 6.
// See docs/whatsapp-ordering-flow.md before adding checkout/cart logic.

