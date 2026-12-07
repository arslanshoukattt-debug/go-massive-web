"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUp, CalendarDays, Mail, MessageSquareText, X } from "lucide-react";
import { BOOKING_URL, EMAIL, emailHref, whatsappHref } from "../lib/contact";
import { WhatsAppIcon } from "./ContactActions";
import { GREETING_REPLY, NO_MATCH, matchTopic, startChips, topics, type Topic, type TopicId } from "../lib/assistant-answers";

/* The website chat: a round button bottom right that opens an assistant.
 * Answers are set replies from src/lib/assistant-answers.ts, picked by the
 * topic buttons or by keywords in a typed question (no AI, no API cost).
 * "Leave your details" sends name, email and message to HubSpot through
 * /api/assistant/lead, protected by hCaptcha. */

type Turn = { role: "user" | "assistant"; text: string; contact?: boolean; next?: Topic["next"] };
type HCaptcha = { render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void }) => string; reset: (id?: string) => void };

const SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY;
const STORE = "gm-chat";
const GREETING = "Hi! I’m the Go Massive assistant. Pick a topic below or type a question about our services, pricing or results. I can also help you book a free 30-minute call.";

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

  function ask(question: string, picked?: Topic) {
    const q = question.trim();
    if (!q || busy) return;
    setTurns((t) => [...t, { role: "user", text: q }]);
    setText("");
    setLead(false);
    setBusy(true);
    const found = picked ?? matchTopic(q);
    const reply: Turn =
      found === "greeting" ? { role: "assistant", text: GREETING_REPLY }
      : found ? { role: "assistant", text: found.answer, next: found.next, contact: found.id === "start" }
      : { role: "assistant", text: NO_MATCH, contact: true, next: ["lead", ...startChips] };
    // A short pause so the reply reads like a reply, not a page jump.
    setTimeout(() => { setBusy(false); setTurns((t) => [...t, reply]); }, 450 + Math.min(reply.text.length, 400));
  }

  function chip(id: TopicId | "book" | "lead") {
    if (id === "book") return book();
    if (id === "lead") return setLead(true);
    const t = topics.find((x) => x.id === id)!;
    ask(t.question, t);
  }
  const lastNext = [...turns].reverse().find((t) => t.role === "assistant" && t.next)?.next;
  const chips = [...new Set<TopicId | "book" | "lead">([...(lastNext ?? startChips), "book", "lead"])];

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
              <span><i aria-hidden="true" /> Online · instant answers</span>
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
                {chips.map((id) => (
                  <button key={id} type="button" className={id === "book" ? "gc-chip--book" : undefined} onClick={() => chip(id)}>
                    {id === "book" ? "Book a free call" : id === "lead" ? "Leave your details" : topics.find((x) => x.id === id)!.chip}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="gc-input" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={1200} placeholder="Type your question…" aria-label="Your question" />
            <button type="submit" disabled={!text.trim() || busy} aria-label="Send"><ArrowUp size={18} /></button>
          </form>
          <p className="gc-note">
            Automated assistant with set answers. For anything else, the team replies directly.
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
