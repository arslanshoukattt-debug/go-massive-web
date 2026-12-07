/* Ways to reach the team, used by the closing call to action, the About
 * page and the Contact page. Change them here and every button follows.
 */
export const WHATSAPP_NUMBER = "17372828666"; // +1 737 282 8666
export const BOOKING_URL = "https://calendly.com/arslan-wmu/growth-audit"; // 30-minute call
export const EMAIL = "info@go-massive.com";

const WHATSAPP_GREETING = "Hi Go Massive, I'd like to talk about growing my brand.";

export const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
export const emailHref = `mailto:${EMAIL}`;
