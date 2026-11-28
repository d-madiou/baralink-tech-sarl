import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { serviceSlugs } from "@/lib/site";
import { HeroWave } from "./HeroWave";

/**
 * Words that slide up from behind a mask, one after another (CSS only, so the
 * entrance plays immediately on load; disabled with reduced motion).
 */
function MaskedWords({ text, start }: { text: string; start: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
            <span
              className="inline-block animate-rise motion-reduce:animate-none"
              style={{ animationDelay: `${start + i * 0.06}s` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

/** Full-bleed corporate hero with a moving particle-wave background. */
export async function Hero() {
  const t = await getTranslations();

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Moving background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_20%,rgba(61,165,244,0.22),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_100%,rgba(16,40,74,0.9),transparent_70%)]" />
        <Image
          src="/images/hero-particles.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <HeroWave className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-navy to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-navy/80 to-transparent" />
      </div>

      <div className="container-site flex min-h-[min(100svh,940px)] flex-col justify-center pt-32 pb-10">
        <div className="max-w-4xl">
          {/* Announcement pill */}
          <Link
            href="/products"
            style={{ animationDelay: "0.05s" }}
            className="group inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1 pr-3.5 pl-1 text-sm text-white/80 backdrop-blur transition-colors hover:border-white/30 hover:text-white motion-reduce:animate-none"
          >
            <span className="rounded-full bg-gold px-2.5 py-0.5 font-mono text-[0.65rem] font-medium tracking-wider text-navy uppercase">
              {t("home.hero.announcementBadge")}
            </span>
            {t("home.hero.announcement")}
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <h1 className="mt-8 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-6xl lg:text-[5.25rem]">
            <MaskedWords text={t("home.hero.title")} start={0.15} />
            <span className="block text-cyan">
              <MaskedWords text={t("home.hero.titleAccent")} start={0.45} />
            </span>
          </h1>
          <p
            style={{ animationDelay: "0.75s" }}
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-grey motion-reduce:animate-none sm:text-xl"
          >
            {t("home.hero.subtitle")}
          </p>
          <div
            style={{ animationDelay: "0.9s" }}
            className="mt-10 flex animate-fade-up flex-col gap-3 motion-reduce:animate-none sm:flex-row"
          >
            <Link
              href="/services"
              className={cn(
                buttonVariants(),
                "h-12 rounded-md bg-white px-6 text-[0.95rem] font-medium text-navy hover:bg-white/90",
              )}
            >
              {t("home.hero.ctaPrimary")}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 rounded-md border-white/30 bg-white/[0.04] px-6 text-[0.95rem] font-medium text-white backdrop-blur hover:bg-white/10 hover:text-white",
              )}
            >
              {t("home.hero.ctaSecondary")}
            </Link>
          </div>
        </div>

        {/* Services quick links */}
        <div
          style={{ animationDelay: "1.05s" }}
          className="mt-16 animate-fade-up motion-reduce:animate-none lg:mt-24"
        >
          <ul
            aria-label={t("nav.services")}
            className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/10"
          >
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="flex h-full items-center gap-3 px-4 py-4 text-sm font-medium text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <ServiceIcon name={slug} className="size-5" />
                  <span className="leading-snug">
                    {t(`services.items.${slug}.title`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
