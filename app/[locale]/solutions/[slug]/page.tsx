import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { AudienceSolution } from "@/components/sections/AudienceSolution";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { PageHero } from "@/components/sections/PageHero";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { audienceImages, audienceSlugs, type AudienceSlug } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    audienceSlugs.map((slug) => ({ locale, slug })),
  );
}

async function resolve(params: Props["params"]) {
  const { locale, slug } = await params;
  if (
    !hasLocale(routing.locales, locale) ||
    !audienceSlugs.includes(slug as AudienceSlug)
  )
    notFound();
  setRequestLocale(locale);
  return { locale, slug: slug as AudienceSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await resolve(params);
  const t = await getTranslations({ locale, namespace: "audiences.items" });
  return pageMetadata({
    locale,
    path: `/solutions/${slug}`,
    title: t(`${slug}.title`),
    description: t(`${slug}.description`),
  });
}

export default async function SolutionPage({ params }: Props) {
  const { locale, slug } = await resolve(params);
  if (slug !== "individuals") return <AudienceSolution audience={slug} />;
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero
        eyebrow={t("solutions.eyebrow")}
        title={t(`audiences.items.${slug}.title`)}
        subtitle={t(`audiences.items.${slug}.description`)}
        image={audienceImages[slug]}
        icon={<ServiceIcon name={slug} className="size-12" />}
        variant="background"
      />
      <ComingSoon />
    </>
  );
}
