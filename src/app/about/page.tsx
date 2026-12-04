import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { InView } from "../../components/InView";
import { StatCounter } from "../../components/StatCounter";
import { PageReveal } from "../../components/PageReveal";
import { AlignmentVisual, CityClock, ExpectPanels } from "../../components/AboutParts";
import { agencyStats } from "../../lib/case-studies";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Go Massive | Amazon & Ecommerce Agency",
  description:
    "Go Massive manages Amazon accounts, paid advertising and ecommerce stores with soft fees and profit share. Based in Austin and Lahore.",
  path: "/about",
});

const models: [string, string, string][] = [
  ["How fees work", "A heavy retainer, paid whatever happens.", "Modest operating fees that support the team, tools and delivery."],
  ["Where the upside comes from", "Activity: hours, deliverables or a share of spend.", "A share of profitable growth, with the baseline and definition agreed first."],
  ["Who owns the work", "Strategy, ads and creative split between suppliers.", "One accountable team across strategy, execution and reporting."],
  ["What reporting tells you", "What was done this month.", "What changed, what worked, what did not and what we recommend next."],
];

const expect: [string, string][] = [
  ["Build profitable growth", "Start with product margins, customer demand and operational capacity. Prioritise work that can improve the business, not simply increase activity."],
  ["Share the incentive", "Keep operating fees modest and agree how profitable growth is measured. Our profit share gives us a reason to care about the same outcome you do."],
  ["Own the work", "Connect strategy with daily execution. Explain what changed, what worked and what needs attention, with clear responsibility for the next step."],
];

export default function AboutPage() {
  return (
    <div className="svx-page ab-page site-shell">
      <SiteHeader />
      <PageReveal />
      <main id="main">
        <section className="ab-hero">
          <div className="container ab-hero-grid">
            <div className="ab-hero-copy">
              <nav className="ab-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">About</span></nav>
              <p className="ab-pill"><span className="svx-dot" />This is Go Massive</p>
              <h1>YOUR BUSINESS.<br /><span>OUR RESPONSIBILITY.</span></h1>
              <p className="ab-lead">
                Go Massive is an ecommerce growth agency for brands and
                manufacturers. We bring marketplace operations, advertising and
                creative together, with soft operating fees and profit share that
                ties our success to yours.
              </p>
              <div className="ab-actions">
                <Link href="/growth-audit" className="gm-button gm-button--red">Let’s talk growth <ArrowUpRight size={18} /></Link>
                <Link href="/case-studies" className="ab-quiet">See our work <ArrowRight size={17} /></Link>
              </div>
            </div>
            <AlignmentVisual />
          </div>
        </section>

        <section className="section ab-vision">
          <div className="container ab-vision-grid">
            <div className="ab-vision-side">
              <p className="section-label">Our vision</p>
              <h2>GROWING BRANDS.<br /><span>SHARING SUCCESS.</span></h2>
              <div className="ab-vision-photo" data-reveal>
                <Image src="/images/commerce-operations.webp" alt="Illustration of hands-on ecommerce planning with product packaging, creative materials and a laptop" fill sizes="(max-width: 900px) 100vw, 40vw" />
                <span>Strategy. Creative. Operations.</span>
              </div>
            </div>
            <div className="ab-vision-text">
              <p data-reveal>
                Our vision is a better agency relationship: <mark>one where the
                brand’s profitable growth determines the agency’s success.</mark>
              </p>
              <p data-reveal>
                We want ambitious businesses to have a team that treats their
                margins, customers and long-term potential as seriously as they do.
              </p>
              <p data-reveal>
                We put that belief into practice through soft operating fees, an
                agreed profit share and one team across strategy and delivery.
                <mark> We build the plan around your business, take responsibility
                for the work and make the results clear.</mark>
              </p>
              <Link href="/services" className="ab-quiet ab-quiet--dark" data-reveal>Explore our services <ArrowUpRight size={18} /></Link>
            </div>
          </div>
        </section>

        <section className="section ab-models">
          <div className="container">
            <div className="ab-models-head" data-reveal>
              <p className="section-label">Why we are built this way</p>
              <h2>TWO WAYS TO RUN<br /><span>AN AGENCY.</span></h2>
            </div>
            <InView className="ab-table" threshold={0.2}>
              <div className="ab-table-head" aria-hidden="true">
                <span />
                <span>The usual model</span>
                <span className="ab-us">Go Massive</span>
              </div>
              {models.map(([topic, usual, ours], i) => (
                <div key={topic} className="ab-row" style={{ "--i": i } as CSSProperties}>
                  <strong>{topic}</strong>
                  <p className="ab-usual"><Minus size={16} aria-hidden="true" /><span><span className="sr-only">The usual model: </span>{usual}</span></p>
                  <p className="ab-ours"><Check size={16} aria-hidden="true" /><span><span className="sr-only">Go Massive: </span>{ours}</span></p>
                </div>
              ))}
            </InView>
          </div>
        </section>

        <section className="section ab-expect">
          <div className="container">
            <div className="ab-expect-head" data-reveal>
              <div>
                <p className="section-label">Our mission in practice</p>
                <h2 className="svx-h2">WHAT YOU CAN<br /><span>EXPECT FROM US.</span></h2>
              </div>
              <p className="svx-intro">Three commitments that shape every account, whatever the channel or scope.</p>
            </div>
            <div data-reveal><ExpectPanels items={expect} /></div>
          </div>
        </section>

        <section className="ab-numbers" aria-label="Track record">
          <InView className="container ab-numbers-row" threshold={0.4}>
            {agencyStats.map((s, i) => (
              <div key={s.label} style={{ "--i": i } as CSSProperties}>
                <strong><StatCounter value={s.value} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </InView>
        </section>

        <section className="section ab-cities">
          <div className="container">
            <div className="ab-expect-head" data-reveal>
              <div>
                <p className="section-label">Where we work</p>
                <h2 className="svx-h2">TWO CITIES.<br /><span>ONE CONNECTED TEAM.</span></h2>
              </div>
              <p className="svx-intro">Our team works from Austin and Lahore, supporting brands across marketplaces.</p>
            </div>
            <div className="ab-city-row" data-reveal>
              <article className="ab-city">
                <span className="ab-city-tag">United States</span>
                <h3>Austin, Texas.</h3>
                <CityClock zone="America/Chicago" />
              </article>
              <div className="ab-bridge" aria-hidden="true">
                <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                  <path d="M0 50 C 60 0, 140 0, 200 50" className="ab-bridge-path" />
                  <circle r="5" className="ab-dot"><animateMotion dur="3s" repeatCount="indefinite" path="M0 50 C 60 0, 140 0, 200 50" /></circle>
                  <circle r="5" className="ab-dot ab-dot--light"><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="M0 50 C 60 0, 140 0, 200 50" /></circle>
                </svg>
                <span>One team</span>
              </div>
              <article className="ab-city ab-city--dark">
                <span className="ab-city-tag">Pakistan</span>
                <h3>Lahore, Punjab.</h3>
                <CityClock zone="Asia/Karachi" />
              </article>
            </div>
            <a className="ab-quiet ab-quiet--dark ab-linkedin" href="https://www.linkedin.com/company/go-massive/" target="_blank" rel="noreferrer" data-reveal>
              Find us on LinkedIn <ArrowUpRight size={17} /><span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
