import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "./ProcessTimeline";

const steps = ["discover", "design", "build", "launch", "support"] as const;

/** "How we work": edge-to-edge image background, white heading, glass step cards. */
export async function ProcessSteps() {
  const t = await getTranslations("home.process");
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src="/images/how-we-work.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[100%_12%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-15% via-navy/75 via-45% to-navy/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-navy via-navy/70 to-transparent"
      />

      <div className="container-site py-20 sm:py-24 lg:py-28">
        <Reveal className="max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 eyebrow text-white/70">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-gold"
            />
            {t("eyebrow")}
          </p>
          <h2 className="text-3xl leading-[1.1] font-semibold text-white sm:text-[2.6rem]">
            {t("title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-grey sm:text-lg">
            {t("subtitle")}
          </p>
        </Reveal>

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
