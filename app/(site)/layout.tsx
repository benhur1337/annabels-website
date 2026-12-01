import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

/** Chrome for the public marketing site. /admin deliberately opts out. */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navigation />
      {children}
      <Footer />
    </>
  );
}
