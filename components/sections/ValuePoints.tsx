import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

const items = ["clarity", "quality", "context", "ownership"] as const;

export async function ValuePoints() {
  const t = await getTranslations("home.why");
  return (
    <section className="bg-background section-y">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-4"
          eyebrow={t("eyebrow")}
          title={t("title")}
        />
        <ul className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:col-span-8">
          {items.map((k, i) => (
            <li key={k} className="bg-card">
              <Reveal delay={i * 0.05} className="h-full p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-midnight">
                  <ServiceIcon name={k} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">
                  {t(`items.${k}.title`)}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {t(`items.${k}.body`)}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
