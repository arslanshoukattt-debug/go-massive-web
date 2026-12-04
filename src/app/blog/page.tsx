import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { ClosingCTA } from "../../components/Editorial";
import { InsightCover, InsightsGrid, type InsightCard } from "../../components/InsightsGrid";
import { pageMetadata } from "../../lib/seo";
import { SITE_URL } from "../../lib/site";
import { getPublishedPosts, formatPostDate, readingMinutes } from "../../lib/blog";
import "./blog.css";

export const metadata = pageMetadata({
  title: "Ecommerce & Marketplace Insights | Go Massive",
  description: "Platform changes explained for ecommerce brands. Practical analysis of marketplace updates, advertising and profitable growth from Go Massive.",
  path: "/blog",
});

export default async function BlogPage() {
  await connection();
  const cards: InsightCard[] = getPublishedPosts().map((post) => {
    const [platform, topic = ""] = post.category.split(" · ");
    return {
      slug: post.slug,
      title: post.title,
      description: post.description,
      platform,
      topic,
      date: formatPostDate(post.publishedAt),
      dateTime: post.publishedAt,
      minutes: readingMinutes(post),
    };
  });
  const [latest, ...rest] = cards;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Go Massive Insights",
    url: `${SITE_URL}/blog`,
    publisher: { "@type": "Organization", name: "Go Massive", url: SITE_URL },
    blogPost: cards.slice(0, 20).map((c) => ({ "@type": "BlogPosting", headline: c.title, url: `${SITE_URL}/blog/${c.slug}`, datePublished: c.dateTime })),
  };

  return (
    <div className="svx-page in-page site-shell">
      <SiteHeader />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <section className="svx-hero in-hero">
          <div className="svx-hero-panel">
            <div className="svx-hero-bg" aria-hidden="true" />
            <div className="container">
              <nav className="svx-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">Insights</span>
              </nav>
              <div className="in-hero-grid">
                <div>
                  <p className="svx-label"><span className="svx-dot" />The Go Massive journal</p>
                  <h1>COMMERCE CHANGES.<br /><span>STAY AHEAD.</span></h1>
                  <p className="svx-lead">
                    What changed. What it means for your business. What to do next.
                    Practical analysis for brands building profitable growth.
                  </p>
                </div>
                {latest && (
                  <Link href={`/blog/${latest.slug}`} className="in-latest">
                    <InsightCover platform={latest.platform} topic={latest.topic} large />
                    <div className="in-latest-body">
                      <p className="in-card-meta"><strong>Latest</strong><time dateTime={latest.dateTime}>{latest.date}</time></p>
                      <h2>{latest.title}</h2>
                      <span className="in-card-go">Read the article <ArrowUpRight size={17} /></span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section in-list">
          <div className="container">
            <div className="in-list-head">
              <h2>All articles</h2>
              <p>Guides for selling on Amazon, Walmart, eBay and Shopify.</p>
            </div>
            <InsightsGrid posts={rest} />
          </div>
        </section>
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
