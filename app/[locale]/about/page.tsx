import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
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

export default async function Page({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage.hero" });
  const tt = await getTranslations({ locale, namespace: "aboutPage.team" });
  const tp = await getTranslations({ locale, namespace: "aboutPage.pillars" });
  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/images/about-vision.webp"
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
      <section className="border-t section-y">
        <div className="container-site">
          <SectionHeading eyebrow={tp("eyebrow")} title={tp("title")} />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
            {(["vision", "mission", "values"] as const).map((k, i) => (
              <li key={k} className="bg-card">
                <Reveal delay={i * 0.05} className="h-full p-8">
                  <ServiceIcon name={k} className="size-16" />
                  <h3 className="mt-5 text-lg font-semibold">
                    {tp(`${k}.title`)}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {tp(`${k}.body`)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
