"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUp, CalendarDays, Mail, MessageSquareText, X } from "lucide-react";
import { BOOKING_URL, EMAIL, emailHref, whatsappHref } from "../lib/contact";
import { WhatsAppIcon } from "./ContactActions";

/* The website chat: a round button bottom right that opens an assistant.
 * Answers come from /api/assistant (Claude, using the site's own content).
 * "Leave your details" sends name, email and message to HubSpot through
 * /api/assistant/lead, protected by hCaptcha. If the assistant is not
 * available, the chat offers WhatsApp, a call and email instead. */

type Turn = { role: "user" | "assistant"; text: string; contact?: boolean };
type HCaptcha = { render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void }) => string; reset: (id?: string) => void };

const SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY;
const STORE = "gm-chat";
const GREETING = "Hi! I’m the Go Massive assistant. Ask me about our services, how we work or the results we’ve delivered, and I can help you book a free 30-minute call.";
const QUICK = ["Our services", "Pricing", "How we work"];

// Turn plain URLs in a reply into links.
function linkify(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part)
      ? <a key={i} href={part} target={part.startsWith(location.origin) ? undefined : "_blank"} rel="noreferrer">{part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
      : part,
  );
}

function ContactRow() {
  return (
    <div className="gc-contact">
      <a href={whatsappHref} target="_blank" rel="noreferrer"><WhatsAppIcon size={15} /> WhatsApp</a>
      <a href={BOOKING_URL} target="_blank" rel="noreferrer"><CalendarDays size={15} aria-hidden="true" /> Book a call</a>
      <a href={emailHref}><Mail size={15} aria-hidden="true" /> Email</a>
    </div>
  );
}

function LeadForm({ onDone }: { onDone: (name: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  useEffect(() => {
    if (!SITEKEY) return;
    const w = window as unknown as { hcaptcha?: HCaptcha; gmCaptchaLoad?: () => void };
    const mount = () => {
      if (box.current && w.hcaptcha && widget.current === null) {
        widget.current = w.hcaptcha.render(box.current, { sitekey: SITEKEY, callback: setToken, "expired-callback": () => setToken("") });
      }
    };
    if (w.hcaptcha) mount();
    else {
      w.gmCaptchaLoad = mount;
      if (!document.getElementById("hcaptcha-api")) {
        const s = document.createElement("script");
        s.id = "hcaptcha-api";
        s.src = "https://js.hcaptcha.com/1/api.js?render=explicit&onload=gmCaptchaLoad";
        s.async = true;
        document.head.appendChild(s);
      }
    }
  }, []);

  if (!SITEKEY) {
    return <div className="gc-lead"><p>Reach the team directly and we’ll reply as soon as we can.</p><ContactRow /></div>;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/assistant/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: f.get("name"), email: f.get("email"), message: f.get("message"), token, page: location.href }),
    }).catch(() => null);
    if (res?.ok) onDone(String(f.get("name") || ""));
    else {
      setState("error");
      setToken("");
      (window as unknown as { hcaptcha?: HCaptcha }).hcaptcha?.reset(widget.current ?? undefined);
    }
  }

  return (
    <form className="gc-lead" onSubmit={submit}>
      <p>Leave your details and the team will get back to you.</p>
      <input name="name" required maxLength={120} placeholder="Your name" autoComplete="name" aria-label="Your name" />
      <input name="email" type="email" required maxLength={200} placeholder="Work email" autoComplete="email" aria-label="Work email" />
      <textarea name="message" rows={3} maxLength={2000} placeholder="What do you sell, and where?" aria-label="Message" />
      <div ref={box} className="gc-captcha" />
      {state === "error" && <p className="gc-err" role="alert">That didn’t send. Please try again, or email {EMAIL}.</p>}
      <button type="submit" disabled={!token || state === "sending"}>{state === "sending" ? "Sending…" : "Send my details"}</button>
    </form>
  );
}

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [lead, setLead] = useState(false);
  const [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const restored = useRef(false);
  // Pick up this tab’s earlier conversation the first time the chat opens.
  function toggle() {
    if (!open && !restored.current) {
      restored.current = true;
      try { const saved = sessionStorage.getItem(STORE); if (saved) setTurns(JSON.parse(saved)); } catch {}
    }
    setOpen((o) => !o);
  }
  useEffect(() => {
    if (turns.length) try { sessionStorage.setItem(STORE, JSON.stringify(turns.slice(-30))); } catch {}
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [turns, lead, busy]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    const next: Turn[] = [...turns, { role: "user", text: q }];
    setTurns(next);
    setText("");
    setBusy(true);
    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next.filter((t) => !t.contact).map(({ role, text }) => ({ role, text })) }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    setBusy(false);
    if (res?.ok && data?.reply) setTurns((t) => [...t, { role: "assistant", text: data.reply }]);
    else if (res?.status === 429) setTurns((t) => [...t, { role: "assistant", text: "You’ve sent a lot of messages. Please reach the team directly:", contact: true }]);
    else setTurns((t) => [...t, { role: "assistant", text: "I can’t answer just now, but the team can. Reach us directly:", contact: true }]);
  }

  function book() {
    window.open(BOOKING_URL, "_blank", "noreferrer");
    setTurns((t) => [...t, { role: "assistant", text: `I’ve opened our booking page in a new tab. Pick any 30-minute slot that suits you: ${BOOKING_URL}` }]);
  }

  return (
    <>
      {open && (
        <div className="gc-panel" role="dialog" aria-label="Go Massive assistant">
          <div className="gc-head">
            <span className="gc-avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/go-massive.webp" alt="" />
            </span>
            <div>
              <strong>Go Massive Assistant</strong>
              <span><i aria-hidden="true" /> Online · usually replies instantly</span>
            </div>
            <button type="button" className="gc-close" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </div>

          <div className="gc-body" ref={list} aria-live="polite">
            <p className="gc-msg gc-msg--bot">{GREETING}</p>
            {turns.map((t, i) => (
              <div key={i} className={`gc-msg gc-msg--${t.role === "user" ? "me" : "bot"}`}>
                <p>{t.role === "assistant" ? linkify(t.text) : t.text}</p>
                {t.contact && <ContactRow />}
              </div>
            ))}
            {busy && <p className="gc-msg gc-msg--bot gc-typing" aria-label="Assistant is typing"><i /><i /><i /></p>}
            {lead ? (
              <LeadForm onDone={(name) => { setLead(false); setTurns((t) => [...t, { role: "assistant", text: `Thanks${name ? `, ${name.split(" ")[0]}` : ""}! Your details are with the team and we’ll be in touch soon.` }]); }} />
            ) : (
              <div className="gc-chips">
                {QUICK.map((q) => <button key={q} type="button" onClick={() => ask(q === "Pricing" ? "How does your pricing work?" : q === "Our services" ? "What services do you offer?" : "How do you work with brands?")}>{q}</button>)}
                <button type="button" className="gc-chip--book" onClick={book}>Book a free call</button>
                <button type="button" onClick={() => setLead(true)}>Leave your details</button>
              </div>
            )}
          </div>

          <form className="gc-input" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={1200} placeholder="Type your question…" aria-label="Your question" />
            <button type="submit" disabled={!text.trim() || busy} aria-label="Send"><ArrowUp size={18} /></button>
          </form>
          <p className="gc-note">
            Automated assistant · answers come from our website.
            {SITEKEY && <> Details you send are protected by hCaptcha (<a href="https://www.hcaptcha.com/privacy" target="_blank" rel="noreferrer">Privacy</a> · <a href="https://www.hcaptcha.com/terms" target="_blank" rel="noreferrer">Terms</a>).</>}
          </p>
        </div>
      )}
      <button type="button" className={`gc-launcher${open ? " is-open" : ""}`} onClick={toggle} aria-label={open ? "Close chat" : "Chat with Go Massive"} aria-expanded={open}>
        {open ? <X size={24} /> : <MessageSquareText size={24} />}
      </button>
    </>
  );
}
