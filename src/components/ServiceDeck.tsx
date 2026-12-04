"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Megaphone, ShoppingCart, Store } from "lucide-react";

/* Three service groups as an overlapping deck. A picker sits above each
 * card, joined to it by a line. Hovering or clicking a picker or a card
 * brings that card to the front; leaving the deck returns to the one last
 * clicked. On phones the cards stack and the pickers switch between them.
 * No figures anywhere: this section says what we do, not what it earned. */
const groups = [
  {
    key: "marketplace",
    title: "Marketplace growth",
    short: "Marketplace",
    icon: ShoppingCart,
    copy: "Amazon account management, listings, content and advertising, handled by one team.",
    channels: [["Amazon", "amazon"], ["Walmart", "walmart"], ["TikTok Shop", "tiktok"], ["eBay", "ebay"]],
    href: "/services#amazon-growth",
  },
  {
    key: "performance",
    title: "Performance marketing",
    short: "Performance",
    icon: Megaphone,
    copy: "Google and Meta campaigns, with creative testing and budgets based on your margins.",
    channels: [["Google Ads", "googleads"], ["Meta Ads", "meta"]],
    href: "/services#performance-marketing",
  },
  {
    key: "commerce",
    title: "Commerce & expansion",
    short: "Commerce",
    icon: Store,
    copy: "Shopify stores, email marketing and new marketplaces. We assess the costs and product fit before expanding.",
    channels: [["Shopify", "shopify"], ["Gmail", "gmail"], ["Klaviyo", "klaviyo"]],
    href: "/services#commerce-expansion",
  },
];

function MarketplaceVisual() {
  const rows = ["Account health and catalogue", "Titles, bullets and keywords", "Images and A+ content", "Sponsored Products and Brands", "Brand Store and reporting"];
  return (
    <div className="sd-vis sd-vis--list">
      <p className="sd-vis-head">Listing and account checklist</p>
      <ul>
        {rows.map((r, i) => (
          <li key={r} style={{ "--i": i } as CSSProperties}>
            <span className="sd-tick"><Check size={13} strokeWidth={3} /></span>
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PerformanceVisual() {
  return (
    <div className="sd-vis sd-vis--ads">
      <p className="sd-vis-head">Creative testing</p>
      <div className="sd-ads">
        {["A", "B", "C"].map((v, i) => (
          <div className={`sd-ad${i === 1 ? " is-win" : ""}`} key={v} style={{ "--i": i } as CSSProperties}>
            <span className="sd-ad-img" />
            <span className="sd-ad-line" />
            <span className="sd-ad-line sd-ad-line--short" />
            <small>Variant {v}</small>
          </div>
        ))}
      </div>
      <div className="sd-pills">
        <span>Google Search &amp; Shopping</span>
        <span>Meta prospecting</span>
        <span>Budget follows margin</span>
      </div>
    </div>
  );
}

function CommerceVisual() {
  const steps = [
    ["Shopify store", "Pages, offers and checkout"],
    ["Email and retention", "Flows that bring buyers back"],
    ["New marketplaces", "Cost and fit checked first"],
  ];
  return (
    <div className="sd-vis sd-vis--flow">
      <p className="sd-vis-head">From your store outwards</p>
      <ol>
        {steps.map(([t, s], i) => (
          <li key={t} style={{ "--i": i } as CSSProperties}>
            <span className="sd-node">{i + 1}</span>
            <div><strong>{t}</strong><small>{s}</small></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const visuals = [MarketplaceVisual, PerformanceVisual, CommerceVisual];

export function ServiceDeck() {
  const [picked, setPicked] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = hover ?? picked;

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  return (
    <div ref={ref} className={`sdeck${inView ? " is-in" : ""}`} onMouseLeave={() => setHover(null)}>
      <div className="sdeck-bar">
        <div>
          <p className="sdeck-kicker">Service group</p>
          <p className="sdeck-current">{groups[active].title}</p>
        </div>
        <p className="sdeck-hint">Hover or tap a tile to see what each team handles.</p>
        <Link href="/services" className="sdeck-all">
          All services <span><ArrowUpRight size={16} /></span>
        </Link>
      </div>

      <div className="sdeck-pickers" role="group" aria-label="Choose a service group">
        {groups.map((g, i) => {
          const Icon = g.icon;
          return (
            <button
              key={g.key}
              type="button"
              className={`sdeck-pick${active === i ? " is-active" : ""}`}
              style={{ "--i": i } as CSSProperties}
              aria-pressed={picked === i}
              aria-controls={`sd-card-${g.key}`}
              onClick={() => { setPicked(i); setHover(null); }}
              onMouseEnter={() => canHover() && setHover(i)}
            >
              <span className="sdeck-pick-icon"><Icon size={24} strokeWidth={1.8} /></span>
              <span className="sdeck-pick-label"><em>0{i + 1}</em> {g.short}</span>
            </button>
          );
        })}
      </div>

      <div className="sdeck-cards">
        {groups.map((g, i) => {
          const Icon = g.icon;
          const Visual = visuals[i];
          const isActive = active === i;
          return (
            <article
              key={g.key}
              id={`sd-card-${g.key}`}
              className={`sd-card${isActive ? " is-active" : ""}`}
              style={{ "--i": i, zIndex: isActive ? 5 : 3 - i } as CSSProperties}
              onMouseEnter={() => canHover() && setHover(i)}
              onClick={() => setPicked(i)}
              aria-hidden={isActive ? undefined : true}
            >
              <header className="sd-card-head">
                <span className="sd-card-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <div>
                  <span className="sd-card-num">0{i + 1}</span>
                  <h3>{g.title}</h3>
                </div>
              </header>
              <p className="sd-card-copy">{g.copy}</p>
              <Visual />
              <footer className="sd-card-foot">
                <ul className="sd-channels">
                  {g.channels.map(([name, file]) => <li key={file} className={`sd-logo sd-logo--${file}`}><img src={`/platforms/color/${file}.svg`} alt={name} title={name} /></li>)}
                </ul>
                <Link href={g.href} className="sd-card-link" tabIndex={isActive ? undefined : -1}>
                  Explore <ArrowUpRight size={16} />
                </Link>
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  );
}
