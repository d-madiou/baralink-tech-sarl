import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function Hero() {
  const t = await getTranslations("home.hero");
  const proofs = [1, 2, 3] as const;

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
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-navy to-transparent"
      />

      <div className="container-site grid min-h-[min(100svh,960px)] items-center gap-12 pt-32 pb-20 lg:grid-cols-12 lg:pt-36 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 eyebrow text-cyan">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gold"
              />
              {t("eyebrow")}
            </p>
            <h1 className="text-[2.4rem] leading-[1.06] font-semibold text-white sm:text-5xl lg:text-[4rem]">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-grey sm:text-lg">
              {t("subtitle")}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className={cn(
                  buttonVariants(),
                  "h-12 rounded-md px-7 text-[0.95rem] font-semibold",
                )}
              >
                {t("ctaPrimary")}
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 rounded-md border-white/60 bg-transparent px-7 text-[0.95rem] font-semibold text-white hover:bg-white/10 dark:border-white/60 dark:bg-transparent dark:hover:bg-white/10",
                )}
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="hidden lg:col-span-5 lg:block">
          <div className="rounded-2xl p-8 shadow-2xl shadow-black/30 glass">
            <p className="eyebrow text-cyan">{t("cardTitle")}</p>
            <ul className="mt-6 space-y-6">
              {proofs.map((n) => (
                <li key={n} className="flex gap-4">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-sky"
                  />
                  <div>
                    <p className="font-heading font-semibold text-white">
                      {t(`proof${n}Title`)}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-grey">
                      {t(`proof${n}Body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
