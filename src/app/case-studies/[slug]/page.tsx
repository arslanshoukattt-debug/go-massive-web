import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { ClosingCTA } from "../../../components/Editorial";
import { InView } from "../../../components/InView";
import { StatCounter } from "../../../components/StatCounter";
import { PageReveal } from "../../../components/PageReveal";
import { WorkCase, CaseMedia } from "../../../components/WorkCase";
import { caseStudies, getCaseStudy } from "../../../lib/case-studies";
import { ORGANIZATION_ID, breadcrumbJsonLd, pageMetadata } from "../../../lib/seo";
import { SITE_URL } from "../../../lib/site";

type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return study
    ? pageMetadata({
        title: `${study.label} Case Study | Go Massive`,
        description: study.summary,
        path: `/case-studies/${slug}`,
      })
    : {};
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const at = caseStudies.findIndex((s) => s.slug === slug);
  const related = [caseStudies[(at + 1) % caseStudies.length], caseStudies[(at + 2) % caseStudies.length]];
  const acts = [
    { id: "challenge", label: "The challenge", title: "Where it was stuck." },
    { id: "change", label: "What we changed", title: "The work." },
    { id: "outcome", label: "The outcome", title: "What it produced." },
  ];
  return (
    <div className="svx-page wk-page site-shell">
      <SiteHeader />
      <PageReveal />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Article",
                "@id": `${SITE_URL}/case-studies/${slug}#article`,
                headline: study.title,
                description: study.summary,
                url: `${SITE_URL}/case-studies/${slug}`,
                image: `${SITE_URL}/opengraph-image`,
                articleSection: "Case studies",
                about: [study.category, study.marketplace],
                author: { "@id": ORGANIZATION_ID },
                publisher: { "@id": ORGANIZATION_ID },
              },
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Case Studies", path: "/case-studies" },
                { name: study.label, path: `/case-studies/${slug}` },
              ]),
            ]),
          }}
        />
        <section className="svx-hero cs-hero">
          <div className="svx-hero-panel">
            <div className="svx-hero-bg" aria-hidden="true">
              <div className="svx-rings"><span /><span /><span /></div>
            </div>
            <div className="container">
              <Link href="/case-studies" className="cs-back"><ArrowLeft size={16} /> All case studies</Link>
              <div className="cs-hero-grid">
                <div>
                  <p className="svx-label"><span className="svx-dot" />{study.brand ? `${study.brand.name} · ` : ""}{study.category} · {study.marketplace}</p>
                  <h1>{study.title}</h1>
                  <p className="svx-lead">{study.summary}</p>
                </div>
                <div className="cs-hero-media">
                  <CaseMedia study={study} priority sizes="(max-width: 1100px) 100vw, 40vw" />
                </div>
              </div>
              <InView className="cs-metrics" threshold={0.2}>
                {study.metrics.map((m, i) => (
                  <div key={m.label} style={{ "--i": i } as CSSProperties}>
                    <strong><StatCounter value={m.value} /></strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </InView>
            </div>
          </div>
        </section>

        <section className="section cs-context">
          <div className="container">
            <dl className="cs-facts" data-reveal>
              {[
                ["Category", study.category],
                ["Marketplace", study.marketplace],
                ["Business stage", study.businessStage],
                ["Our scope", study.scope],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="wk-note">
              {study.brand
                ? `Shared with ${study.brand.name}’s agreement. Underlying account data remains confidential.`
                : "Client identity and underlying account data remain confidential."}
            </p>
          </div>
        </section>

        <section className="section cs-story">
          <div className="container cs-story-grid">
            <nav className="cs-acts" aria-label="Case sections">
              {acts.map((a, i) => (
                <a key={a.id} href={`#${a.id}`}><em>0{i + 1}</em>{a.label}</a>
              ))}
              <Link href="/services" className="cs-acts-link">Explore our services <ArrowUpRight size={15} /></Link>
            </nav>
            <div className="cs-story-body">
              <article id="challenge" className="cs-act" data-reveal>
                <p className="section-label">01 · {acts[0].label}</p>
                <h2>{acts[0].title}</h2>
                {study.challenge.map((item) => <p key={item}>{item}</p>)}
              </article>
              <article id="change" className="cs-act" data-reveal>
                <p className="section-label">02 · {acts[1].label}</p>
                <h2>{acts[1].title}</h2>
                <ol className="cs-steps">
                  {study.execution.map((item, i) => (
                    <li key={item} style={{ "--i": i } as CSSProperties}>
                      <span><Check size={16} /></span>
                      {item}
                    </li>
                  ))}
                </ol>
              </article>
              <article id="outcome" className="cs-act" data-reveal>
                <p className="section-label">03 · {acts[2].label}</p>
                <h2>{acts[2].title}</h2>
                {study.result.map((item) => <p key={item} className="cs-result">{item}</p>)}
              </article>
            </div>
          </div>
        </section>

        <section className="section cs-takeaway-section">
          <div className="container">
            <figure className="cs-takeaway" data-reveal>
              <p className="section-label">The takeaway</p>
              <blockquote>{study.takeaway}</blockquote>
            </figure>
          </div>
        </section>

        <section className="section wk-cases">
          <div className="container">
            <div className="svx-head" data-reveal>
              <div>
                <p className="section-label">More work</p>
                <h2>ANOTHER CHALLENGE.<br /><span>ANOTHER WAY FORWARD.</span></h2>
              </div>
              <Link href="/case-studies" className="svx-related-link">See all our work <ArrowUpRight size={17} /></Link>
            </div>
            <div className="wk-related" data-reveal>
              {related.map((item, i) => <WorkCase key={item.slug} study={item} index={i} compact />)}
            </div>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
