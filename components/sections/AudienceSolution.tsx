import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Cloud,
  Blocks,
  PanelsTopLeft,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { audienceImages } from "@/lib/site";
import { AgencyPreview } from "./AgencyPreview";
import { SmePlanner } from "./SmePlanner";
import { ApprovalDemo } from "./ApprovalDemo";
import { CtaBanner } from "./CtaBanner";

const serviceIcons = {
  "software-development": PanelsTopLeft,
  "data-business-intelligence": ChartColumn,
  "hosting-maintenance": Cloud,
  "business-digitalisation": Blocks,
};
const pages = {
  enterprises: {
    namespace: "enterprise",
    Demo: ApprovalDemo,
    anchor: "approvals",
    services: [
      "software-development",
      "data-business-intelligence",
      "hosting-maintenance",
    ],
  },
  smes: {
    namespace: "sme",
    Demo: SmePlanner,
    anchor: "priorities",
    services: [
      "software-development",
      "business-digitalisation",
      "data-business-intelligence",
    ],
  },
  agencies: {
    namespace: "agency",
    Demo: AgencyPreview,
    anchor: "preview",
    services: [
      "software-development",
      "data-business-intelligence",
      "hosting-maintenance",
    ],
  },
} as const;

export async function AudienceSolution({
  audience,
}: {
  audience: keyof typeof pages;
}) {
  const t = await getTranslations();
  const { namespace, Demo, anchor, services } = pages[audience];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy pt-16 text-white sm:pt-[76px]">
        <div className="container-site">
          <div className="max-w-xl pt-14 pb-8 lg:w-[48%] lg:py-32">
            <Link
              href="/#audiences"
              className="eyebrow text-cyan hover:text-white"
            >
              {audience === "enterprises"
                ? t("solutions.eyebrow")
                : t(`audiences.items.${audience}.title`)}
            </Link>
            <h1 className="mt-6 text-[clamp(2.3rem,4.6vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.05em] text-balance">
              {audience === "enterprises"
                ? t("audiences.items.enterprises.title")
                : t(`${namespace === "agency" ? "agency" : "sme"}.headline`)}
            </h1>
            <p className="mt-6 max-w-lg leading-relaxed text-mist/85 sm:text-lg">
              {t(`audiences.items.${audience}.description`)}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-sky px-6 text-navy hover:bg-cyan"
              >
                {t("nav.cta")}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
              <a
                href={`#${anchor}`}
                className="inline-flex min-h-11 items-center gap-2 hover:text-cyan"
              >
                {t(`${namespace}.explore`)}
                <ArrowDown aria-hidden className="size-4 text-cyan" />
              </a>
            </div>
          </div>
        </div>
        <div className="relative -z-10 aspect-[1.65] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%]">
          <Image
            src={audienceImages[audience]}
            alt=""
            fill
            loading="eager"
            sizes="(min-width:1024px) 58vw, 100vw"
            className="object-cover object-[62%_center]"
          />
          <div className="absolute -inset-px bg-linear-to-b from-navy to-transparent to-25% lg:bg-linear-to-r lg:via-navy/80 lg:via-13% lg:to-60%" />
        </div>
      </section>
      <section
        id={anchor}
        className="container-site grid scroll-mt-16 gap-10 section-y lg:grid-cols-[.8fr_1.2fr] lg:gap-20"
      >
        <div>
          <h2 className="max-w-[18ch] text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-balance sm:text-[2.7rem]">
            {t(`${namespace}.title`)}
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground sm:text-lg">
            {t(`${namespace}.intro`)}
          </p>
        </div>
        <Demo />
      </section>
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
            {t(`${namespace}.services`)}
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 lg:gap-14">
            {services.map((slug, i) => {
              const Icon = serviceIcons[slug];
              return (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="group block border-t border-navy/15 pt-6 transition-colors hover:border-sky"
                  >
                    <div className="flex justify-between">
                      <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                      <ArrowUpRight
                        className="size-5 text-muted-foreground group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-sky motion-safe:transition-transform"
                        aria-hidden
                      />
                    </div>
                    <h3 className="mt-6 text-xl font-medium tracking-tight">
                      {t(`services.items.${slug}.title`)}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {t(
                        `${namespace}.useCases.${i === 0 ? "first" : i === 1 ? "second" : "third"}`,
                      )}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
