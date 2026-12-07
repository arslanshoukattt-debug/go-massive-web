"use client";
import { trackEvent } from "../lib/track";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { HCAPTCHA_SITEKEY, HCaptchaBox, type HCaptchaHandle } from "./HCaptchaBox";
import { EMAIL, emailHref, whatsappHref } from "../lib/contact";

/* The growth audit enquiry form. Sends to HubSpot through /api/growth-audit
 * after an hCaptcha check. Same fields as the HubSpot form it replaces. */

const CHANNELS = ["Amazon PPC", "Google Ads", "Meta Ads", "Multiple Channels", "Other"];

function hubspotCookie() {
  return document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)?.[1] ?? "";
}

export function GrowthAuditForm() {
  const captcha = useRef<HCaptchaHandle>(null);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "captcha">("idle");
  const [name, setName] = useState("");

  if (state === "sent") {
    return (
      <div className="af-done" role="status">
        <span className="af-done-icon"><Check size={22} /></span>
        <h3>Thanks{name ? `, ${name}` : ""}. We’ve got your details.</h3>
        <p>We’ll review your brand and get back to you soon. If it’s urgent, <a href={whatsappHref} target="_blank" rel="noreferrer">message us on WhatsApp</a>.</p>
      </div>
    );
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token) { setState("captcha"); return; }
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/growth-audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstname: f.get("firstname"), lastname: f.get("lastname"), email: f.get("email"),
        company: f.get("company"), phone: f.get("phone"), channel: f.get("channel"),
        improve: f.get("improve"), optIn: f.get("optin") === "on",
        token, page: location.href, hutk: hubspotCookie(),
      }),
    }).catch(() => null);
    if (res?.ok) { trackEvent("generate_lead", { form_name: "growth_audit", page_path: location.pathname }); setName(String(f.get("firstname") || "")); setState("sent"); }
    else { setState("error"); captcha.current?.reset(); }
  }

  return (
    <form className="af" onSubmit={submit} noValidate={false}>
      <div className="af-row">
        <label>First name*<input name="firstname" required maxLength={80} autoComplete="given-name" /></label>
        <label>Last name*<input name="lastname" required maxLength={80} autoComplete="family-name" /></label>
      </div>
      <label>Email*<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Company name*<input name="company" required maxLength={160} autoComplete="organization" /></label>
      <label>Phone number (optional)<input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Include your country code" /></label>
      <label>Primary growth channel
        <select name="channel" defaultValue="">
          <option value="">Please select</option>
          {CHANNELS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>What would you like to improve?<textarea name="improve" rows={4} maxLength={3000} /></label>

      <p className="af-small">By checking the box below, you agree to receive communications from Go Massive. You can unsubscribe anytime.</p>
      <label className="af-check"><input type="checkbox" name="optin" /> I agree to receive other communications from Go Massive.</label>
      <p className="af-small">To deliver your service, we need your permission to store and process your personal data. Learn how we handle your data in our <a href="/privacy">Privacy Policy</a>.</p>

      {HCAPTCHA_SITEKEY ? (
        <HCaptchaBox ref={captcha} onToken={(t) => { setToken(t); if (t && state === "captcha") setState("idle"); }} className="af-captcha" />
      ) : null}

      {state === "captcha" && <p className="af-err" role="alert">Please tick “I am human” first.</p>}
      {state === "error" && (
        <p className="af-err" role="alert">
          That didn’t send. Please try again, or email <a href={emailHref}>{EMAIL}</a>.
        </p>
      )}
      <button type="submit" className="gm-button gm-button--red" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Submit"} <ArrowUpRight size={17} />
      </button>
    </form>
  );
}
