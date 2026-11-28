import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/** Dark page header used by every inner page (keeps the transparent header readable). */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/images/hero-particles.webp",
  icon,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  /** Optional brand icon shown above the eyebrow */
  icon?: ReactNode;
}) {
  return (
    <section className="dark relative isolate overflow-hidden bg-navy">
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
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-25% via-navy/80 via-55% to-navy/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-navy/80 to-transparent"
      />
      {/* Phones/tablets: the visual sits behind the text, so dim it further */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy/60 lg:hidden"
      />
      <Reveal className="container-site pt-36 pb-20 sm:pt-40 lg:pb-24">
        {icon && <div className="mb-6">{icon}</div>}
        <p className="mb-4 eyebrow text-cyan">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-[1.08] font-semibold text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-grey sm:text-lg">
            {subtitle}
          </p>
        )}
      </Reveal>
    </section>
  );
}
