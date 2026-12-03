"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/* A three-stage chart on a dark band: one growth line runs through three
 * bands; the active stage lights its band and stretch of line and shows a
 * callout. Stages advance on their own until someone picks one. Used by the
 * homepage growth engine and the service pages. Illustrative, no figures. */
export type Stage = { icon: LucideIcon; name: string; short: string; outcome: string; note: string; label?: string; tab?: string; copy?: string; work?: string[] };
type Props = {
  id?: string; eyebrow: string; title: ReactNode; intro: ReactNode; cta?: { href: string; label: string };
  chartTitle: string; ariaLabel: string; srText: string; stages: Stage[]; align?: ReactNode; cards?: boolean;
};

/* Bands split the plot into thirds; the line passes through these points
 * at each band edge so the dots sit exactly on it. */
const BANDS = [[60, 357], [357, 653], [653, 950]];
const ENDS = [[357, 318], [653, 220], [950, 80]];
const LINE = "M60 340 C 200 338, 280 330, 357 318 S 560 262, 653 220 S 860 112, 950 80";
const BASE = "M60 340 L 950 340";

export function StageEngine({ eyebrow, title, intro, cta, chartTitle, ariaLabel, srText, stages, align, cards = true }: Props) {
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
          <p className="pm-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="pm-intro">
          <p>{intro}</p>
          {cta && (
            <Link href={cta.href} className="pm-cta">
              {cta.label} <span><ArrowUpRight size={18} /></span>
            </Link>
          )}
        </div>
      </div>

      <div className="pm-chart">
        <div className="pm-chart-top">
          <p className="pm-chart-title">{chartTitle} <small>Illustrative</small></p>
          <div className="pm-toggle" role="group" aria-label={ariaLabel}>
            {stages.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={active === i} onClick={() => pick(i)}>
                <em>0{i + 1}</em> <span className="pm-toggle-long">{s.name}</span><span className="pm-toggle-short">{s.tab ?? s.short}</span>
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
              <small>{s.label ?? `0${i + 1} · ${s.name}`}</small>
              <b>{s.outcome}</b>
              {s.note && <span>{s.note}</span>}
            </div>
          ))}

          <span className="pm-label pm-label--base"><b>Where you start</b></span>

          <div className="pm-x" aria-hidden="true">
            {stages.map((s, i) => (
              <span key={s.name} className={active === i ? "is-active" : ""}>0{i + 1} <span className="pm-toggle-long">{s.short}</span><span className="pm-toggle-short">{s.tab ?? s.short}</span></span>
            ))}
          </div>
        </div>
        {align && <p className="pm-align">{align}</p>}
        <p className="sr-only">{srText}</p>
      </div>

      {cards && <div className="pm-cards">
        {stages.map((p, i) => {
          const Icon = p.icon;
          return (
            <article key={p.name} className={active === i ? "is-active" : ""} style={{ "--i": i } as CSSProperties} onClick={() => pick(i)} onMouseEnter={() => pick(i)}>
              <div className="pm-card-top">
                <span className="pm-card-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="pm-card-num">{p.label ?? `0${i + 1} · ${p.name}`}</span>
              </div>
              <h3>{p.outcome}</h3>
              {p.copy && <p>{p.copy}</p>}
              {p.work && <ul className="pm-card-tags">{p.work.map((w) => <li key={w}>{w}</li>)}</ul>}
            </article>
          );
        })}
      </div>}
    </div>
  );
}
