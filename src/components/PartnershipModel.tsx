"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Megaphone, Search, TrendingUp } from "lucide-react";

/* Section 02, the growth engine. One growth line runs through the three
 * stages, each with its own band on the chart. The active stage lights its
 * band and its stretch of the line, and shows its outcome and the work
 * involved. Stages advance on their own until someone picks one. The chart
 * is illustrative and carries no figures. Wording is the growth engine's. */
const stages = [
  { icon: Search, name: "Find the headroom", short: "Headroom", outcome: "Know where to grow.", copy: "We start with your margins, market and account. Then we put effort where it can make a commercial difference.", work: ["Research", "Strategy", "Operations"], note: "A clear plan. A stronger foundation." },
  { icon: Megaphone, name: "Build the demand", short: "Demand", outcome: "Give buyers a reason.", copy: "A sharper offer, stronger creative and focused campaigns turn your products into a more compelling choice.", work: ["Creative", "Advertising"], note: "The right message. The right audience." },
  { icon: TrendingUp, name: "Grow the profit", short: "Profit", outcome: "Make the gains count.", copy: "We test, improve and expand what earns its place. Reporting and automation keep the team focused on the decisions that matter.", work: ["Automation", "Optimisation", "Scale"], note: "Better decisions. Repeatable progress." },
];

/* Bands split the plot into thirds; the line passes through these points
 * at each band edge so the dots sit exactly on it. */
const BANDS = [[60, 357], [357, 653], [653, 950]];
const ENDS = [[357, 318], [653, 220], [950, 80]];
const LINE = "M60 340 C 200 338, 280 330, 357 318 S 560 262, 653 220 S 860 112, 950 80";
const BASE = "M60 340 L 950 340";

export function PartnershipModel() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Auto-advance after the line has drawn, until someone picks a stage. */
  useEffect(() => {
    if (!inView || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % 3), active === 0 ? 4200 : 3600);
    return () => window.clearTimeout(t);
  }, [inView, held, active]);

  const pick = (i: number) => { setActive(i); setHeld(true); };

  return (
    <div ref={ref} className={`pm${inView ? " is-in" : ""}`} style={{ "--a": active } as CSSProperties}>
      <div className="pm-head">
        <div>
          <p className="pm-eyebrow">02 / The Growth Engine</p>
          <h2>
            BUILT TO GROW.
            <br />
            <span>ALIGNED TO PROFIT.</span>
          </h2>
        </div>
        <div className="pm-intro">
          <p>
            Find the opportunity. Build demand. Improve the return.
            We bring the work together, with a stake in how your business grows.
          </p>
          <Link href="/growth-audit" className="pm-cta">
            Find out if we’re a fit <span><ArrowUpRight size={18} /></span>
          </Link>
        </div>
      </div>

      <div className="pm-chart">
        <div className="pm-chart-top">
          <p className="pm-chart-title">The Go Massive growth engine <small>Illustrative</small></p>
          <div className="pm-toggle" role="group" aria-label="Growth engine stages">
            {stages.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={active === i} onClick={() => pick(i)}>
                <em>0{i + 1}</em> <span className="pm-toggle-long">{s.name}</span><span className="pm-toggle-short">{s.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pm-plot">
          <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="pm-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e91a24" stopOpacity="0.45" />
                <stop offset="1" stopColor="#e91a24" stopOpacity="0" />
              </linearGradient>
              <clipPath id="pm-reveal"><rect className="pm-reveal" x="0" y="0" width="1000" height="400" /></clipPath>
              <clipPath id="pm-active"><rect className="pm-active-clip" x={BANDS[active][0]} y="0" width={BANDS[active][1] - BANDS[active][0]} height="400" /></clipPath>
            </defs>
            {BANDS.map(([a, b], i) => (
              <rect key={i} x={a} y="20" width={b - a} height="350" className={`pm-band${active === i ? " is-active" : ""}`} onClick={() => pick(i)} />
            ))}
            {BANDS.slice(1).map(([a]) => <line key={a} x1={a} x2={a} y1="20" y2="370" className="pm-divider" />)}
            <line x1="60" x2="950" y1="370" y2="370" className="pm-axis" />
            <path d={BASE} className="pm-line pm-line--base" />
            <g clipPath="url(#pm-reveal)">
              <path d={`${LINE} L 950 370 L 60 370 Z`} className="pm-area" />
              <path d={LINE} className="pm-line pm-line--dim" />
              <g clipPath="url(#pm-active)">
                <path d={`${LINE} L 950 370 L 60 370 Z`} className="pm-area pm-area--hi" />
                <path d={LINE} className="pm-line pm-line--profit" />
              </g>
            </g>
          </svg>

          {ENDS.map(([x, y], i) => (
            <span key={i} className={`pm-node${active === i ? " is-active" : ""}`} style={{ left: `${x / 10}%`, top: `calc((100% - 34px) * ${y / 400})`, "--i": i } as CSSProperties} />
          ))}

          {stages.map((s, i) => (
            <div key={s.name} className={`pm-callout${active === i ? " is-active" : ""}`} style={{ left: `calc(${BANDS[i][0] / 10}% + 18px)` } as CSSProperties} aria-hidden={active === i ? undefined : true}>
              <small>0{i + 1} · {s.name}</small>
              <b>{s.outcome}</b>
              <span>{s.note}</span>
            </div>
          ))}

          <span className="pm-label pm-label--base"><b>Where you start</b></span>

          <div className="pm-x" aria-hidden="true">
            {stages.map((s, i) => (
              <span key={s.name} className={active === i ? "is-active" : ""}>0{i + 1} {s.short}</span>
            ))}
          </div>
        </div>
        <p className="pm-align"><span>One team. The whole picture.</span> Soft fees keep the work moving. <strong>Profit share keeps us invested.</strong></p>
        <p className="sr-only">
          Illustration: growth builds through three stages. Find the headroom, build the demand, then grow the profit.
        </p>
      </div>

      <div className="pm-cards">
        {stages.map((p, i) => {
          const Icon = p.icon;
          return (
            <article key={p.name} className={active === i ? "is-active" : ""} style={{ "--i": i } as CSSProperties} onClick={() => pick(i)} onMouseEnter={() => pick(i)}>
              <div className="pm-card-top">
                <span className="pm-card-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="pm-card-num">0{i + 1} · {p.name}</span>
              </div>
              <h3>{p.outcome}</h3>
              <p>{p.copy}</p>
              <ul className="pm-card-tags">{p.work.map((w) => <li key={w}>{w}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
