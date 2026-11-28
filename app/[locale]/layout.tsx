import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { alternatesFor } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "../globals.css";

// Geist (Vercel's typeface): one family for headings and text, Geist Mono for labels.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("siteTitle"), template: t("titleTemplate") },
    description: t("siteDescription"),
    applicationName: siteConfig.name,
    alternates: alternatesFor(locale, "/"),
    openGraph: { siteName: siteConfig.name, type: "website" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: ReactNode }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "a11y" });
  const tm = await getTranslations({ locale, namespace: "meta" });

  // TODO(seo): complete the Organization data (logo URL, legal ID/RCCM, real contacts, social profiles)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: tm("siteDescription"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      addressCountry: siteConfig.contact.address.countryCode,
    },
    areaServed: ["GN", "West Africa"],
    knowsLanguage: ["fr", "en"],
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-navy px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <SiteHeader />
          {/* Vertical guide lines on the content edges (decorative) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
          >
            <div className="container-site h-full">
              <div className="h-full border-x border-midnight/[0.05]" />
            </div>
          </div>
          <main id="main" className="relative z-[1] flex-1">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
