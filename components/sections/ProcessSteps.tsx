import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = ["discover", "design", "build", "launch", "support"] as const;

export async function ProcessSteps() {
  const t = await getTranslations("home.process");
  return (
    <section className="bg-background section-y">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
          <Reveal className="relative aspect-[3/2] overflow-hidden rounded-2xl border bg-navy">
            <Image
              src="/images/how-we-work.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
        <ol className="relative mt-16 grid gap-8 md:grid-cols-5 md:gap-5">
          <span
            aria-hidden="true"
            className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-linear-to-r from-sky/0 via-sky/50 to-sky/0 md:block"
          />
          {steps.map((s, i) => (
            <li key={s}>
              <Reveal
                delay={i * 0.07}
                className="relative flex gap-5 md:flex-col md:gap-0"
              >
                <span className="relative z-10 grid size-14 shrink-0 place-items-center bg-background">
                  <ServiceIcon name={s} className="size-11" />
                </span>
                <div className="md:mt-6">
                  <p className="font-heading text-xs font-semibold tracking-widest text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">
                    {t(`steps.${s}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`steps.${s}.body`)}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
