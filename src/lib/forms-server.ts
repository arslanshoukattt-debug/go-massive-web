/* Server helpers shared by the site's form routes: the hCaptcha check and
 * the HubSpot form submission.
 *
 * Settings (Vercel environment variables):
 *   HCAPTCHA_SECRET    - from the hCaptcha dashboard (required)
 *   HUBSPOT_PORTAL_ID  - optional, defaults to Go Massive's portal
 */
export const PORTAL_ID = process.env.HUBSPOT_PORTAL_ID || "247020931";
export const AUDIT_FORM_ID = "00676a9a-1f88-4c56-8e4b-ef58ee7c2517";
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function clean(v: unknown, max: number) {
  return String(v ?? "").trim().slice(0, max);
}

/* true when hCaptcha confirms the token; null when no secret is set. */
export async function verifyHCaptcha(token: string): Promise<boolean | null> {
  const secret = process.env.HCAPTCHA_SECRET;
  if (!secret) return null;
  if (!token) return false;
  const check = await fetch("https://api.hcaptcha.com/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  }).then((r) => r.json()).catch(() => null);
  return Boolean(check?.success);
}

type Field = { objectTypeId: string; name: string; value: string };

export async function submitToHubSpot(
  formId: string,
  fields: Field[],
  context: { pageUri?: string; pageName: string; hutk?: string },
  legalConsentOptions?: unknown,
) {
  const send = (withConsent: boolean) =>
    fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${formId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: fields.filter((f) => f.value),
        context: { pageUri: context.pageUri || undefined, pageName: context.pageName, hutk: context.hutk || undefined },
        ...(withConsent && legalConsentOptions ? { legalConsentOptions } : {}),
      }),
    }).catch(() => null);

  let res = await send(true);
  // If HubSpot rejects the consent block (form settings changed), keep the lead anyway.
  if (res && res.status === 400 && legalConsentOptions) {
    console.error("HubSpot rejected the consent options, retrying without them:", await res.text().catch(() => ""));
    res = await send(false);
  }
  if (!res?.ok) {
    console.error("HubSpot rejected the submission", formId, res?.status, await res?.text().catch(() => ""));
    return false;
  }
  return true;
}
