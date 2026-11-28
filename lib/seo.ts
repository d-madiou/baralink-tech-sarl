import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

function localizedUrl(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return `${siteConfig.url}/${locale}${clean}`;
}

export function alternatesFor(locale: Locale, path: string) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedUrl(l, path);
  languages["x-default"] = localizedUrl(routing.defaultLocale, path);
  return { canonical: localizedUrl(locale, path), languages };
}

/**
 * Per-page metadata. The Open Graph image comes from app/[locale]/opengraph-image.tsx.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: localizedUrl(locale, path),
      locale: locale === "fr" ? "fr_GN" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
