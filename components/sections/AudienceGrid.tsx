import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";
import { audienceImages, audienceSlugs } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export async function AudienceGrid() {
  const t = await getTranslations();
  return (
    <section className="bg-background section-y">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("home.audiences.eyebrow")}
          title={t("home.audiences.title")}
          subtitle={t("home.audiences.subtitle")}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audienceSlugs.map((slug, i) => (
            <li key={slug}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href={`/solutions/${slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/60 hover:shadow-xl hover:shadow-midnight/8"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={audienceImages[slug]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <ServiceIcon name={slug} className="mb-4 size-11" />
                    <h3 className="text-lg font-semibold">
                      {t(`audiences.items.${slug}.title`)}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {t(`audiences.items.${slug}.short`)}
                    </p>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-5 size-4 text-navy transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
