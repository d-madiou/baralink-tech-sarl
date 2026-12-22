import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";

export async function CtaBanner() {
  const t = await getTranslations("home.cta");
  return (
    <section
      id="project"
      aria-labelledby="project-title"
      className="scroll-mt-16 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="container-site">
        <Reveal className="relative isolate overflow-hidden bg-navy text-white [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%,0_24px)] lg:[clip-path:polygon(44px_0,100%_0,100%_100%,0_100%,0_44px)]">
          <div className="relative -z-10 aspect-[1.65] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[61%]">
            <Image
              src="/images/careers.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 732px, (min-width: 1024px) 58vw, 95vw"
              className="object-cover object-[65%_45%]"
            />
            <div className="absolute -inset-px bg-linear-to-t from-navy via-navy/0 via-35% to-transparent lg:bg-linear-to-r lg:via-navy/85 lg:via-15% lg:to-55%" />
          </div>
          <div className="px-6 pt-3 pb-9 sm:px-12 sm:pb-14 lg:w-[54%] lg:py-20 xl:px-16">
            <h2
              id="project-title"
              className="max-w-[13ch] text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] font-medium tracking-[-0.045em] text-balance"
            >
              {t("title")}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-mist/85 sm:text-lg">
              {t("body")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 max-sm:flex-col max-sm:items-stretch">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-sky px-6 font-medium text-navy transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t("button")}
                <ArrowRight
                  aria-hidden
                  className="size-4 group-hover:translate-x-1 motion-safe:transition-transform"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center justify-center gap-2 font-medium text-white hover:text-cyan"
              >
                {t("secondary")}
                <ArrowUpRight aria-hidden className="size-4 text-cyan" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
