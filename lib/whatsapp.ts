// lib/whatsapp.ts — where the "Book Consultation" and order buttons lead.
// Change the number here and every button follows.
const NUMBER = "237652220880"; // country code first, digits only
const BOOKING_MESSAGE =
  "Hello Kings Life SARL, I would like to book a consultation. When are you available?";

/** Opens WhatsApp with a message ready to send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_BOOKING_URL = whatsappLink(BOOKING_MESSAGE);
