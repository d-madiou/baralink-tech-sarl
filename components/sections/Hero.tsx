import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { serviceSlugs } from "@/lib/site";

export async function Hero() {
  const t = await getTranslations();

  return (
    <section className="dark relative isolate overflow-hidden bg-navy">
      <Image
        src="/images/hero-particles.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy to-transparent"
      />

      <div className="container-site flex min-h-[min(100svh,900px)] flex-col justify-center pt-32 pb-12 lg:pt-36">
        <Reveal className="max-w-5xl">
          <h1 className="text-[2.6rem] leading-[1.04] font-semibold text-white sm:text-6xl lg:text-[4.25rem]">
            {t("home.hero.title")}
            <span className="block text-cyan">
              {t("home.hero.titleAccent")}
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-grey sm:text-xl">
            {t("home.hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/services"
              className={cn(
                buttonVariants(),
                "h-12 rounded-md px-7 text-[0.95rem] font-semibold",
              )}
            >
              {t("home.hero.ctaPrimary")}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 rounded-md border-white/60 bg-transparent px-7 text-[0.95rem] font-semibold text-white hover:bg-white/10 dark:border-white/60 dark:bg-transparent dark:hover:bg-white/10",
              )}
            >
              {t("home.hero.ctaSecondary")}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 lg:mt-24">
          <ul
            aria-label={t("nav.services")}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="flex h-full items-center gap-3 rounded-lg px-4 py-3.5 text-sm font-medium text-white glass transition-colors hover:border-sky/60 hover:bg-midnight/80"
                >
                  <ServiceIcon
                    name={slug}
                    className="size-4.5 shrink-0 text-cyan"
                  />
                  <span className="leading-snug">
                    {t(`services.items.${slug}.title`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
