import { getTranslations } from "next-intl/server";
import { audienceSlugs } from "@/lib/site";
import { AudiencePanels } from "./AudiencePanels";

export async function AudienceGrid() {
  const t = await getTranslations();
  const items = audienceSlugs.map((slug) => ({
    slug,
    title: t(`audiences.items.${slug}.title`),
    description: t(`audiences.items.${slug}.description`),
    labels: t.raw(`home.audiences.diagram.${slug}`) as string[],
  }));

  return (
    <section
      id="audiences"
      aria-labelledby="audiences-title"
      className="scroll-mt-16 border-t bg-white section-y text-navy"
    >
      <div className="container-site">
        <header className="grid items-center gap-5 border-b pb-9 lg:grid-cols-[45fr_55fr] lg:gap-14 lg:pb-14">
          <h2
            id="audiences-title"
            className="text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-balance sm:text-[2.6rem]"
          >
            {t("home.audiences.title")}
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground sm:text-lg">
            {t("home.audiences.subtitle")}
          </p>
        </header>
        <AudiencePanels
          items={items}
          discoverLabel={t("common.discover")}
          label={t("home.audiences.eyebrow")}
        />
      </div>
    </section>
  );
}
