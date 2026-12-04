import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { StatCounter } from "./StatCounter";
import type { CaseStudy } from "../lib/case-studies";

export function caseImage(study: CaseStudy) {
  if (study.brand) return study.brand.images[0];
  if (study.category === "Outdoor and leisure") return "/images/outdoor-editorial.webp";
  if (study.category === "Food and beverage") return "/images/food-editorial.webp";
  if (study.category === "Home and furniture") return "/images/furniture-editorial.webp";
  return "/images/commerce-editorial.webp";
}

/* A named brand gets its own stage: the real listing images we built, on
 * the brand's colour. Anonymous cases keep an editorial photo. */
export function CaseMedia({ study, sizes, priority = false }: { study: CaseStudy; sizes: string; priority?: boolean }) {
  if (!study.brand) return <Image src={caseImage(study)} alt="" fill priority={priority} sizes={sizes} />;
  const { images, tint, name } = study.brand;
  return (
    <div className={`wk-stage wk-stage--${images.length > 1 ? "pair" : "single"}`} style={{ "--tint": tint } as CSSProperties}>
      <span className="wk-stage-blur" aria-hidden="true"><Image src={images[0]} alt="" fill sizes="200px" /></span>
      {images.slice(0, 2).map((src, i) => (
        <span key={src} className={`wk-tile wk-tile--${i}`}>
          <Image src={src} alt={i === 0 ? `${name} product listing image` : ""} fill priority={priority && i === 0} sizes="(max-width: 900px) 50vw, 22vw" />
        </span>
      ))}
    </div>
  );
}

/* One engagement as a wide editorial row: image, lead result, the work. */
export function WorkCase({ study, index = 0, compact = false }: { study: CaseStudy; index?: number; compact?: boolean }) {
  const tags = study.scope.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <Link href={`/case-studies/${study.slug}`} className={`wk-case${study.brand ? " wk-case--brand" : ""}${index % 2 ? " wk-case--flip" : ""}${compact ? " wk-case--compact" : ""}`} style={{ "--i": index } as CSSProperties}>
      <div className="wk-case-media">
        <CaseMedia study={study} sizes="(max-width: 900px) 100vw, 45vw" />
        <span className="wk-case-chip">{study.category} · {study.marketplace}</span>
        <div className="wk-case-lead">
          <strong><StatCounter value={study.metrics[0].value} /></strong>
          <span>{study.metrics[0].label}</span>
        </div>
      </div>
      <div className="wk-case-body">
        <p className="wk-case-label">
          {study.brand && <span className="wk-logo"><Image src={study.brand.logo} alt="" width={160} height={40} sizes="160px" /></span>}
          {study.label}
        </p>
        <h3>{study.title}</h3>
        {!compact && <p className="wk-case-summary">{study.summary}</p>}
        {!compact && study.metrics.length > 1 && (
          <div className="wk-case-metrics">
            {study.metrics.slice(1, 4).map((m) => (
              <div key={m.label}>
                <strong><StatCounter value={m.value} /></strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        {!compact && (
          <ul className="wk-case-tags">
            {tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        <span className="wk-case-link">Read the case <ArrowUpRight size={17} /></span>
      </div>
    </Link>
  );
}
