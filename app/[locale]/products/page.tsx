import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "productsPage.meta" });
  return pageMetadata({
    locale,
    path: "/products",
    title: t("title"),
    description: t("description"),
  });
}

// TODO(content): dedicated BaraLink app page (screens, features, FAQ, download link)
export default async function ProductsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "productsPage.hero" });
  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <ProductShowcase showLink={false} />
      <CtaBanner />
    </>
  );
}
