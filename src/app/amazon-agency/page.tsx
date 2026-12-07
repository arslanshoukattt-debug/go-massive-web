import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { InView } from "../../components/InView";
import { StatCounter } from "../../components/StatCounter";
import { ReviewBadges } from "../../components/ReviewBadges";
import { PageReveal } from "../../components/PageReveal";
import { ServiceFlow } from "../../components/ServiceFlow";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "../../lib/seo";
import { serviceGroups } from "../../lib/service-navigation";
import { serviceSeo } from "../../lib/service-seo";
import { agencyStats, caseStudies } from "../../lib/case-studies";

// Commercial hub for "amazon agency", "best amazon agency" and
// "amazon agency vs in-house" searches. Approved figures only.

const PATH = "/amazon-agency";
const TITLE = "Amazon Agency for Brands: How to Choose | Go Massive";
const DESCRIPTION =
  "Full-service Amazon agency for brands: account management, PPC, listings and launches. Plus how to choose an Amazon agency and how it compares to in-house.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const amazonServices =
  serviceGroups.find((group) => group.id === "amazon-growth")?.items ?? [];

const criteria: [string, string][] = [
  [
    "Proof on Amazon, not just ecommerce",
    "Ask for Amazon case studies with numbers, the brand's starting point and what the agency actually did. Results on Shopify or Meta do not transfer automatically to a marketplace.",
  ],
  [
    "Advertising judged on profit",
    "A good agency talks about total advertising cost of sale (TACoS), margin and organic rank, not only ACoS. Ask how they decide when to cut spend as well as when to raise it.",
  ],
  [
    "One team across the whole account",
    "Advertising, listings, inventory and account health affect each other. Separate suppliers for each tend to optimise their own part. Ask who owns the full account.",
  ],
  [
    "Named people and a clear cadence",
    "Find out who will work on your account, how many accounts they handle and how often you will review performance together.",
  ],
  [
    "Incentives that match yours",
    "Percentage-of-ad-spend fees reward more spend. Fixed retainers reward hours. Profit share ties the agency's return to your growth. Ask how the agency is paid and what that encourages.",
  ],
  [
    "Your accounts stay yours",
    "Seller Central, the advertising console and your data should stay in your name, with the agency on user permissions. Avoid any setup where you cannot remove access in a click.",
  ],
  [
    "Verified credentials and reviews",
    "Look for Amazon Ads verification, Amazon Seller Partner Network membership and independent reviews on platforms such as Clutch.",
  ],
];

const compareCols = [
  "Full-service Amazon agency",
  "Specialist agency",
  "Freelancer or consultant",
  "In-house team",
];
const compareRows: [string, string[]][] = [
  [
    "What it covers",
    [
      "Advertising, listings, creative, inventory, account health and reporting",
      "One discipline, usually PPC or creative",
      "One person's skills, often strategy or PPC",
      "Whatever the roles you hire can cover",
    ],
  ],
  [
    "Accountability",
    [
      "One team owns the account result",
      "Owns its channel, not the account",
      "Depends on one individual",
      "Fully yours to manage",
    ],
  ],
  [
    "Cost model",
    [
      "Retainer, % of ad spend or, at Go Massive, soft fee plus profit share",
      "Usually % of ad spend or a retainer",
      "Hourly, project or monthly fee",
      "Salaries, tools and training",
    ],
  ],
  [
    "Speed to start",
    [
      "Weeks: team and processes exist",
      "Weeks for its own channel",
      "Fast, but capacity is limited",
      "Months to hire and train",
    ],
  ],
  [
    "Best for",
    [
      "Brands that want growth managed end to end",
      "Brands with strong operations and one gap",
      "Small catalogues or specific problems",
      "Large brands building permanent capability",
    ],
  ],
];

const faqs = [
  {
    question: "What is the best Amazon agency?",
    answer:
      "The best Amazon agency is the one with proven Amazon results for brands like yours, a team that owns the whole account and fees that reward profitable growth. Compare agencies on case studies, verified Amazon credentials, independent reviews and how they are paid, rather than on promises.",
  },
  {
    question: "How much does an Amazon agency cost?",
    answer:
      "Agencies typically charge a monthly retainer, a percentage of advertising spend, a share of revenue or a mix of these. Go Massive uses a soft operating fee plus profit share, so our return depends on your profitable growth. The fee is agreed in writing after a growth audit.",
  },
  {
    question: "Is it better to hire an Amazon agency or build an in-house team?",
    answer:
      "An agency gives you an experienced team and proven processes from the first month, without hiring risk. In-house gives you full control but takes months to build and depends on keeping good people. Many brands use an agency to grow the channel, then decide later whether to bring parts of it in-house.",
  },
  {
    question: "What does a full-service Amazon agency do?",
    answer:
      "It runs the whole Amazon channel: account management, advertising, listing and SEO optimisation, A+ Content and Brand Store creative, product launches, inventory planning and account health, with regular commercial reporting.",
  },
  {
    question: "Will I keep ownership of my Amazon account?",
    answer:
      "Yes. Your Seller Central or Vendor Central account, advertising account, brand registry and data stay in your name. Go Massive works through user permissions that you control.",
  },
];

export default function AmazonAgencyPage() {
  const proof = caseStudies.filter((study) => study.marketplace === "Amazon");
  return (
    <div className="svx-page site-shell">
      <SiteHeader />
      <PageReveal />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              serviceJsonLd({
                name: "Amazon agency services",
                description: DESCRIPTION,
                path: PATH,
                serviceType: "Amazon agency",
              }),
              faqJsonLd(faqs),
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Amazon agency", path: PATH },
              ]),
            ]),
          }}
        />
        <section className="svx-hero">
          <div className="svx-hero-panel">
            <div className="svx-hero-bg" aria-hidden="true">
              <div className="svx-rings"><span /><span /><span /></div>
            </div>
            <div className="container">
              <nav className="svx-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">Amazon agency</span>
              </nav>
              <div className="svx-hero-grid">
                <div className="svx-hero-copy">
                  <h1 className="svx-h1">
                    <span className="svx-label svx-h1-kicker"><span className="svx-dot" aria-hidden="true" />Amazon agency for brands</span>
                    <span className="svx-h1-main">
                      THE AMAZON AGENCY
                      <br />
                      <span>PAID ON YOUR GROWTH.</span>
                    </span>
                  </h1>
                  <p className="svx-lead">
                    Go Massive runs the full Amazon channel for ecommerce brands:
                    account management, advertising, listings, creative and
                    launches. One team owns the result, and our fee is tied to
                    your profitable growth.
                  </p>
                  <ul className="svx-outcomes">
                    {["Amazon Ads Verified Partner", "Amazon SPN Verified Partner", "200+ accounts under management"].map((item, i) => (
                      <li key={item} style={{ "--i": i } as CSSProperties}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="svx-actions">
                    <Link href="/growth-audit" className="gm-button gm-button--red">
                      Get your growth plan <ArrowUpRight size={18} />
                    </Link>
                    <a href="#choose" className="svx-quiet">
                      How to choose an agency <ArrowRight size={17} />
                    </a>
                  </div>
                  <ReviewBadges inline />
                </div>
                <div className="svx-hero-art">
                  <ServiceFlow slug="amazon-account-management" />
                  <p className="svx-hero-note">SOFT FEES. SHARED UPSIDE. CLEAR OWNERSHIP.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-v2 svx-trust" aria-labelledby="aa-trust-title">
          <div className="container">
            <div className="trust-v2-head" data-reveal>
              <p className="section-label">Track record</p>
              <h2 id="aa-trust-title">THE EXPERIENCE <span>BEHIND THE EXECUTION.</span></h2>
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
            <nav className="svx-nav" aria-label="On this page" data-reveal>
              <a href="#services">What we run</a>
              <a href="#choose">How to choose</a>
              <a href="#compare">Agency vs in-house</a>
              <a href="#results">Results</a>
            </nav>
          </div>
        </section>

        <section className="section svx-summary" aria-labelledby="aa-summary-title">
          <div className="container">
            <div className="svx-head svx-summary-head" data-reveal>
              <div>
                <p className="section-label">Amazon agency</p>
                <h2 id="aa-summary-title">What does an Amazon agency do?</h2>
              </div>
              <div className="svx-summary-copy">
                <p>
                  An Amazon agency manages a brand&apos;s sales on Amazon: Seller
                  Central or Vendor Central operations, Amazon PPC advertising,
                  listing and search optimisation, A+ Content and Brand Store
                  creative, product launches, inventory planning and account
                  health. A full-service agency connects all of these, so one
                  decision does not undo another.
                </p>
                <p>
                  Go Massive has 7+ years of marketplace experience, 50+ brands
                  managed and $200M+ in cumulative revenue managed. We work on a
                  soft operating fee plus profit share, so we earn more only
                  when your Amazon business grows profitably.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section svx-guides" aria-labelledby="aa-services-title">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">What we run</p>
                <h2 id="aa-services-title">EVERY PART OF AMAZON.<br /><span>ONE ACCOUNTABLE TEAM.</span></h2>
              </div>
              <p>Take the full channel or start with the part that is holding growth back.</p>
            </div>
            <ul className="svx-guide-list aa-service-list" data-reveal>
              {amazonServices.map((item, i) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>
                    <span className="svx-guide-cat">0{i + 1}</span>
                    <strong>
                      {item.name}
                      <small>{serviceSeo[item.slug]?.description}</small>
                    </strong>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="choose" className="section aa-choose" aria-labelledby="aa-choose-title">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Buyer&apos;s guide</p>
                <h2 id="aa-choose-title">HOW TO CHOOSE<br /><span>AN AMAZON AGENCY.</span></h2>
              </div>
              <p>
                Seven things to check before you sign. Hold us to the same
                standard.
              </p>
            </div>
            <ol className="aa-criteria" data-reveal>
              {criteria.map(([title, copy], i) => (
                <li key={title}>
                  <span className="aa-num">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="compare" className="section aa-compare-section" aria-labelledby="aa-compare-title">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Comparison</p>
                <h2 id="aa-compare-title">AGENCY, FREELANCER<br /><span>OR IN-HOUSE?</span></h2>
              </div>
              <p>
                Each model can work. The right one depends on your catalogue,
                your team and how much of the channel you want to own.
              </p>
            </div>
            <div className="aa-compare-wrap" data-reveal>
              <table className="aa-compare">
                <caption className="sr-only">Amazon agency compared with a specialist agency, a freelancer and an in-house team</caption>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Factor</span></th>
                    {compareCols.map((col, i) => (
                      <th key={col} scope="col" className={i === 0 ? "aa-col-us" : undefined}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map(([label, cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((cell, i) => (
                        <td key={i} className={i === 0 ? "aa-col-us" : undefined}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="results" className="section svx-guides" aria-labelledby="aa-results-title">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Amazon results</p>
                <h2 id="aa-results-title">THE WORK.<br /><span>AND WHAT IT DELIVERED.</span></h2>
              </div>
              <p>Results reflect the combined scope of each engagement. Each case explains the context.</p>
            </div>
            <ul className="svx-guide-list" data-reveal>
              {proof.map((study) => (
                <li key={study.slug}>
                  <Link href={`/case-studies/${study.slug}`}>
                    <span className="svx-guide-cat">{study.metrics[0].value} · {study.metrics[0].label}</span>
                    <strong>{study.title}</strong>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/case-studies" className="gm-text-link svx-guides-all">All case studies <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section id="faq" className="section faq-red-section">
          <div className="container">
            <div className="faq-red faq-grid" data-reveal>
              <div>
                <p className="eyebrow">Amazon agency / FAQs</p>
                <h2 className="display-heading">
                  CLEAR ANSWERS.
                  <br />
                  <span>BEFORE YOU CHOOSE.</span>
                </h2>
                <p className="section-intro">
                  What brands ask most before hiring an Amazon agency.
                </p>
              </div>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>
                      {faq.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
