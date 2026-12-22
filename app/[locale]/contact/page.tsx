import { Clock, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ContactForm } from "@/components/forms/ContactForm";

import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage.meta" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const { contact } = siteConfig;

  const footer = await getTranslations({ locale, namespace: "footer" });
  return (
    <>
      <section className="overflow-clip bg-navy pt-16 text-white sm:pt-[76px]">
        <div className="relative isolate lg:bg-[linear-gradient(to_right,var(--brand-navy)_50%,white_50%)]">
          <div className="container-site grid lg:grid-cols-[46%_54%]">
            <div className="relative py-10 sm:py-14 lg:pt-20 lg:pr-14">
              <div
                aria-hidden
                className="absolute inset-y-0 right-[-1.25rem] left-[-1.25rem] -z-10 sm:-inset-x-8 lg:right-0 lg:left-[calc(100%_-_50vw)] lg:overflow-hidden"
              >
                <Image
                  src="/images/contact-office.webp"
                  fill
                  alt=""
                  priority
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover object-[65%_60%] lg:object-[70%_bottom]"
                />
                <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/85 to-navy/50 lg:bg-linear-to-b lg:from-navy lg:from-20% lg:via-navy/95 lg:via-43% lg:to-navy/5 lg:to-80%" />
              </div>
              <p className="eyebrow text-cyan">{t("hero.eyebrow")}</p>
              <h1 className="mt-5 max-w-[13ch] text-[clamp(2.6rem,5vw,4.25rem)] leading-[1.03] font-medium tracking-[-0.05em] text-balance">
                {t("hero.title")}
              </h1>
              <p className="mt-6 max-w-[26rem] leading-relaxed text-mist/90 sm:text-lg">
                {t("hero.subtitle")}
              </p>
              <address className="mt-8 grid gap-3 text-sm not-italic">
                <p className="flex items-center gap-3">
                  <MapPin aria-hidden className="size-4 shrink-0 text-cyan" />
                  {contact.address.city}, {footer("country")}
                </p>
                <p className="flex items-center gap-3">
                  <Clock aria-hidden className="size-4 shrink-0 text-cyan" />
                  {t("info.hoursValue")}
                </p>
              </address>
            </div>
            <div
              id="project-form"
              className="relative isolate min-w-0 scroll-mt-20 bg-white py-10 text-navy max-lg:before:absolute max-lg:before:inset-y-0 max-lg:before:left-1/2 max-lg:before:-z-10 max-lg:before:w-screen max-lg:before:-translate-x-1/2 max-lg:before:bg-white sm:py-14 lg:pl-12 xl:pl-20"
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <section className="border-t bg-mist py-14 text-navy lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            {t("info.next")}
          </h2>
          <ol className="mt-9 grid gap-7 sm:grid-cols-3 lg:gap-14">
            {(["step1", "step2", "step3"] as const).map((step, i) => (
              <li
                key={step}
                className="grid grid-cols-[2rem_1fr] items-start gap-3 border-t border-midnight/15 pt-5 sm:block"
              >
                <span aria-hidden className="font-mono text-sm text-midnight">
                  0{i + 1}
                </span>
                <p className="leading-relaxed text-muted-foreground sm:mt-3">
                  {t(`info.${step}`)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
