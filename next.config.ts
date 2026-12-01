import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/media/*/*": ["./media/**/*.webp"] },
  async headers() {
    return [{
      source: "/prospectus",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noimageindex" }],
    }];
  },
  images: {
    // Display copies are already sized. An optimizer cache would outlive a withdrawal.
    unoptimized: true,
    localPatterns: [],
    remotePatterns: [],
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
