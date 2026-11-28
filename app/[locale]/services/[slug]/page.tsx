import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { PageHero } from "@/components/sections/PageHero";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { serviceImages, serviceSlugs, type ServiceSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({ locale, slug })),
  );
}

async function resolve(params: Props["params"]) {
  const { locale, slug } = await params;
  if (
    !hasLocale(routing.locales, locale) ||
    !serviceSlugs.includes(slug as ServiceSlug)
  )
    notFound();
  setRequestLocale(locale);
  return { locale, slug: slug as ServiceSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await resolve(params);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: t(`services.items.${slug}.title`),
    description: `${t(`services.items.${slug}.short`)} ${t("serviceDetail.metaSuffix")}`,
  });
}

// TODO(content): full service page (offer detail, approach, FAQ, related work)
export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await resolve(params);
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero
        eyebrow={t("nav.services")}
        title={t(`services.items.${slug}.title`)}
        subtitle={t(`services.items.${slug}.description`)}
        image={serviceImages[slug]}
      />
      <ComingSoon />
    </>
  );
}
