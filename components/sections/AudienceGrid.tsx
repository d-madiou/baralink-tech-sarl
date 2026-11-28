import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { audienceImages, audienceSlugs } from "@/lib/site";
import { AudiencePanels } from "./AudiencePanels";

/** "Who we serve": heading row + expanding image panels. */
export async function AudienceGrid() {
  const t = await getTranslations();
  const items = audienceSlugs.map((slug) => ({
    slug,
    title: t(`audiences.items.${slug}.title`),
    description: t(`audiences.items.${slug}.description`),
    image: audienceImages[slug],
  }));

  return (
    <section className="section-y">
      <div className="container-site">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 eyebrow text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-sky"
              />
              {t("home.audiences.eyebrow")}
            </p>
            <h2 className="text-3xl leading-[1.1] font-semibold text-navy sm:text-[2.6rem]">
              {t("home.audiences.title")}
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:justify-self-end">
            {t("home.audiences.subtitle")}
          </p>
        </Reveal>
        <AudiencePanels items={items} discoverLabel={t("common.discover")} />
      </div>
    </section>
  );
}
