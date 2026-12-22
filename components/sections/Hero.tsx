import { ArrowRight } from "lucide-react";
import { ServiceMap } from "./ServiceMap";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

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
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_54%,var(--brand-midnight),transparent_62%)]"
      >
        <HeroWave className="absolute inset-x-0 bottom-0 h-3/5 w-full opacity-45 lg:h-full lg:mask-l-from-25% lg:mask-l-to-75%" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-navy to-transparent" />
      </div>
      <div className="container-site grid items-center gap-10 pt-28 pb-12 sm:pt-36 lg:min-h-[clamp(700px,90svh,920px)] lg:grid-cols-[1fr_1.08fr] lg:gap-4 lg:pb-20">
        <div className="max-w-xl">
          {/* Announcement pill */}
          <Link
            href="#baralink"
            style={{ animationDelay: "0.05s" }}
            className="group inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1 pr-3.5 pl-1 text-xs text-white/80 backdrop-blur transition-colors hover:border-white/30 hover:text-white motion-reduce:animate-none sm:text-sm"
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

          <h1 className="mt-8 text-[clamp(2rem,10vw,3rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-6xl lg:text-[clamp(3.1rem,4.65vw,4rem)]">
            <MaskedWords text={t("home.hero.title")} start={0.15} />
            <span className="block text-cyan">
              <MaskedWords text={t("home.hero.titleAccent")} start={0.45} />
            </span>
          </h1>
          <p
            style={{ animationDelay: "0.75s" }}
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-grey motion-reduce:animate-none sm:text-lg"
          >
            {t("home.hero.subtitle")}
          </p>
          <div
            style={{ animationDelay: "0.9s" }}
            className="mt-10 flex animate-fade-up flex-wrap gap-3 motion-reduce:animate-none"
          >
            <Link
              href="/services"
              className={cn(
                buttonVariants(),
                "h-12 w-full rounded-full bg-sky px-6 text-[0.95rem] font-medium text-navy hover:bg-cyan sm:w-auto",
              )}
            >
              {t("home.hero.ctaPrimary")}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 w-full rounded-full border-white/30 bg-white/[0.04] px-6 text-[0.95rem] font-medium text-white backdrop-blur hover:bg-white/10 hover:text-white sm:w-auto",
              )}
            >
              {t("home.hero.ctaSecondary")}
            </Link>
          </div>
        </div>

        <ServiceMap />
      </div>
    </section>
  );
}
