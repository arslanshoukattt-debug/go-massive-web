"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Activity, BarChart3, Bot, Brain, RefreshCw, Wrench } from "lucide-react";

/* How we operate: the six principles sit on one loop, because the work is
 * a cycle rather than a hand-off. A red pulse runs round the ring and lights
 * each principle in turn; the list beside it follows. Hover or click holds
 * one. Wording is the site's existing copy. */
const pillars = [
  { icon: Activity, title: "Account monitoring", copy: "Review sales, spend, stock and account alerts so issues can be investigated early." },
  { icon: Brain, title: "Experienced decision-making", copy: "Review priorities against product margins, available stock and the agreed plan." },
  { icon: Wrench, title: "Hands-on delivery", copy: "Manage bids, budgets, catalogue changes and support cases with clear responsibility for each task." },
  { icon: Bot, title: "Practical automation", copy: "Automate repeatable reporting and checks so the team can spend more time on decisions." },
  { icon: BarChart3, title: "Clear reporting", copy: "Explain what changed, what worked, what did not and what we recommend next." },
  { icon: RefreshCw, title: "Regular reviews", copy: "Revisit budgets, creative and priorities as results and business conditions change." },
];

const DWELL = 3400;

export function OperatingLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % pillars.length), DWELL);
    return () => window.clearTimeout(t);
  }, [inView, held, active]);

  const pick = (i: number) => { setActive(i); setHeld(true); };
  const Current = pillars[active].icon;

  return (
    <div
      ref={ref}
      className={`oploop${seen ? " is-in" : ""}${seen && !inView ? " is-held" : ""}${held ? " is-held" : ""}`}
      style={{ "--a": active, "--dwell": `${DWELL}ms` } as CSSProperties}
      onMouseLeave={() => setHeld(false)}
    >
      <div className="oploop-ring" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="160" className="oploop-track" />
          <circle cx="200" cy="200" r="120" className="oploop-inner" />
          <circle cx="200" cy="200" r="160" className="oploop-trail" pathLength={600} style={{ strokeDasharray: `${active * 100} 600` }} />
          <circle key={active} cx="200" cy="200" r="160" className="oploop-arc" pathLength={600}
            style={{ "--from": active * 100 } as CSSProperties} />
        </svg>
        <span key={`spin-${active}`} className="oploop-spin"><i /></span>
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <button key={p.title} type="button" tabIndex={-1} className={`oploop-node${active === i ? " is-active" : ""}${i < active ? " is-done" : ""}`}
              style={{ left: `${50 + 40 * Math.cos(((i * 60 - 90) * Math.PI) / 180)}%`, top: `${50 + 40 * Math.sin(((i * 60 - 90) * Math.PI) / 180)}%` } as CSSProperties} onClick={() => pick(i)} onMouseEnter={() => pick(i)}>
              <Icon size={20} strokeWidth={1.8} />
            </button>
          );
        })}
        <div className="oploop-core">
          <span key={active} className="oploop-core-icon"><Current size={26} strokeWidth={1.7} /></span>
          <b>One loop.</b>
          <small>Every week, every account.</small>
        </div>
      </div>

      <ol className="oploop-list">
        {pillars.map((p, i) => (
          <li key={p.title} className={active === i ? "is-active" : ""} style={{ "--i": i } as CSSProperties}>
            <button type="button" aria-pressed={active === i} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>
              <span className="oploop-dot" aria-hidden="true" />
              <span className="oploop-text">
                <strong>{p.title}</strong>
                <span><span>{p.copy}</span></span>
              </span>
              <span className="oploop-bar" aria-hidden="true"><i key={active === i ? `on-${active}` : "off"} /></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
