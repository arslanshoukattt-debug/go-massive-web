import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReviewBadges } from "./ReviewBadges";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Go Massive home">
              <Image
                src="/brand/go-massive.webp"
                alt="Go Massive"
                width={240}
                height={34}
                sizes="240px"
              />
            </Link>
            <p>
              Amazon. Advertising.
              <br />
              Ecommerce.
              <br />
              Soft fees. Shared upside.
            </p>
            <a href="mailto:info@go-massive.com">
              info@go-massive.com <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <p className="eyebrow">Expertise</p>
            <ul>
              {[
                ["Amazon Agency", "/amazon-agency"],
                ["Amazon Management", "/services/amazon-account-management"],
                ["Amazon PPC", "/services/amazon-ppc"],
                ["Google Ads", "/services/google-ads"],
                ["Meta Ads", "/services/meta-ads"],
                ["Shopify Development", "/services/shopify-development"],
                ["All services", "/services"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Go Massive</p>
            <ul>
              {[
                ["Our work", "/case-studies"],
                ["About us", "/about"],
                ["Insights", "/blog"],
                ["Growth audit", "/growth-audit"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-locations">
            <p className="eyebrow">Two cities. One team.</p>
            <p>
              Austin, Texas
              <br />
              <span>United States</span>
            </p>
            <p>
              Lahore, Punjab
              <br />
              <span>Pakistan</span>
            </p>
            <a
              href="https://www.linkedin.com/company/go-massive/"
              target="_blank"
              rel="noreferrer"
            >
              Find us on LinkedIn <ArrowUpRight size={15} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="footer-reviews"><ReviewBadges inline /></div>
        {/* The name, set large across the full width (decorative). */}
        <svg className="footer-wordmark" viewBox="0 0 1000 150" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="fw-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff4b55" />
              <stop offset="1" stopColor="#b80f18" />
            </linearGradient>
            <linearGradient id="fw-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#5d656c" />
            </linearGradient>
          </defs>
          <text x="0" y="132" textLength="1000" lengthAdjust="spacingAndGlyphs">
            <tspan fill="url(#fw-red)">GO</tspan>
            <tspan fill="url(#fw-light)" dx="24">MASSIVE</tspan>
          </text>
        </svg>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Go Massive. All rights reserved.
          </span>
          <span>Amazon · Paid media · Ecommerce</span>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
