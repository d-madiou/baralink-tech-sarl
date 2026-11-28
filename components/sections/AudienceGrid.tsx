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
    <section className="dark bg-navy section-y">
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
                  className="group flex h-full flex-col overflow-hidden rounded-2xl glass transition-colors hover:border-sky/50"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={audienceImages[slug]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-lg bg-navy/80 text-cyan backdrop-blur">
                      <ServiceIcon name={slug} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-white">
                      {t(`audiences.items.${slug}.title`)}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-grey">
                      {t(`audiences.items.${slug}.short`)}
                    </p>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-5 size-4 text-sky transition-transform group-hover:translate-x-1"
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
