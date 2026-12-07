"use client";
import { useEffect, useState, type CSSProperties } from "react";

/* The model in one picture: your growth and our success joined by one
 * loop. Soft fees run one way, profit share comes back. Kept deliberately
 * calm: solid arrows, one slow dot on each path. Illustrative. */
export function AlignmentVisual() {
  const top = "M194 134 C 230 66, 290 66, 326 134";
  const bottom = "M326 286 C 290 354, 230 354, 194 286";
  return (
    <div className="ab-visual" aria-hidden="true">
      <svg viewBox="0 0 520 420">
        <defs>
          <marker id="ab-arrow-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#07090a" /></marker>
          <marker id="ab-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#e91a24" /></marker>
        </defs>
        <path d={top} className="ab-path" markerEnd="url(#ab-arrow-dark)" />
        <path d={bottom} className="ab-path ab-path--red" markerEnd="url(#ab-arrow-red)" />
        <circle r="6" className="ab-dot ab-dot--light"><animateMotion dur="6s" repeatCount="indefinite" path={top} /></circle>
        <circle r="6" className="ab-dot"><animateMotion dur="6s" begin="3s" repeatCount="indefinite" path={bottom} /></circle>
        <g className="ab-orb ab-orb--brand"><circle cx="150" cy="210" r="82" /></g>
        <g className="ab-orb ab-orb--us"><circle cx="370" cy="210" r="82" /></g>
      </svg>
      <span className="ab-orb-label" style={{ left: "28.8%", top: "50%" }}><small>Your brand</small>Growth</span>
      <span className="ab-orb-label ab-orb-label--us" style={{ left: "71.2%", top: "50%" }}><small>Go Massive</small>Success</span>
      <span className="ab-flow" style={{ left: "50%", top: "14%" }}>Soft fees keep the work moving</span>
      <span className="ab-flow ab-flow--red" style={{ left: "50%", top: "86%" }}>Profit share keeps us invested</span>
    </div>
  );
}

/* Three commitments as panels: one opens at a time, on hover or click. */
export function ExpectPanels({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="ab-panels">
      {items.map(([title, copy], i) => (
        <button key={title} type="button" className={`ab-panel${open === i ? " is-open" : ""}`} aria-expanded={open === i}
          onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} style={{ "--i": i } as CSSProperties}>
          <span className="ab-panel-num">0{i + 1}</span>
          <span className="ab-panel-title">{title}</span>
          <span className="ab-panel-copy"><span>{copy}</span></span>
        </button>
      ))}
    </div>
  );
}

/* Live local time in each office. */
function timeIn(zone: string) {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date());
}
export function CityClock({ zone }: { zone: string }) {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setT(timeIn(zone));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [zone]);
  return <span className="ab-clock" aria-label="Local time">{t ?? "--:--"}<i aria-hidden="true" /></span>;
}

/* One agency for every channel: the platforms circle Go Massive on two
 * slow rings, with three track-record figures beside them. The rings
 * stand still under reduced motion. Logos only, no partnership claims. */
const outerRing: [string, string][] = [["Shopify", "shopify"], ["Klaviyo", "klaviyo"], ["eBay", "ebay"], ["Google Ads", "googleads"], ["Meta", "meta"]];
const innerRing: [string, string][] = [["Amazon", "amazon"], ["Walmart", "walmart"], ["TikTok Shop", "tiktok"], ["Temu", "temu"]];

function Ring({ items, kind }: { items: [string, string][]; kind: "outer" | "inner" }) {
  return (
    <div className={`ab-ring ab-ring--${kind}`} style={{ "--n": items.length } as CSSProperties}>
      {items.map(([name, file], i) => (
        <span key={name} className="ab-sat" style={{ "--i": i } as CSSProperties}>
          <span className="ab-sat-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/platforms/color/${file}.svg`} alt={name} />
          </span>
        </span>
      ))}
    </div>
  );
}

export function AgencyOrbit({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="ab-orbit-wrap">
      <p className="ab-orbit-title">One agency for all your needs</p>
      <div className="ab-orbit">
      <Ring items={outerRing} kind="outer" />
      <Ring items={innerRing} kind="inner" />
      <div className="ab-core">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/go-massive.webp" alt="Go Massive" />
      </div>
      {stats.map((s, i) => (
        <p key={s.label} className={`ab-signal ab-signal--${i}`}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </p>
      ))}
      </div>
    </div>
  );
}
