"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/*
 * The six growth problems as one interactive panel, after the leak explorer
 * on the OpFix site: pick a problem (or let it advance), see it drawn as a
 * simple chart on a dark frame, and follow the link to how we fix it.
 * The charts are illustrations of the pattern: they carry no figures.
 */
const problems: { title: string; copy: string; fix: string; href: string; visual: ReactNode }[] = [
  {
    title: "Rising spend. Thinning returns.",
    copy: "Acquisition gets more expensive while the same sales cost more to win.",
    fix: "Amazon PPC run against your margins",
    href: "/services/amazon-ppc",
    visual: <SpendVisual />,
  },
  {
    title: "Traffic without conversion.",
    copy: "Weak listings and creative lose the demand you already paid for.",
    fix: "Listings, A+ content and creative that convert",
    href: "/services#amazon-growth",
    visual: <TrafficVisual />,
  },
  {
    title: "Operations that hold you back.",
    copy: "Stockouts, catalogue issues and account health cap what ads can scale.",
    fix: "Account management and catalogue fixes",
    href: "/services#amazon-growth",
    visual: <StockVisual />,
  },
  {
    title: "Too many partners. No owner.",
    copy: "Everyone delivers their piece. Nobody owns the commercial outcome.",
    fix: "One team that owns the commercial outcome",
    href: "#growth-engine",
    visual: <PartnersVisual />,
  },
  {
    title: "Revenue up. Profit down.",
    copy: "A bigger top line means little if the margin disappears underneath it.",
    fix: "Profit share that ties our upside to your margin",
    href: "#growth-engine",
    visual: <ProfitVisual />,
  },
  {
    title: "Reports without direction.",
    copy: "Channel dashboards tell different stories. The next move stays unclear.",
    fix: "One plan across channels, with a clear next move",
    href: "#growth-engine",
    visual: <ReportsVisual />,
  },
];

/* The panel pins in place and the page scroll moves it through the six
 * problems, on phones as well as large screens. Reduced motion, and a
 * window too short to show the whole panel, keep the tap-through version
 * that advances on its own. */
const SCROLL_MODE = "(prefers-reduced-motion: no-preference)";

export function ProblemExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [pinned, setPinned] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = problems[active];

  useEffect(() => {
    const mq = window.matchMedia(SCROLL_MODE);
    // Re-check only when the width changes: phone browsers change the
    // height as the address bar shows and hides while scrolling.
    let width = 0;
    const sync = () => {
      width = window.innerWidth;
      const r = root.current;
      const top = window.innerWidth > 960 ? 96 : 80; // matches the sticky top in home-sections.css
      setPinned(mq.matches && !!r && r.offsetHeight + top + 24 <= window.innerHeight);
    };
    const onResize = () => { if (window.innerWidth !== width) sync(); };
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener("resize", onResize);
    return () => { mq.removeEventListener("change", sync); window.removeEventListener("resize", onResize); };
  }, []);

  // Where the track sits, and how far the page has scrolled through it (0 to 1).
  const measure = () => {
    const t = track.current, r = root.current;
    if (!t || !r) return null;
    const top = parseFloat(getComputedStyle(r).top) || 0;
    const rect = t.getBoundingClientRect();
    const run = rect.height - r.offsetHeight;
    return { top, rect, run, progress: Math.min(1, Math.max(0, (top - rect.top) / Math.max(run, 1))) };
  };

  // Scroll-driven: pick the problem from the scroll position.
  useEffect(() => {
    if (!pinned) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m) return;
      const pos = m.progress * problems.length;
      const i = Math.min(problems.length - 1, Math.floor(pos));
      root.current?.style.setProperty("--sp", String(Math.min(1, pos - i)));
      setActive(i);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pinned]);

  useEffect(() => {
    const strip = tabs.current[active]?.parentElement, tab = tabs.current[active];
    if (!pinned || !strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active, pinned]);

  // Otherwise start cycling once the panel is on screen, and never under reduced motion.
  useEffect(() => {
    const el = root.current;
    if (pinned || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setAuto(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [pinned]);

  const choose = (i: number, focus = false) => {
    const next = (i + problems.length) % problems.length;
    if (focus) tabs.current[next]?.focus({ preventScroll: pinned });
    if (pinned) {
      // Scroll to the middle of that problem's stretch of the track.
      const m = measure();
      if (m) {
        const y = window.scrollY + m.rect.top - m.top + ((next + 0.5) / problems.length) * m.run;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
      return;
    }
    setActive(next);
    setAuto(false);
    // Keep the chosen chip visible in the phone strip.
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <div ref={track} className={`problem-track${pinned ? " is-pinned" : ""}`}>
    <div ref={root} className={`problem-explorer${auto && !pinned ? " is-auto" : ""}`}>
      <div className="problem-tabs" role="tablist" aria-label="Six reasons growth stalls">
        {problems.map((x, i) => (
          <button
            key={x.title}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`problem-tab-${i}`}
            aria-selected={i === active}
            aria-controls="problem-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => choose(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); choose(i + 1, true); }
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); choose(i - 1, true); }
            }}
          >
            <span className="problem-tab-num">0{i + 1}</span>
            <span className="problem-tab-title">{x.title}</span>
            {i === active && pinned ? (
              <span className="problem-tab-progress is-scroll" aria-hidden="true" />
            ) : i === active && auto ? (
              <span className="problem-tab-progress" aria-hidden="true" onAnimationEnd={() => setActive((a) => (a + 1) % problems.length)} />
            ) : null}
          </button>
        ))}
      </div>

      <div className="problem-panel" role="tabpanel" id="problem-panel" aria-labelledby={`problem-tab-${active}`}>
        <div className="problem-visual" key={`v${active}`}>
          <span className="problem-visual-tag">0{active + 1} / 06</span>
          {p.visual}
        </div>
        <div className="problem-copy" key={`c${active}`}>
          <h3>{p.title}</h3>
          <p>{p.copy}</p>
          <Link href={p.href} className="problem-fix">
            <span>How we fix it</span>
            <strong>{p.fix}</strong>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
    {pinned && <div className="problem-runway" aria-hidden="true" />}
    </div>
  );
}

/* ---- Charts: 560 × 320, drawn on mount (see .pv-* in home-sections.css) ---- */

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Grid() {
  return (
    <g className="pv-grid">
      {[64, 128, 192, 256].map((y) => <line key={y} x1="32" x2="528" y1={y} y2={y} />)}
    </g>
  );
}

function SpendVisual() {
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Ad spend climbs steeply while return flattens out">
      <Grid />
      <path className="pv-draw pv-red" pathLength={1} d="M40 268 C 170 258, 320 200, 516 52" style={d(0.1)} />
      <path className="pv-draw pv-white" pathLength={1} d="M40 240 C 150 180, 270 150, 516 168" style={d(0.35)} />
      <circle className="pv-pop pv-dot-red" cx="516" cy="52" r="6" style={d(1.2)} />
      <circle className="pv-pop pv-dot-white" cx="516" cy="168" r="5" style={d(1.4)} />
      <text className="pv-fade pv-label pv-label-red" x="500" y="40" textAnchor="end" style={d(1.2)}>AD SPEND</text>
      <text className="pv-fade pv-label" x="500" y="196" textAnchor="end" style={d(1.4)}>RETURN</text>
      <path className="pv-fade pv-gap" d="M516 60 L516 160" style={d(1.6)} />
    </svg>
  );
}

function TrafficVisual() {
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Plenty of sessions, fewer add to carts, very few orders">
      <text className="pv-fade pv-label" x="40" y="70" style={d(0)}>SESSIONS</text>
      <rect className="pv-grow pv-fill-white" x="40" y="82" width="480" height="28" rx="6" style={d(0.1)} />
      <text className="pv-fade pv-label" x="40" y="150" style={d(0.3)}>ADD TO CART</text>
      <rect className="pv-grow pv-fill-dim" x="40" y="162" width="200" height="28" rx="6" style={d(0.4)} />
      <text className="pv-fade pv-label pv-label-red" x="40" y="230" style={d(0.6)}>ORDERS</text>
      <rect className="pv-grow pv-fill-red" x="40" y="242" width="48" height="28" rx="6" style={d(0.7)} />
      <rect className="pv-fade pv-lost" x="96" y="242" width="424" height="28" rx="6" style={d(1.1)} />
      <text className="pv-fade pv-note" x="308" y="261" textAnchor="middle" style={d(1.3)}>PAID-FOR DEMAND THAT LEFT</text>
    </svg>
  );
}

function StockVisual() {
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Stock runs out and ad-driven sales drop with it">
      <Grid />
      <rect className="pv-fade pv-zone" x="372" y="36" width="148" height="236" rx="10" style={d(0.9)} />
      <text className="pv-fade pv-label pv-label-red" x="446" y="64" textAnchor="middle" style={d(1.1)}>OUT OF STOCK</text>
      <path className="pv-draw pv-white" pathLength={1} d="M40 84 L170 104 L290 160 L372 256 L520 256" style={d(0.1)} />
      <path className="pv-draw pv-red" pathLength={1} d="M40 196 C 180 184, 300 170, 372 168 L388 262 L520 262" style={d(0.4)} />
      <text className="pv-fade pv-label" x="44" y="72" style={d(0.6)}>STOCK</text>
      <text className="pv-fade pv-label pv-label-red" x="44" y="224" style={d(0.8)}>AD SALES</text>
    </svg>
  );
}

function PartnersVisual() {
  const nodes: [number, number, string, number, number][] = [
    [100, 70, "PPC AGENCY", 190, 115],
    [460, 70, "LISTINGS", 370, 115],
    [90, 250, "CREATIVE", 185, 205],
    [470, 250, "LOGISTICS", 375, 205],
    [280, 34, "REPORTING", 280, 92],
  ];
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Several partners around an outcome nobody owns">
      {nodes.map(([x, y, , ex, ey], i) => (
        <path key={i} className="pv-draw pv-dash" pathLength={1} d={`M${x} ${y} L${ex} ${ey}`} style={d(0.3 + i * 0.12)} />
      ))}
      <circle className="pv-fade pv-ring" cx="280" cy="160" r="50" style={d(0.1)} />
      <circle className="pv-pulse" cx="280" cy="160" r="50" />
      <text className="pv-fade pv-center" x="280" y="158" textAnchor="middle" style={d(0.2)}>OUTCOME</text>
      <text className="pv-fade pv-label pv-label-red" x="280" y="178" textAnchor="middle" style={d(0.4)}>NO OWNER</text>
      {nodes.map(([x, y, label], i) => (
        <g key={label} className="pv-fade" style={d(0.1 + i * 0.1)}>
          <rect className="pv-node" x={x - 58} y={y - 17} width="116" height="34" rx="17" />
          <text className="pv-label" x={x} y={y + 5} textAnchor="middle">{label}</text>
        </g>
      ))}
    </svg>
  );
}

function ProfitVisual() {
  const bars = [60, 86, 112, 142, 172, 206];
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Revenue bars rise while the profit line falls">
      <rect className="pv-fade pv-fill-white" x="40" y="28" width="12" height="12" rx="2" style={d(0)} />
      <text className="pv-fade pv-label" x="60" y="39" style={d(0)}>REVENUE</text>
      <path className="pv-fade pv-red" d="M150 34 L172 34" style={d(0.1)} />
      <text className="pv-fade pv-label pv-label-red" x="180" y="39" style={d(0.1)}>PROFIT</text>
      {bars.map((h, i) => (
        <rect key={i} className="pv-rise pv-fill-dim" x={62 + i * 78} y={276 - h} width="46" height={h} rx="5" style={d(0.1 + i * 0.08)} />
      ))}
      <path className="pv-draw pv-red" pathLength={1} d="M85 112 L163 122 L241 142 L319 172 L397 204 L475 236" style={d(0.7)} />
      {bars.map((_, i) => (
        <circle key={i} className="pv-pop pv-dot-red" cx={85 + i * 78} cy={[112, 122, 142, 172, 204, 236][i]} r="4.5" style={d(0.8 + i * 0.1)} />
      ))}
      <line className="pv-base" x1="40" x2="520" y1="277" y2="277" />
    </svg>
  );
}

function ReportsVisual() {
  const tiles: [number, string, string][] = [
    [32, "AMAZON", "M48 186 L80 172 L110 176 L140 140 L166 112"],
    [205, "META", "M221 118 L252 132 L282 126 L312 164 L340 180"],
    [378, "GOOGLE", "M394 150 L424 144 L454 154 L484 146 L512 150"],
  ];
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="Three channel dashboards pointing in different directions">
      {tiles.map(([x, label, path], i) => (
        <g key={label}>
          <rect className="pv-fade pv-tile" x={x} y="40" width="150" height="176" rx="12" style={d(i * 0.12)} />
          <text className="pv-fade pv-label" x={x + 16} y="70" style={d(0.1 + i * 0.12)}>{label}</text>
          <path className={`pv-draw ${i === 1 ? "pv-red" : "pv-white"}`} pathLength={1} d={path} style={d(0.4 + i * 0.15)} />
        </g>
      ))}
      <text className="pv-fade pv-ask" x="280" y="268" textAnchor="middle" style={d(1.2)}>SO WHAT IS THE NEXT MOVE?</text>
    </svg>
  );
}
