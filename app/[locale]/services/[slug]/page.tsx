import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import {
  serviceCapabilities,
  serviceImages,
  serviceSlugs,
  type ServiceSlug,
} from "@/lib/site";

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
        variant="background"
      />
      <section className="section-y">
        <div className="container-site">
          <dl className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
            {(["problem", "answer", "example"] as const).map((k) => (
              <div key={k} className="bg-card p-7 sm:p-8">
                <dt className="eyebrow text-muted-foreground">
                  {t(`serviceDetail.${k}Label`)}
                </dt>
                <dd className="mt-3 leading-relaxed">
                  {t(`services.items.${slug}.${k}`)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 mr-3 mb-10 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border bg-white px-4 py-2 text-sm">
            <span className="eyebrow text-muted-foreground">
              {t("servicesPage.forWho")}
            </span>
            <span className="font-medium text-navy">
              {t(`services.items.${slug}.forWho`)}
            </span>
          </p>
          <p className="mb-10 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border bg-white px-4 py-2 text-sm">
            <span className="eyebrow text-muted-foreground">
              {t("serviceDetail.delayLabel")}
            </span>
            <span className="font-medium text-navy">
              {t(`services.items.${slug}.delay`)}
            </span>
          </p>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            {t("serviceDetail.capabilitiesTitle")}
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {serviceCapabilities[slug].map(({ key, icon }, i) => (
              <li key={key}>
                <Reveal delay={i * 0.05}>
                  <ServiceIcon name={icon} className="size-14" />
                  <p className="mt-4 font-heading font-semibold">
                    {t(`capabilities.${key}`)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t section-y">
        <div className="container-site">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            {t("serviceDetail.termsTitle")}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["t1", "clear-billing"],
                ["t2", "step-proposal"],
                ["t3", "warranty"],
                ["t4", "ownership"],
              ] as const
            ).map(([k, icon], i) => (
              <li key={k}>
                <Reveal
                  delay={i * 0.05}
                  className="flex h-full items-center gap-5 rounded-2xl border bg-card p-6"
                >
                  <ServiceIcon name={icon} className="size-12" />
                  <p className="leading-relaxed">
                    {t(`serviceDetail.terms.${k}`)}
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
