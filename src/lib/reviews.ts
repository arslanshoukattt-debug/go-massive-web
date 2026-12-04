export type ReviewProfile = {
  name: string;
  logo?: string;
  url: string;
  reviewUrl: string;
  rating: number;
  count: number;
  checkedAt: string;
  /* Hidden profiles stay on file but are not shown anywhere on the site. */
  show: boolean;
  /* The review count is shown only once there are enough reviews to help. */
  showCount: boolean;
};

// Public-profile snapshots; replace with official account widgets when supplied.
// Google is intentionally absent until the correct business profile is verified.
// Dec 2026, owner's call: Trustpilot is hidden and Clutch shows stars and score
// only, until there are 10-15 reviews and the Trustpilot rating improves.
export const reviewProfiles: ReviewProfile[] = [
  { name: "Clutch", logo: "/reviews/clutch.png", url: "https://clutch.co/profile/go-massive", reviewUrl: "https://review.clutch.co/review?provider_id=53265bc9-6df4-4a81-b442-8e9b7b349203", rating: 5, count: 1, checkedAt: "2026-10-02", show: true, showCount: false },
  { name: "Trustpilot", logo: "/reviews/trustpilot.svg", url: "https://www.trustpilot.com/review/go-massive.com", reviewUrl: "https://www.trustpilot.com/evaluate/go-massive.com", rating: 3.8, count: 2, checkedAt: "2026-10-17", show: false, showCount: false },
];

export const visibleReviewProfiles = reviewProfiles.filter((profile) => profile.show);
