import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/media/*/*": ["./media/**/*.webp"],
    "/admin/fun-run/bibs": [
      "./node_modules/@fontsource/tenor-sans/files/tenor-sans-latin-400-normal.woff2",
      "./node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff2",
      "./node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff2",
      "./public/images/logo.png",
      "./public/images/botanical/fern.svg",
    ],
  },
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
