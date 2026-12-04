import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ClosingCTA } from "./Editorial";
import { InView } from "./InView";
import { StatCounter } from "./StatCounter";
import { ReviewBadges } from "./ReviewBadges";
import { ServiceSteps } from "./ServiceSteps";
import { SoftFees } from "./SoftFees";
import { PageReveal } from "./PageReveal";
import { serviceArt } from "../lib/service-art";
import { ServiceArtwork } from "./ServiceArtwork";
import { ServiceVisual } from "./ServiceVisual";
import { breadcrumbJsonLd, serviceJsonLd } from "../lib/seo";
import { services, type ServiceContent } from "../lib/services";
import { caseStudies, agencyStats } from "../lib/case-studies";

export function ServicePage({ service }: { service: ServiceContent }) {
  const path = `/services/${service.slug}`;
  const art = serviceArt[service.visual];
  const proof = caseStudies.find((study) => study.slug === service.proofSlug);
  const faqs = [
    ...service.faqs,
    {
      question: "How do your fees work?",
      answer:
        "Soft operating fees support the team, tools and delivery. Profit share aligns our upside with profitable growth. Scope, baseline, measurement and commercial terms are agreed for your account before work begins.",
    },
    {
      question: "What happens after I request a growth audit?",
      answer:
        "You share your brand, channels and current challenge through our audit form. We review the context and discuss the opportunity, the priorities and whether the proposed scope is a useful fit.",
    },
  ];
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
                name: service.name,
                description: service.description,
                path,
              }),
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: service.name, path },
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
                <Link href="/services">Services</Link>
                <span>/</span>
                <span aria-current="page">{service.name}</span>
              </nav>
              <div className="svx-hero-grid">
                <div className="svx-hero-copy">
                  <p className="svx-label"><span className="svx-dot" />{service.groupName} · {service.name}</p>
                  <h1>
                    {service.title}
                    <br />
                    <span>{service.accent}</span>
                  </h1>
                  <p className="svx-lead">{service.description}</p>
                  <ul className="svx-outcomes">
                    {service.outcomes.map((outcome, i) => (
                      <li key={outcome} style={{ "--i": i } as CSSProperties}>
                        <Check size={15} />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <div className="svx-actions">
                    <Link href="/growth-audit" className="gm-button gm-button--red">
                      Get your growth plan <ArrowUpRight size={18} />
                    </Link>
                    <a href="#scope" className="svx-quiet">
                      Explore the service <ArrowRight size={17} />
                    </a>
                  </div>
                  <ReviewBadges inline />
                </div>
                <div className="svx-hero-art">
                  <ServiceVisual service={service} />
                  <p className="svx-hero-note">SOFT FEES. SHARED UPSIDE. CLEAR OWNERSHIP.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-v2 svx-trust" aria-labelledby="svx-trust-title">
          <div className="container">
            <div className="trust-v2-head" data-reveal>
              <p className="section-label">Track record</p>
              <h2 id="svx-trust-title">THE EXPERIENCE <span>BEHIND THE EXECUTION.</span></h2>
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
              <a href="#scope">What we do</a>
              <a href="#approach">How we work</a>
              <a href={proof ? "#service-results" : "#service-fit"}>
                {proof ? "Relevant results" : "Who it is for"}
              </a>
              <a href="#service-faq">Your questions</a>
            </nav>
          </div>
        </section>

        <section id="scope" className="section svx-scope">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Built for {service.name}</p>
                <h2>{service.problem}</h2>
              </div>
              <p>{service.problemCopy}</p>
            </div>
            <InView className="svx-scope-grid" threshold={0.15}>
              {service.scope.map((item, i) => (
                <article key={item.title} style={{ "--i": i } as CSSProperties}>
                  <span className="svx-card-num">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <span className="svx-card-line" aria-hidden="true" />
                </article>
              ))}
            </InView>
            <p className="svx-scope-note" data-reveal>
              Deliverables, responsibilities and fees are agreed before work
              starts.
            </p>
          </div>
        </section>

        <section id="approach" className="section pm-section">
          <div className="container">
            <div data-reveal><ServiceSteps
              name={service.name}
              title={<>{art.process}<br /><span>{art.processAccent}</span></>}
              steps={service.steps}
            /></div>
          </div>
        </section>

        {proof && (
          <section id="service-results" className="section svx-proof-section">
            <div className="container">
              <InView className="svx-proof" threshold={0.3}><div className="svx-proof-in" data-reveal>
                <div className="svx-proof-metric">
                  <span>{proof.category} / {proof.marketplace}</span>
                  <strong><StatCounter value={proof.metrics[0].value} /></strong>
                  <p>{proof.metrics[0].label}</p>
                  <small>{proof.scope}</small>
                </div>
                <div className="svx-proof-copy">
                  <p className="section-label">A relevant Go Massive engagement</p>
                  <h2>{proof.title}</h2>
                  <p>{proof.summary}</p>
                  <div className="svx-proof-metrics">
                    {proof.metrics.slice(1, 3).map((metric) => (
                      <div key={metric.label}>
                        <strong><StatCounter value={metric.value} /></strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="svx-proof-context">
                    Results reflect the combined scope of this engagement. Read
                    the case for the work and context behind them.
                  </p>
                  <Link href={`/case-studies/${proof.slug}`} className="gm-button gm-button--red">
                    Read the full case <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div></InView>
            </div>
          </section>
        )}

        <section id="service-fit" className="section svx-fit">
          <div className="container svx-fit-grid">
            <div data-reveal>
              <p className="section-label">Is this your next move?</p>
              <h2 className="svx-h2">
                THE RIGHT WORK.
                <br />
                <span>AT THE RIGHT STAGE.</span>
              </h2>
              <p className="svx-intro">
                Start with the constraint that matters. Connect adjacent
                services when there is a clear reason to do more.
              </p>
            </div>
            <InView className="svx-fit-list" threshold={0.3}>
              {service.audience.map((audience, i) => (
                <div key={audience} style={{ "--i": i } as CSSProperties}>
                  <span className="svx-fit-check"><Check size={18} /></span>
                  <h3>{audience}</h3>
                </div>
              ))}
            </InView>
          </div>
        </section>

        <section className="section fees-section">
          <div className="container">
            <div data-reveal><SoftFees /></div>
          </div>
        </section>

        <section id="service-faq" className="section faq-red-section">
          <div className="container">
            <div className="faq-red faq-grid" data-reveal>
              <div>
                <p className="eyebrow">{service.name} / FAQs</p>
                <h2 className="display-heading">
                  CLEAR ANSWERS.
                  <br />
                  <span>BEFORE WE START.</span>
                </h2>
                <p className="section-intro">
                  The details matter. Here is what to know before we discuss
                  your scope.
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

        <section className="section svx-related">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">Related services</p>
                <h2>THE NEXT STEP.<br /><span>WHEN YOU NEED IT.</span></h2>
              </div>
              <p>Services commonly combined with {service.name}.</p>
            </div>
            <div className="svx-related-grid" data-reveal>
              {service.related.map((slug) => {
                const item = services[slug];
                return (
                  <Link key={slug} href={`/services/${slug}`}>
                    <div className="svx-related-art">
                      <ServiceArtwork slug={slug} compact />
                    </div>
                    <span className="svx-related-group">{item.groupName}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <span className="svx-related-link">
                      Explore the service <ArrowUpRight size={17} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
