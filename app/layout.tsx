import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { PhotoInteractions } from "@/components/PhotoInteractions";
import { siteUrl } from "@/lib/site";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/tenor-sans/latin-400.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");

  return {
    // Lets every page resolve canonical and Open Graph URLs to absolute ones.
    robots: { noimageindex: true },
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider><PhotoInteractions>{children}</PhotoInteractions></NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
