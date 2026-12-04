import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { CaseStudyExplorer } from "../../components/CaseStudyExplorer";
import { InView } from "../../components/InView";
import { StatCounter } from "../../components/StatCounter";
import { PageReveal } from "../../components/PageReveal";
import { MadeByStrip } from "../../components/MadeByStrip";
import { caseStudies, agencyStats } from "../../lib/case-studies";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "eCommerce Growth Case Studies | Go Massive",
  description:
    "Five documented eCommerce growth engagements across Amazon and European marketplaces. The outcomes, constraints and work behind the results.",
  path: "/case-studies",
});

/* What the engagements have in common, drawn from each case's takeaway. */
const patterns = [
  { title: "Structure before spend.", copy: "On a broad catalogue, structure decides the ceiling before advertising gets a say.", slug: "consumer-goods-catalogue-structure" },
  { title: "Presentation sells.", copy: "On a considered purchase, presentation is part of the commercial engine, not decoration on top of it.", slug: "home-furniture-marketplace-rebuild" },
  { title: "Learning has a deadline.", copy: "A launch buys data before it buys sales. For a seasonal product, the learning has to finish before the season does.", slug: "outdoor-leisure-product-launch" },
  { title: "Meet demand where it is.", copy: "When shoppers do not know a category exists, find them in the occasions the product serves.", slug: "food-beverage-category-development" },
];

export default function CaseStudiesPage() {
  return (
    <div className="svx-page wk-page site-shell">
      <SiteHeader />
      <PageReveal />
      <main id="main">
        <section className="svx-hero wk-hero">
          <div className="svx-hero-panel">
            <div className="svx-hero-bg" aria-hidden="true">
              <div className="svx-rings"><span /><span /><span /></div>
            </div>
            <div className="container">
              <nav className="svx-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">Our work</span>
              </nav>
              <div className="wk-hero-head">
                <div>
                  <p className="svx-label"><span className="svx-dot" />Selected work</p>
                  <h1>THE WORK.<br /><span>THE IMPACT.</span></h1>
                </div>
                <div>
                  <p className="svx-lead">
                    Five engagements. Five different challenges. A closer look at
                    the decisions and execution behind meaningful growth.
                  </p>
                  <a href="#cases" className="svx-quiet">See the cases <ArrowRight size={17} /></a>
                </div>
              </div>
              <InView className="wk-wall" threshold={0.2}>
                {caseStudies.map((study, i) => (
                  <Link key={study.slug} href={`/case-studies/${study.slug}`} style={{ "--i": i } as CSSProperties}>
                    <strong><StatCounter value={study.metrics[0].value} /></strong>
                    <span>{study.metrics[0].label}</span>
                    <small>{study.brand?.name ?? study.category}</small>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </InView>
            </div>
          </div>
        </section>

        <section id="cases" className="section wk-cases">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Case studies</p>
                <h2>DIFFERENT BRANDS.<br /><span>ONE STANDARD.</span></h2>
              </div>
              <p>Every engagement starts with a different constraint. Filter by industry, then read what we changed and why.</p>
            </div>
            <CaseStudyExplorer />
            <p className="wk-note">
              Brands are named with their agreement. Where a brand is not named,
              its identity stays confidential. Results describe individual engagements.
            </p>
          </div>
        </section>

        <section className="section pm-section wk-patterns">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="pm-eyebrow">The pattern</p>
                <h2 className="wk-h2-light">WHAT THE RESULTS<br /><span>HAVE IN COMMON.</span></h2>
              </div>
              <p className="wk-light">Different categories, the same lesson: the result follows the constraint you fix, not the budget you add.</p>
            </div>
            <InView className="wk-pattern-grid" threshold={0.2}>
              {patterns.map((p, i) => (
                <Link key={p.title} href={`/case-studies/${p.slug}`} style={{ "--i": i } as CSSProperties}>
                  <span className="wk-pattern-num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                  <span className="wk-pattern-link">See the case <ArrowUpRight size={16} /></span>
                </Link>
              ))}
            </InView>
          </div>
          <div className="wk-strip"><MadeByStrip /></div>
        </section>

        <section className="trust-v2 svx-trust" aria-labelledby="wk-trust-title">
          <div className="container">
            <div className="trust-v2-head" data-reveal>
              <p className="section-label">The wider track record</p>
              <h2 id="wk-trust-title">BEYOND FIVE <span>CASE STUDIES.</span></h2>
            </div>
            <InView className="trust-v2-stats" threshold={0.35}>
              {agencyStats.map((stat, i) => (
                <div key={stat.label} className="trust-v2-stat" style={{ "--d": `${i * 0.15}s` } as CSSProperties}>
                  <strong><StatCounter value={stat.value} /></strong>
                  <span className="trust-v2-line" aria-hidden="true" />
                  <span className="trust-v2-label">{stat.label}</span>
                </div>
              ))}
            </InView>
            <p className="wk-note wk-note--center">Portfolio figures are cumulative or pooled across Go Massive engagements.</p>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
