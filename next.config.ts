import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/case-studies/outdoor-leisure-marketplace-growth",
      destination: "/case-studies/wellnesse-amazon-growth",
      permanent: true,
    }, {
      source: "/:path*",
      has: [{ type: "host", value: "go-massive-web.vercel.app" }],
      destination: "https://www.go-massive.com/:path*",
      permanent: true,
    }];
  },
  async headers() {
    return ["/pay", "/pay/:path*", "/admin", "/admin/:path*"].map(source => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
    }));
  },
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
