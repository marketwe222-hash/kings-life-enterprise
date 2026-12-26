// lib/whatsapp.ts — where the "Book Consultation" buttons lead.
// Change the number or the message here and every button follows.
const NUMBER = "237652220880"; // country code first, digits only
const MESSAGE =
  "Hello Kings Life SARL, I would like to book a consultation. When are you available?";

export const WHATSAPP_BOOKING_URL = `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`;
