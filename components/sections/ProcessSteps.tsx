import { getTranslations } from "next-intl/server";
import { ProcessTimeline, SignedDocument } from "./ProcessTimeline";

const steps = ["discover", "design", "build", "launch", "support"] as const;

export async function ProcessSteps() {
  const t = await getTranslations("home.process");
  return (
    <section
      id="method"
      aria-labelledby="method-title"
      className="scroll-mt-16 bg-navy text-white"
    >
      <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-[4fr_6fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col justify-between">
          <div>
            <p className="mb-5 eyebrow text-cyan">
              {t("eyebrow")}
            </p>
            <h2
              id="method-title"
              className="max-w-[14ch] text-[clamp(2.3rem,4.1vw,3.5rem)] leading-[1.04] font-medium tracking-[-0.045em] text-balance"
            >
              {t("title")}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-grey sm:text-lg">
              {t("subtitle")}
            </p>
          </div>
          <SignedDocument />
        </div>
        <ProcessTimeline
          steps={steps.map((key) => ({
            key,
            title: t(`steps.${key}.title`),
            body: t(`steps.${key}.body`),
          }))}
        />
      </div>
    </section>
  );
}
