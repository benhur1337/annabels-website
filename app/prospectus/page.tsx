import type { Metadata } from "next";
import ProspectusReader from "@/components/prospectus/ProspectusReader";

// An unlisted, shareable route, deliberately outside the marketing layout and sitemap.
export const metadata: Metadata = {
  title: "Our Prospectus | Annabel’s Early Years",
  description: "Step inside Annabel’s Early Years. Explore our school prospectus.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function ProspectusPage() {
  return <ProspectusReader />;
}
