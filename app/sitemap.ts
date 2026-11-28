import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig, staticPaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, path: string) =>
    `${siteConfig.url}/${locale}${path === "/" ? "" : path}`;

  return staticPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, url(l, path)]),
        ),
      },
    })),
  );
}
