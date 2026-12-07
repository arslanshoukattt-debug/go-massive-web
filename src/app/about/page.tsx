import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, Compass, HeartHandshake, Layers, LineChart, X } from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { InView } from "../../components/InView";
import { StatCounter } from "../../components/StatCounter";
import { PageReveal } from "../../components/PageReveal";
import { AgencyOrbit, CityClock, ExpectPanels } from "../../components/AboutParts";
import { agencyStats } from "../../lib/case-studies";
import { pageMetadata } from "../../lib/seo";
import { ContactButtons, ContactCards } from "../../components/ContactActions";

export const metadata: Metadata = pageMetadata({
  title: "About Go Massive | Amazon & Ecommerce Agency",
  description:
    "Go Massive manages Amazon accounts, paid advertising and ecommerce stores with soft fees and profit share. Based in Austin and Lahore.",
  path: "/about",
});

/* The comparison, in plain words: what a typical agency does next to what we do. */
const models: [string, string, string][] = [
  ["How fees work", "A heavy retainer, paid whatever happens.", "Modest operating fees that support the team, tools and delivery."],
  ["Where the upside comes from", "Activity: hours, deliverables or a share of spend.", "A share of profitable growth, with the baseline and definition agreed first."],
  ["Who owns the work", "Strategy, ads and creative split between suppliers.", "One accountable team across strategy, execution and reporting."],
  ["What reporting tells you", "What was done this month.", "What changed, what worked, what did not and what we recommend next."],
];

const reasons = [
  { icon: Layers, title: "One team instead of five suppliers.", copy: "Strategy, listings, ads, creative and reporting sit with one team. You have one place to ask, and one team accountable for the result." },
  { icon: LineChart, title: "Growth you can see in your profit.", copy: "We plan around your margins, stock and demand, so growth shows up in profit, not only in revenue or ad spend." },
  { icon: HeartHandshake, title: "We do well only when you do.", copy: "Modest operating fees and an agreed share of profitable growth. Our upside comes from your results, not from hours billed." },
  { icon: Compass, title: "You always know the next move.", copy: "Every report says what changed, what worked, what did not, and what we recommend next. No dashboards to decode." },
];

const channels = [
  { title: "Marketplaces", copy: "Account management, listings, catalogue and marketplace ads.", logos: [["Amazon", "amazon"], ["Walmart", "walmart"], ["TikTok Shop", "tiktok"], ["eBay", "ebay"]], href: "/services#amazon-growth" },
  { title: "Advertising", copy: "Search, shopping and social campaigns, with budgets set against your margins.", logos: [["Amazon Ads", "amazon"], ["Google Ads", "googleads"], ["Meta", "meta"]], href: "/services#performance-marketing" },
  { title: "Your own store", copy: "Shopify stores and email that brings customers back to buy again.", logos: [["Shopify", "shopify"], ["Klaviyo", "klaviyo"], ["Email", "gmail"]], href: "/services#commerce-expansion" },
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
              <p className="ab-pill">This is Go Massive</p>
              <h1>YOUR BUSINESS.<br /><span>OUR RESPONSIBILITY.</span></h1>
              <p className="ab-lead">
                Go Massive is an ecommerce growth team for brand owners and
                manufacturers. We run your marketplaces, advertising and online
                store as one team, and we measure ourselves by one thing: whether
                your business grows profitably.
              </p>
              <div className="ab-actions">
                <ContactButtons />
                <Link href="/case-studies" className="ab-quiet">See our work <ArrowRight size={17} /></Link>
              </div>
            </div>
            <AgencyOrbit stats={[
              { value: agencyStats[0].value, label: "Brands managed" },
              { value: agencyStats[2].value, label: "Revenue managed" },
              { value: agencyStats[3].value, label: "Client retention" },
            ]} />
          </div>
        </section>

        <section className="section ab-why">
          <div className="container">
            <div className="ab-why-head" data-reveal>
              <div>
                <p className="section-label">Why brands choose us</p>
                <h2>A TEAM THAT CARES<br /><span>ABOUT YOUR GROWTH.</span></h2>
              </div>
              <p className="svx-intro">
                You built the brand. You should not have to chase five agencies to
                grow it. We take the work off your plate and treat your margins,
                customers and long-term plans as seriously as you do.
              </p>
            </div>
            <div className="ab-why-grid">
              {reasons.map(({ icon: Icon, title, copy }) => (
                <article key={title} className="ab-why-card" data-reveal>
                  <span className="ab-why-icon"><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ab-channels">
          <div className="container">
            <div className="ab-why-head" data-reveal>
              <div>
                <p className="section-label">Where we grow you</p>
                <h2>ONE TEAM.<br /><span>EVERY CHANNEL YOU SELL ON.</span></h2>
              </div>
              <p className="svx-intro">From marketplaces to ads to your own store, the same team plans and runs the work, so every channel pulls in the same direction.</p>
            </div>
            <div className="ab-channel-grid">
              {channels.map((c) => (
                <Link key={c.title} href={c.href} className="ab-channel" data-reveal>
                  <h3>{c.title}</h3>
                  <p>{c.copy}</p>
                  <ul className="ab-channel-logos">
                    {c.logos.map(([name, file]) => (
                      <li key={name} title={name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/platforms/color/${file}.svg`} alt={name} />
                      </li>
                    ))}
                  </ul>
                  <span className="ab-channel-go">See the services <ArrowUpRight size={16} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section ab-compare">
          <div className="container">
            <div className="ab-why-head" data-reveal>
              <div>
                <p className="section-label">Go Massive vs a typical agency</p>
                <h2>THE DIFFERENCE,<br /><span>IN PLAIN TERMS.</span></h2>
              </div>
              <p className="svx-intro">Most agencies are paid for activity. We are built to be paid for results. Here is what that changes for you.</p>
            </div>
            <div className="ab-vs">
              <div className="ab-vs-col ab-vs-col--them" data-reveal>
                <p className="ab-vs-title">A typical agency</p>
                <ul>
                  {models.map(([topic, usual]) => (
                    <li key={topic}><X size={18} aria-hidden="true" /><div><span>{topic}</span>{usual}</div></li>
                  ))}
                </ul>
              </div>
              <div className="ab-vs-col ab-vs-col--us" data-reveal>
                <p className="ab-vs-title">Go Massive</p>
                <ul>
                  {models.map(([topic, , ours]) => (
                    <li key={topic}><Check size={18} aria-hidden="true" /><div><span>{topic}</span>{ours}</div></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="ab-real" aria-labelledby="ab-real-title">
          <div className="container">
            <p className="ab-real-label" data-reveal>The real team behind the work</p>
            <h2 id="ab-real-title" className="ab-real-title" data-reveal>
              Most agencies sell the work.<br />
              <span>We do the work.</span>
            </h2>
            <div className="ab-real-grid">
              <div className="ab-real-story" data-reveal>
                <p>
                  Plenty of marketing agencies win the client, then hand the
                  account to someone else to run. You lose sight of who is doing
                  the work, and nobody has full control of the result.
                </p>
                <p className="ab-real-strong">
                  Go Massive is the operating team behind the brands we grow. Our
                  own people run your account every day, so we keep full control
                  of the work and full responsibility for the outcome.
                </p>
              </div>
              <ul className="ab-real-points">
                {[
                  ["Our own team", "The people you meet are the people doing the work."],
                  ["Hands on every day", "Listings, catalogue, ads, creative and reporting, run by us."],
                  ["Full control", "One team holds the account, so nothing gets lost between suppliers."],
                ].map(([t, c]) => (
                  <li key={t} data-reveal>
                    <Check size={20} aria-hidden="true" />
                    <div><strong>{t}</strong><span>{c}</span></div>
                  </li>
                ))}
              </ul>
            </div>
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
                  <circle r="5" className="ab-dot"><animateMotion dur="6s" repeatCount="indefinite" path="M0 50 C 60 0, 140 0, 200 50" /></circle>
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
        <section className="section ab-contact">
          <div className="container">
            <div className="ab-why-head" data-reveal>
              <div>
                <p className="section-label">Get in touch</p>
                <h2>NOT READY FOR A CALL?<br /><span>JUST SAY HELLO.</span></h2>
              </div>
              <p className="svx-intro">Ask us anything first. Find out how we work and whether we are the right fit before you commit any time.</p>
            </div>
            <ContactCards />
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
