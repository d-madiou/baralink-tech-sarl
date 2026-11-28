import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Link } from "@/i18n/navigation";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { serviceImages, serviceSlugs } from "@/lib/site";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "servicesPage.meta" });
  return pageMetadata({
    locale,
    path: "/services",
    title: t("title"),
    description: t("description"),
  });
}

const engagement = ["project", "team", "support"] as const;

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });

  return (
    <>
      <PageHero
        eyebrow={t("servicesPage.hero.eyebrow")}
        title={t("servicesPage.hero.title")}
        subtitle={t("servicesPage.hero.subtitle")}
      />

      <section className="section-y">
        <div className="container-site space-y-20 lg:space-y-28">
          {serviceSlugs.map((slug, i) => (
            <Reveal key={slug}>
              <article
                id={slug}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 ? "lg:order-2" : undefined}>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border">
                    <Image
                      src={serviceImages[slug]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <ServiceIcon name={slug} className="size-12" />
                  <h2 className="mt-6 text-3xl font-semibold">
                    {t(`services.items.${slug}.title`)}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {t(`services.items.${slug}.description`)}
                  </p>
                  <p className="mt-5 text-sm">
                    <span className="mr-2 eyebrow text-muted-foreground">
                      {t("servicesPage.forWho")}
                    </span>
                    <span className="font-medium text-navy">
                      {t(`services.items.${slug}.forWho`)}
                    </span>
                  </p>
                  <h3 className="mt-8 eyebrow text-muted-foreground">
                    {t("servicesPage.deliverables")}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {(["d1", "d2", "d3"] as const).map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-midnight">
                          <Check aria-hidden="true" className="size-3.5" />
                        </span>
                        {t(`services.items.${slug}.${d}`)}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${slug}`}
                    className="mt-8 inline-flex items-center gap-2 font-semibold underline decoration-sky decoration-2 underline-offset-[6px] hover:decoration-navy"
                  >
                    {t("common.learnMore")}
                    <span className="sr-only">
                      : {t(`services.items.${slug}.title`)}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-sky"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("servicesPage.engagement.eyebrow")}
              title={t("servicesPage.engagement.title")}
            />
            {/* Illustrative scene (fictional people), not the BaraLink team */}
            <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-2xl border">
              <Image
                src="/images/consulting-scene.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {engagement.map((k, i) => (
              <li key={k}>
                <Reveal
                  delay={i * 0.06}
                  className="h-full rounded-2xl border bg-card p-7 sm:p-8"
                >
                  <p className="font-mono text-xs font-medium text-muted-foreground">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">
                    {t(`servicesPage.engagement.${k}.title`)}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {t(`servicesPage.engagement.${k}.body`)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />
      <CtaBanner />
    </>
  );
}
