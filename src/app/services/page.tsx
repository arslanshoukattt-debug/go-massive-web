import type { Metadata } from "next";
import Link from "next/link";
import { ServiceArtwork } from "../../components/ServiceArtwork";
import type { CSSProperties } from "react";
import { InView } from "../../components/InView";
import { StatCounter } from "../../components/StatCounter";
import { ReviewBadges } from "../../components/ReviewBadges";
import { PageReveal } from "../../components/PageReveal";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Target,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { agencyStats } from "../../lib/case-studies";
import { pageMetadata, breadcrumbJsonLd } from "../../lib/seo";
import { serviceGroups } from "../../lib/service-navigation";
import { services } from "../../lib/services";
export const metadata: Metadata = pageMetadata({
  title: "Ecommerce & Marketplace Growth Services | Go Massive",
  description:
    "Explore Amazon management, PPC, creative, Shopify, paid media and marketplace expansion. Dedicated expertise, soft fees and shared upside.",
  path: "/services",
});
const groupIcons = [Layers, Target, Sparkles, ShoppingBag];
export default function ServicesPage() {
  return (
    <div className="svx-page site-shell">
      <SiteHeader />
      <PageReveal />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
              ]),
            ),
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
                <span aria-current="page">Services</span>
              </nav>
              <div className="svx-hero-grid">
                <div className="svx-hero-copy">
                  <p className="svx-label"><span className="svx-dot" />Amazon, advertising and ecommerce</p>
                  <h1>
                    THE SERVICES YOU NEED.
                    <br />
                    <span>ONE ACCOUNTABLE TEAM.</span>
                  </h1>
                  <p className="svx-lead">
                    Manage your Amazon account, improve advertising or build a
                    better store. Start with the service your business needs now.
                  </p>
                  <div className="svx-actions">
                    <Link href="/growth-audit" className="gm-button gm-button--red">
                      Find your starting point <ArrowUpRight size={18} />
                    </Link>
                    <a href="#amazon-growth" className="svx-quiet">
                      Explore services <ArrowRight size={17} />
                    </a>
                  </div>
                  <ReviewBadges inline />
                </div>
                <div className="svx-map">
                  <div className="svx-map-top">
                    <span>Our services</span>
                    <b>Amazon to Shopify. <em>Managed together.</em></b>
                  </div>
                  {serviceGroups.map((group, i) => {
                    const Icon = groupIcons[i];
                    return (
                      <a href={`#${group.id}`} key={group.id} style={{ "--i": i } as CSSProperties}>
                        <span className="svx-map-icon"><Icon size={20} /></span>
                        <span className="svx-map-text">
                          <strong>{group.name}</strong>
                          <small>{group.description}</small>
                        </span>
                        <span className="svx-map-count">{group.items.length}</span>
                        <ArrowUpRight size={18} />
                      </a>
                    );
                  })}
                  <p>SOFT FEES. SHARED UPSIDE. NO DISCONNECTED TEAMS.</p>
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
            <nav className="svx-nav" aria-label="Service categories" data-reveal>
              {serviceGroups.map((group) => (
                <a key={group.id} href={`#${group.id}`}>{group.name}</a>
              ))}
            </nav>
          </div>
        </section>

        {serviceGroups.map((group, i) => (
          <section id={group.id} key={group.id} className={`section svx-group ${i % 2 === 0 ? "svx-group--paper" : "svx-group--dark"}`}>
            <div className="container">
              <div className="svx-group-head">
                <div data-reveal>
                  <p className="section-label">{group.name} <span className="svx-group-count">{group.items.length} services</span></p>
                  <h2 className="svx-h2">
                    {["AMAZON. EVERY DETAIL.", "REACH THE RIGHT PEOPLE.", "EARN THE FIRST CHOICE.", "SELL ON NEW CHANNELS."][i]}
                    <br />
                    <span>{["ONE COMMERCIAL PLAN.", "MAKE THE SPEND COUNT.", "GIVE THEM A REASON TO RETURN.", "WITH THE COSTS IN VIEW."][i]}</span>
                  </h2>
                  <p className="svx-intro">
                    {group.description} Choose a service below to see the scope
                    and process.
                  </p>
                </div>
                <div className="svx-group-art" data-reveal>
                  <ServiceArtwork slug={["amazon-account-management", "google-ads", "creative-direction", "shopify-development"][i]} />
                </div>
              </div>
              <InView className="svx-scope-grid svx-dir-grid" threshold={0.1}>
                {group.items.map((item, j) => (
                  <Link key={item.slug} href={`/services/${item.slug}`} className="svx-dir-card" style={{ "--i": j } as CSSProperties}>
                    <span className="svx-card-num"><ArrowUpRight size={18} /></span>
                    <h3>{item.name}</h3>
                    <small className="svx-dir-tag">{services[item.slug].visualTitle}</small>
                    <p>{services[item.slug].description}</p>
                    <span className="svx-dir-link">Explore the service <ArrowRight size={16} /></span>
                    <span className="svx-card-line" aria-hidden="true" />
                  </Link>
                ))}
              </InView>
            </div>
          </section>
        ))}

        <section className="section svx-start">
          <div className="container">
            <div className="svx-start-panel" data-reveal>
              <div>
                <p className="section-label">Not sure where to start?</p>
                <h2>
                  WHAT NEEDS TO CHANGE?
                  <br />
                  <span>LET’S START THERE.</span>
                </h2>
                <p>
                  We start with your products, channels and commercial
                  priorities. The scope follows the opportunity, with soft fees
                  and a shared interest in profitable growth.
                </p>
              </div>
              <Link href="/growth-audit" className="gm-button gm-button--red">
                Get your growth plan <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
