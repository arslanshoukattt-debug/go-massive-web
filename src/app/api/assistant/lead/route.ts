/* "Leave your details" from the website chat: checks the hCaptcha token,
 * then submits the visitor's details to HubSpot.
 *
 * Settings (Vercel environment variables):
 *   HCAPTCHA_SECRET        - from the hCaptcha dashboard (required)
 *   HUBSPOT_CHAT_FORM_ID   - a HubSpot form with First name, Email and
 *                            Message fields; falls back to the growth audit
 *                            form, which then receives the name and email only.
 */
const PORTAL_ID = process.env.HUBSPOT_PORTAL_ID || "247020931";
const AUDIT_FORM_ID = "00676a9a-1f88-4c56-8e4b-ef58ee7c2517";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const secret = process.env.HCAPTCHA_SECRET;
  if (!secret) return Response.json({ error: "unavailable" }, { status: 503 });

  let name = "", email = "", message = "", token = "", page = "";
  try {
    const body = await req.json();
    name = String(body?.name ?? "").trim().slice(0, 120);
    email = String(body?.email ?? "").trim().slice(0, 200);
    message = String(body?.message ?? "").trim().slice(0, 2000);
    token = String(body?.token ?? "");
    page = String(body?.page ?? "").slice(0, 300);
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (!name || !EMAIL_RE.test(email) || !token) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const check = await fetch("https://api.hcaptcha.com/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  }).then((r) => r.json()).catch(() => null);
  if (!check?.success) return Response.json({ error: "captcha" }, { status: 400 });

  const chatForm = process.env.HUBSPOT_CHAT_FORM_ID;
  const fields = [
    { objectTypeId: "0-1", name: "firstname", value: name },
    { objectTypeId: "0-1", name: "email", value: email },
    ...(chatForm && message ? [{ objectTypeId: "0-1", name: "message", value: message }] : []),
  ];
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${chatForm || AUDIT_FORM_ID}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields, context: { pageUri: page || undefined, pageName: "Website chat" } }),
    },
  ).catch(() => null);
  if (!res?.ok) {
    console.error("assistant lead: HubSpot rejected the submission", res?.status, await res?.text().catch(() => ""));
    return Response.json({ error: "failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
