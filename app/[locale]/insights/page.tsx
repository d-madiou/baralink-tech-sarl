import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { PageHero } from "@/components/sections/PageHero";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "insightsPage.meta" });
  return pageMetadata({
    locale,
    path: "/insights",
    title: t("title"),
    description: t("description"),
  });
}

// TODO(content): build this page
export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "insightsPage.hero" });
  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/images/blog-cover-1.webp"
      />
      <ComingSoon />
    </>
  );
}
