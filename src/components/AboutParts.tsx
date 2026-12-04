"use client";
import { useEffect, useState, type CSSProperties } from "react";

/* The model in one picture: your growth and our success joined by one
 * loop. Soft fees run one way, profit share comes back. Illustrative. */
export function AlignmentVisual() {
  return (
    <div className="ab-visual" aria-hidden="true">
      <svg viewBox="0 0 520 420">
        <defs>
          <linearGradient id="ab-glow" x1="0" x2="1">
            <stop offset="0" stopColor="#e91a24" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ff6a6f" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path id="ab-top" d="M150 210 C 210 90, 310 90, 370 210" className="ab-path" />
        <path id="ab-bottom" d="M370 210 C 310 330, 210 330, 150 210" className="ab-path ab-path--red" />
        {[0, 1, 2].map((i) => (
          <circle key={`t${i}`} r="5" className="ab-dot ab-dot--light">
            <animateMotion dur="3.6s" begin={`${i * 1.2}s`} repeatCount="indefinite" path="M150 210 C 210 90, 310 90, 370 210" />
          </circle>
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={`b${i}`} r="5" className="ab-dot">
            <animateMotion dur="3.6s" begin={`${i * 1.2 + 0.6}s`} repeatCount="indefinite" path="M370 210 C 310 330, 210 330, 150 210" />
          </circle>
        ))}
        <g className="ab-orb ab-orb--brand"><circle cx="150" cy="210" r="78" /><circle cx="150" cy="210" r="98" className="ab-halo" /></g>
        <g className="ab-orb ab-orb--us"><circle cx="370" cy="210" r="78" /><circle cx="370" cy="210" r="98" className="ab-halo" /></g>
      </svg>
      <span className="ab-orb-label" style={{ left: "28.8%", top: "50%" }}><small>Your brand</small>Growth</span>
      <span className="ab-orb-label ab-orb-label--us" style={{ left: "71.2%", top: "50%" }}><small>Go Massive</small>Success</span>
      <span className="ab-flow" style={{ left: "50%", top: "17%" }}>Soft fees keep the work moving</span>
      <span className="ab-flow ab-flow--red" style={{ left: "50%", top: "83%" }}>Profit share keeps us invested</span>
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
