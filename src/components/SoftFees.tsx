import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { InView } from "./InView";

/* Section 05 kept compact: one dark panel, three glass cards. Wording is
 * the site's existing copy; the large accent words are the card hooks. */
const principles = [
  {
    hook: "Soft fees",
    title: "Modest operating fees",
    copy: "A modest operating fee supports the team, tools and delivery. Heavy retainers are not the foundation of our model.",
  },
  {
    hook: "One team",
    title: "One accountable team",
    copy: "Strategy, execution and reporting stay connected. No passing problems between suppliers.",
  },
  {
    hook: "Shared upside",
    title: "Profit share. Aligned incentives.",
    copy: "Our upside comes from sharing in profitable growth. We agree the baseline, profit definition and share with you before work begins.",
  },
];

export function SoftFees() {
  return (
    <InView className="fees" threshold={0.3}>
      <p className="fees-pill">05 / A better kind of partnership</p>
      <h2 className="fees-title">
        SOFT FEES. <span>SHARED UPSIDE.</span>
      </h2>
      <p className="fees-lede">
        We earn more when you grow profitably. That is the point of profit share.
      </p>
      <div className="fees-cards">
        {principles.map((p, i) => (
          <article key={p.title} className="fees-card" style={{ "--i": i } as CSSProperties}>
            <div className="fees-card-inner">
              <strong>{p.hook}</strong>
              <h3>{p.title}</h3>
              <p>{p.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <Link href="/growth-audit" className="fees-link">
        Find out if we’re a fit <ArrowUpRight size={18} />
      </Link>
    </InView>
  );
}
