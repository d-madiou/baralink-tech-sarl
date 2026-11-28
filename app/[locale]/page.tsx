import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ValuePoints } from "@/components/sections/ValuePoints";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return {
    ...pageMetadata({
      locale,
      path: "/",
      title: t("title"),
      description: t("description"),
    }),
    title: { absolute: `BaraLink Technologies · ${t("title")}` },
  };
}

export default async function HomePage({ params }: LocaleParams) {
  await resolveLocale(params);
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <AudienceGrid />
      <ProcessSteps />
      <ProductShowcase />
      <ValuePoints />
      <CtaBanner />
    </>
  );
}
