import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";

/**
 * Light page header used by every inner page: title on the left, the page's
 * image framed on the right (stacked below on small screens).
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/images/hero-particles.webp",
  icon,
  variant = "framed",
  cta,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  /** Optional brand icon shown above the eyebrow */
  icon?: ReactNode;
  /**
   * "framed": light header, image framed on the right (default).
   * "background": short full-bleed image header with white text
   * (service and solution pages; the site header turns transparent over it).
   */
  variant?: "framed" | "background";
  /** Optional call to action (background variant); href may be an in-page anchor */
  cta?: { label: string; href: string };
}) {
  if (variant === "background") {
    return (
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-20% via-navy/80 via-50% to-navy/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-navy/80 to-transparent"
        />
        {/* Phones/tablets: the image sits behind the text, so dim it further */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy/55 lg:hidden"
        />
        <div className="container-site flex min-h-[420px] flex-col justify-end pt-32 pb-14 sm:min-h-[460px] lg:pb-16">
          <Reveal className="max-w-2xl">
            {icon && <div className="mb-5">{icon}</div>}
            <p className="mb-4 inline-flex items-center gap-2 eyebrow text-white/70">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-sky"
              />
              {eyebrow}
            </p>
            <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-grey sm:text-lg">
                {subtitle}
              </p>
            )}
            {cta && (
              <a
                href={cta.href}
                className={cn(
                  buttonVariants(),
                  "mt-8 h-12 rounded-lg bg-gold px-6 text-[0.95rem] font-semibold text-navy hover:bg-gold/90",
                )}
              >
                {cta.label}
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </a>
            )}
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden border-b pt-28 pb-14 sm:pt-32 lg:pb-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid mask-fade"
      />
      <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-6">
          {icon && <div className="mb-6">{icon}</div>}
          <p className="mb-5 inline-flex items-center gap-2 eyebrow text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-sky" />
            {eyebrow}
          </p>
          <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.045em] text-navy sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          )}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="rounded-2xl border bg-white/70 p-1.5 shadow-[0_30px_80px_-40px_rgba(10,26,47,0.35)] backdrop-blur">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-navy">
              <Image
                src={image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
