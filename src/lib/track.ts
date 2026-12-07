// Sends a GA4 event when gtag is on the page (it is skipped on /admin).
// generate_lead is a GA4 recommended event: mark it as a key event in
// GA4 (Admin > Events) so leads count as conversions.
type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}
