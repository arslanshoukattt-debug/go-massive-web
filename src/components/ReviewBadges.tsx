import Image from "next/image";
import { visibleReviewProfiles as reviewProfiles, type ReviewProfile } from "../lib/reviews";

const countText = (p: ReviewProfile) => `${p.count} ${p.count === 1 ? "review" : "reviews"}`;
const label = (p: ReviewProfile) => `${p.name}: ${p.rating} out of 5${p.showCount ? `, ${countText(p)}` : ""}. Opens in a new tab.`;

export function ReviewBadges({ footer = false, inline = false }: { footer?: boolean; inline?: boolean }) {
  if (inline) {
    // One narrow text line for the hero: no boxes, no logos, no date note.
    return <p className="review-inline" aria-label="Independent client reviews">
      {reviewProfiles.map(profile => <a key={profile.name} className="review-inline-item" href={profile.url} target="_blank" rel="noopener noreferrer nofollow" aria-label={label(profile)}>
        <strong>{profile.name}</strong>
        <span className="review-stars" aria-hidden="true"><span>★★★★★</span><span style={{ width: `${profile.rating / 5 * 100}%` }}>★★★★★</span></span>
        <span>{profile.rating.toFixed(1)}{profile.showCount && ` · ${countText(profile)}`}</span>
      </a>)}
    </p>;
  }
  return <div className={`review-proof ${footer ? "review-proof--footer" : ""}`} aria-label="Independent client reviews">
    <div className="review-badges">
      {reviewProfiles.map(profile => <a key={profile.name} className="review-badge" href={profile.url} target="_blank" rel="noopener noreferrer nofollow" aria-label={label(profile)}>
        <span className="review-brand">{profile.logo && <Image src={profile.logo} alt={profile.name === "Clutch" ? "Clutch" : ""} width={profile.name === "Clutch" ? 92 : 24} height={profile.name === "Clutch" ? 43 : 24} loading="lazy" />}{profile.name !== "Clutch" && profile.name}</span>
        <span className="review-stars" aria-hidden="true"><span>★★★★★</span><span style={{ width: `${profile.rating / 5 * 100}%` }}>★★★★★</span></span>
        <span className="review-score"><strong>{profile.rating.toFixed(1)}/5</strong>{profile.showCount && ` · ${countText(profile)}`}</span>
      </a>)}
    </div>
    <p className="review-date">Ratings checked: {reviewProfiles.map(profile => `${profile.name} ${new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(profile.checkedAt))}`).join("; ")}. See the latest reviews on each platform.</p>
  </div>;
}
