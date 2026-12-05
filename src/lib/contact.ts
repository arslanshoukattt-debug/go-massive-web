/* Ways to reach the team, used by the closing call to action, the About
 * page and the Contact page. Change them here and every button follows.
 *
 * TODO before going live: replace the two placeholders below with the real
 * WhatsApp number (digits only, with country code) and booking link. */
export const WHATSAPP_NUMBER = "10000000000";
export const BOOKING_URL = "https://calendly.com/go-massive/20min";
export const EMAIL = "info@go-massive.com";

const WHATSAPP_GREETING = "Hi Go Massive, I'd like to talk about growing my brand.";

export const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
export const emailHref = `mailto:${EMAIL}`;
