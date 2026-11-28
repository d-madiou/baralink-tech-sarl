import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage.meta" });
  return pageMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("description"),
  });
}

// TODO(content): build this page
export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage.hero" });
  const tt = await getTranslations({ locale, namespace: "aboutPage.team" });
  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/images/hero-west-africa.webp"
        variant="background"
      />
      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow={tt("eyebrow")}
            title={tt("title")}
            subtitle={tt("body")}
          />
          {/* Illustrative photo (fictional people), used on About at the owner's request.
              TODO(image): replace about-team.webp with a real team photo when available. */}
          <Reveal className="relative aspect-[3/2] overflow-hidden rounded-2xl border">
            <Image
              src="/images/about-team.webp"
              alt={tt("alt")}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>
      <ComingSoon />
    </>
  );
}
