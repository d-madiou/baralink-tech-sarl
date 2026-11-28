import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";
import { serviceSlugs } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export async function ServicesGrid() {
  const t = await getTranslations();
  return (
    <section className="bg-background section-y">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("home.services.eyebrow")}
          title={t("home.services.title")}
          subtitle={t("home.services.subtitle")}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceSlugs.map((slug, i) => (
            <li key={slug}>
              <Reveal delay={i * 0.05} className="h-full">
                <Link
                  href={`/services/${slug}`}
                  className="group flex h-full flex-col rounded-2xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky/60 hover:shadow-xl hover:shadow-midnight/8"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-navy text-cyan">
                    <ServiceIcon name={slug} className="size-5.5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">
                    {t(`services.items.${slug}.title`)}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {t(`services.items.${slug}.short`)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    {t("common.learnMore")}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-sky transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
