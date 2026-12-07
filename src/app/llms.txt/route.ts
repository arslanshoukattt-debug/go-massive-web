import { SITE_URL } from "../../lib/site";
import { serviceGroups } from "../../lib/service-navigation";
import { services } from "../../lib/services";
import { serviceSeo } from "../../lib/service-seo";
import { agencyStats, caseStudies } from "../../lib/case-studies";
import { getPublishedPosts } from "../../lib/blog";

// llms.txt: a plain-language map of the site for AI assistants and answer
// engines (https://llmstxt.org). Built from the same data as the pages, so
// it never drifts from what the site says.
export const dynamic = "force-dynamic";

export function GET() {
  const lines: string[] = [
    "# Go Massive",
    "",
    "> Go Massive is an Amazon and ecommerce growth agency with 7+ years of operating experience. It manages Amazon accounts, marketplace advertising, Walmart, TikTok Shop, eBay, Temu and Shopify for ecommerce brands. Engagements combine a soft operating fee with profit share, so the agency earns more only when the client grows profitably.",
    "",
    `Track record: ${agencyStats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join("; ")}.`,
    "Credentials: Amazon Ads Verified Partner, Amazon Service Provider Network (SPN) Verified Partner, Amazon SAS Core, Google Ads Partner. Rated 5.0 on Clutch.",
    "Offices: Austin, Texas, United States and Lahore, Pakistan. Contact: info@go-massive.com.",
    `Start here: [Book a growth audit](${SITE_URL}/growth-audit)`,
    "",
  ];

  for (const group of serviceGroups) {
    lines.push(`## Services: ${group.name}`, "");
    for (const item of group.items) {
      const seo = serviceSeo[item.slug];
      const service = services[item.slug];
      const summary = seo ? seo.summary[0] : service.description;
      lines.push(`- [${seo?.keyword ?? item.name}](${SITE_URL}/services/${item.slug}): ${summary}`);
    }
    lines.push("");
  }

  lines.push("## Case studies", "");
  for (const study of caseStudies) {
    const metrics = study.metrics.map((m) => `${m.value} ${m.label}`).join(", ");
    lines.push(`- [${study.title}](${SITE_URL}/case-studies/${study.slug}): ${study.category}, ${study.marketplace}. ${metrics}.`);
  }
  lines.push("");

  lines.push("## Guides", "");
  for (const post of getPublishedPosts()) {
    lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`);
  }
  lines.push("");

  lines.push(
    "## Company",
    "",
    `- [About Go Massive](${SITE_URL}/about)`,
    `- [All services](${SITE_URL}/services)`,
    `- [Amazon agency: services, how to choose and agency vs in-house](${SITE_URL}/amazon-agency)`,
    `- [Case studies](${SITE_URL}/case-studies)`,
    `- [Contact](${SITE_URL}/contact)`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
