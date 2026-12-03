"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Coins, Handshake, Users } from "lucide-react";

/* "Soft fees. Shared upside." as the site's partnership statement.
 * The chart is illustrative and carries no figures: it shows the shape of
 * the model over time. Your profit grows, what we earn rises only with it,
 * and a typical retainer costs the same from day one whatever happens.
 * The legend buttons switch which story is in focus. */
const principles = [
  {
    icon: Coins,
    title: "Modest operating fees",
    copy: "A modest operating fee supports the team, tools and delivery. Heavy retainers are not the foundation of our model.",
  },
  {
    icon: Users,
    title: "One accountable team",
    copy: "Strategy, execution and reporting stay connected. No passing problems between suppliers.",
  },
  {
    icon: Handshake,
    title: "Profit share. Aligned incentives.",
    copy: "Our upside comes from sharing in profitable growth. We agree the baseline, profit definition and share with you before work begins.",
  },
];

const PROFIT = "M60 336 C 260 330, 420 292, 560 236 S 820 120, 950 84";
const EARN = "M60 352 C 260 350, 420 341, 560 327 S 820 298, 950 288";
const RETAINER = "M60 300 L 950 300";

export function PartnershipModel() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [focus, setFocus] = useState<"ours" | "retainer">("ours");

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

  return (
    <div ref={ref} className={`pm${inView ? " is-in" : ""} pm--${focus}`}>
      <div className="pm-head">
        <div>
          <p className="pm-eyebrow">05 / A better kind of partnership</p>
          <h2>
            SOFT FEES.
            <br />
            <span>SHARED UPSIDE.</span>
          </h2>
        </div>
        <div className="pm-intro">
          <p>
            We earn more when you grow profitably.
            <br />
            That is the point of profit share.
          </p>
          <Link href="/growth-audit" className="pm-cta">
            Find out if we’re a fit <span><ArrowUpRight size={18} /></span>
          </Link>
        </div>
      </div>

      <div className="pm-chart">
        <div className="pm-chart-top">
          <p className="pm-chart-title">How the partnership pays out over time <small>Illustrative</small></p>
          <div className="pm-toggle" role="group" aria-label="Compare models">
            <button type="button" aria-pressed={focus === "ours"} onClick={() => setFocus("ours")} onMouseEnter={() => setFocus("ours")}>
              <i className="pm-key pm-key--earn" /> Go Massive model
            </button>
            <button type="button" aria-pressed={focus === "retainer"} onClick={() => setFocus("retainer")} onMouseEnter={() => setFocus("retainer")}>
              <i className="pm-key pm-key--retainer" /> Typical retainer
            </button>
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
            </defs>
            {[90, 170, 250, 330].map((y) => <line key={y} x1="60" x2="950" y1={y} y2={y} className="pm-grid" />)}
            <line x1="60" x2="950" y1="370" y2="370" className="pm-axis" />
            <g clipPath="url(#pm-reveal)">
              <path d={`${PROFIT} L 950 370 L 60 370 Z`} className="pm-area" />
              <path d={`${EARN} L 950 370 L 60 370 Z`} className="pm-earn-area" />
              <path d={PROFIT} className="pm-line pm-line--profit" />
              <path d={EARN} className="pm-line pm-line--earn" />
            </g>
            <path d={RETAINER} className="pm-line pm-line--retainer" />
          </svg>
          <span className="pm-dot pm-dot--profit" />
          <span className="pm-dot pm-dot--earn" />

          <span className="pm-label pm-label--profit"><b>Your profit</b></span>
          <span className="pm-label pm-label--earn"><b>What we earn</b>Rises only as your profit does</span>
          <span className="pm-label pm-label--retainer"><b>Typical retainer</b>Paid the same whether you grow or not</span>

          <div className="pm-x" aria-hidden="true">
            <span>Start</span><span>Year 1</span><span>Year 2</span><span>Year 3</span>
          </div>
        </div>
        <p className="sr-only">
          Illustration: under a typical retainer you pay the same fee from day one whether or not you grow.
          Under our model the operating fee stays modest and what we earn rises only as your profit rises.
        </p>
      </div>

      <div className="pm-cards">
        {principles.map((p, i) => {
          const Icon = p.icon;
          return (
            <article key={p.title} style={{ "--i": i } as CSSProperties}>
              <div className="pm-card-top">
                <span className="pm-card-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="pm-card-num">0{i + 1}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.copy}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
