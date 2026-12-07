/* The growth audit form: checks the hCaptcha token, then sends the enquiry
 * to the same HubSpot form the site used before, with the marketing consent. */
import { AUDIT_FORM_ID, EMAIL_RE, clean, submitToHubSpot, verifyHCaptcha } from "../../../lib/forms-server";

const CHANNELS = ["Amazon PPC", "Google Ads", "Meta Ads", "Multiple Channels", "Other"];
const SUBSCRIPTION_ID = 3358529836; // "Other communications from Go Massive"
const CONSENT_TEXT = {
  intro: "By checking the box below, you agree to receive communications from Go Massive. You can unsubscribe anytime.",
  box: "I agree to receive other communications from Go Massive.",
  process: "To deliver your service, we need your permission to store and process your personal data.",
};

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "bad_request" }, { status: 400 }); }

  const firstname = clean(b.firstname, 80);
  const lastname = clean(b.lastname, 80);
  const email = clean(b.email, 200);
  const company = clean(b.company, 160);
  const phone = clean(b.phone, 40);
  const channel = CHANNELS.includes(String(b.channel)) ? String(b.channel) : "";
  const improve = clean(b.improve, 3000);
  const optIn = b.optIn === true;
  if (!firstname || !lastname || !company || !EMAIL_RE.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const human = await verifyHCaptcha(clean(b.token, 5000));
  if (human === null) return Response.json({ error: "unavailable" }, { status: 503 });
  if (!human) return Response.json({ error: "captcha" }, { status: 400 });

  const ok = await submitToHubSpot(
    AUDIT_FORM_ID,
    [
      { objectTypeId: "0-1", name: "firstname", value: firstname },
      { objectTypeId: "0-1", name: "lastname", value: lastname },
      { objectTypeId: "0-1", name: "email", value: email },
      { objectTypeId: "0-2", name: "name", value: company },
      { objectTypeId: "0-1", name: "phone", value: phone },
      { objectTypeId: "0-1", name: "primary_growth_channel", value: channel },
      { objectTypeId: "0-1", name: "what_would_you_like_to_improve_", value: improve },
    ],
    { pageUri: clean(b.page, 300), pageName: "Growth audit", hutk: clean(b.hutk, 100) },
    {
      consent: {
        consentToProcess: true,
        text: CONSENT_TEXT.process,
        communications: [{ value: optIn, subscriptionTypeId: SUBSCRIPTION_ID, text: CONSENT_TEXT.box }],
      },
    },
  );
  return ok ? Response.json({ ok: true }) : Response.json({ error: "failed" }, { status: 502 });
}
