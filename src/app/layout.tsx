import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./redesign.css";
import "./services.css";
import "./typography.css";
import "./commerce.css";
import "./hero-film.css";
import "./home-sections.css";
import "./service-v2.css";
import "./work-about.css";
import { SITE_URL } from "../lib/site";
import { ORGANIZATION_ID, WEBSITE_ID } from "../lib/seo";
import { ChatAssistant } from "../components/ChatAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Go Massive | Amazon & Ecommerce Growth Agency";
const SITE_DESCRIPTION =
  "Amazon and ecommerce growth agency: account management, PPC, Walmart, TikTok Shop and Shopify. 200+ accounts managed. Soft fees plus profit share.";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Go Massive",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const organizationJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: "Go Massive",
    alternateName: "Massive",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/go-massive.webp`,
    image: `${SITE_URL}/opengraph-image`,
    email: "info@go-massive.com",
    description:
      "Go Massive is an Amazon and ecommerce growth agency. It manages Amazon accounts, marketplace advertising, Walmart, TikTok Shop, eBay, Temu and Shopify for ecommerce brands, combining soft operating fees with profit share.",
    slogan: "We win when you grow. Literally.",
    knowsAbout: [
      "Amazon account management",
      "Amazon PPC advertising",
      "Amazon listing optimization",
      "Amazon A+ Content",
      "Walmart Marketplace",
      "TikTok Shop",
      "eBay",
      "Temu",
      "Shopify",
      "Google Ads",
      "Meta advertising",
      "Ecommerce SEO",
      "Email marketing",
    ],
    sameAs: [
      "https://www.linkedin.com/company/go-massive/",
      "https://clutch.co/profile/go-massive",
      "https://www.trustpilot.com/review/go-massive.com",
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "5900 Balcones Drive",
        addressLocality: "Austin",
        addressRegion: "TX",
        addressCountry: "US",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "info@go-massive.com",
      url: `${SITE_URL}/growth-audit`,
      availableLanguage: ["English"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Go Massive",
    url: SITE_URL,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="gm-skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
        <ChatAssistant />
        <Script id="google-analytics-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
if (!window.location.pathname.startsWith('/admin')) { gtag('config', 'G-F2825SYPBX'); } else { window['ga-disable-G-F2825SYPBX'] = true; }`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-F2825SYPBX" strategy="afterInteractive" />

      </body>
    </html>
  );
}
