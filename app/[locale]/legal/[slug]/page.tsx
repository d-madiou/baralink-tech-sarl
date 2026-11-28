import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { PageHero } from "@/components/sections/PageHero";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { legalSlugs, type LegalSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    legalSlugs.map((slug) => ({ locale, slug })),
  );
}

async function resolve(params: Props["params"]) {
  const { locale, slug } = await params;
  if (
    !hasLocale(routing.locales, locale) ||
    !legalSlugs.includes(slug as LegalSlug)
  )
    notFound();
  setRequestLocale(locale);
  return { locale, slug: slug as LegalSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await resolve(params);
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({
    locale,
    path: `/legal/${slug}`,
    title: t(`${slug}.title`),
    description: t(`${slug}.description`),
  });
}

// TODO(legal): the legal texts must be written/validated by counsel (RCCM, NIF, host, publication director, data controller)
export default async function LegalPage({ params }: Props) {
  const { locale, slug } = await resolve(params);
  const t = await getTranslations({ locale, namespace: "legal" });
  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t(`${slug}.title`)}
        subtitle={t(`${slug}.description`)}
      />
      <ComingSoon body={t("draft")} />
    </>
  );
}
