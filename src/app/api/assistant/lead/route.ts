/* "Leave your details" from the website chat: checks the hCaptcha token,
 * then submits the visitor's details to HubSpot.
 *
 * Settings (Vercel environment variables):
 *   HCAPTCHA_SECRET        - from the hCaptcha dashboard (required)
 *   HUBSPOT_CHAT_FORM_ID   - a HubSpot form with First name, Email and
 *                            Message fields; falls back to the growth audit
 *                            form, which then receives the name and email only.
 */
import { AUDIT_FORM_ID, EMAIL_RE, clean, submitToHubSpot, verifyHCaptcha } from "../../../../lib/forms-server";

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "bad_request" }, { status: 400 }); }

  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  const message = clean(b.message, 2000);
  if (!name || !EMAIL_RE.test(email)) return Response.json({ error: "invalid" }, { status: 400 });

  const human = await verifyHCaptcha(clean(b.token, 5000));
  if (human === null) return Response.json({ error: "unavailable" }, { status: 503 });
  if (!human) return Response.json({ error: "captcha" }, { status: 400 });

  const chatForm = process.env.HUBSPOT_CHAT_FORM_ID;
  const ok = await submitToHubSpot(
    chatForm || AUDIT_FORM_ID,
    [
      { objectTypeId: "0-1", name: "firstname", value: name },
      { objectTypeId: "0-1", name: "email", value: email },
      ...(chatForm ? [{ objectTypeId: "0-1", name: "message", value: message }] : []),
    ],
    { pageUri: clean(b.page, 300), pageName: "Website chat", hutk: clean(b.hutk, 100) },
  );
  return ok ? Response.json({ ok: true }) : Response.json({ error: "failed" }, { status: 502 });
}
