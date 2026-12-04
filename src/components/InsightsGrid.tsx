"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

export type InsightCard = {
  slug: string;
  title: string;
  description: string;
  platform: string;
  topic: string;
  date: string;
  dateTime: string;
  minutes: number;
};

/* Each platform gets its own colour and logo, so a reader can scan the
 * grid by marketplace at a glance. */
export const platforms: Record<string, { logo: string; tint: string }> = {
  Amazon: { logo: "amazon", tint: "#ff9900" },
  Walmart: { logo: "walmart", tint: "#0071dc" },
  eBay: { logo: "ebay", tint: "#e53238" },
  Shopify: { logo: "shopify", tint: "#5e8e3e" },
};

export function InsightCover({ platform, topic, large = false }: { platform: string; topic: string; large?: boolean }) {
  const p = platforms[platform];
  return (
    <div className={`in-cover${large ? " in-cover--large" : ""}`} style={{ "--tint": p?.tint ?? "#e91a24" } as CSSProperties}>
      {p && (
        <span className="in-cover-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/platforms/color/${p.logo}.svg`} alt="" />
        </span>
      )}
      <span className="in-cover-topic">{topic}</span>
    </div>
  );
}

function Card({ post, index }: { post: InsightCard; index: number }) {
  return (
    <Link href={`/blog/${post.slug}`} className="in-card" style={{ "--i": index } as CSSProperties}>
      <InsightCover platform={post.platform} topic={post.topic} />
      <div className="in-card-body">
        <p className="in-card-meta">
          <strong>{post.platform}</strong>
          <time dateTime={post.dateTime}>{post.date}</time>
        </p>
        <h3>{post.title}</h3>
        <p className="in-card-desc">{post.description}</p>
        <span className="in-card-foot">
          {post.minutes} min read
          <span className="in-card-go">Read <ArrowUpRight size={16} /></span>
        </span>
      </div>
    </Link>
  );
}

export function InsightsGrid({ posts }: { posts: InsightCard[] }) {
  const names = ["All", ...Object.keys(platforms).filter((n) => posts.some((p) => p.platform === n))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.platform === active);
  return (
    <>
      <div className="in-filters" role="group" aria-label="Filter articles by platform">
        {names.map((n) => (
          <button key={n} type="button" aria-pressed={n === active} onClick={() => setActive(n)}>
            {n !== "All" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/platforms/color/${platforms[n].logo}.svg`} alt="" />
            )}
            {n}
            <span>{n === "All" ? posts.length : posts.filter((p) => p.platform === n).length}</span>
          </button>
        ))}
      </div>
      <p className="in-count" role="status">{shown.length} {shown.length === 1 ? "article" : "articles"}{active !== "All" ? ` on ${active}` : ""}</p>
      <div className="in-grid" key={active}>
        {shown.map((post, i) => <Card key={post.slug} post={post} index={i} />)}
      </div>
    </>
  );
}
