import type { NextConfig } from "next";

const permanent = (source: string, destination: string) => ({ source, destination, permanent: true });

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 for full-bleed backgrounds under a dark gradient (home carousel); 75 is the default everywhere else.
    qualities: [60, 75],
  },
  async redirects() {
    return [
      permanent("/gamrlab", "/lab"),
      permanent("/gamr-lab", "/lab"),
      ...["/team", "/vision", "/mission", "/why-now", "/assets"].map((s) => permanent(s, "/company")),
      permanent("/privacy-policy", "/privacy"),
      permanent("/terms-of-service", "/terms"),
      permanent("/blog", "/insights"),
      permanent("/blogs", "/insights"),
      permanent("/gamrtag", "/for-brands"),
      ...["/esports", "/creators", "/case-studies"].map((s) => permanent(s, "/for-brands#work")),
    ];
  },
};

export default nextConfig;
