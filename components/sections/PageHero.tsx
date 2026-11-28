import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

/** Dark page header used by every inner page (keeps the transparent header readable). */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/images/hero-particles.webp",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="dark relative isolate overflow-hidden bg-navy">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/40"
      />
      <Reveal className="container-site pt-36 pb-20 sm:pt-40 lg:pb-24">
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
