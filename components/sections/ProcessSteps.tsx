import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";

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

        <ol className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:mt-40 lg:grid-cols-5">
          {/* connecting line behind the icons (desktop) */}
          <span
            aria-hidden="true"
            className="absolute top-[2.6rem] right-[10%] left-[10%] hidden h-px bg-linear-to-r from-sky/0 via-sky/60 to-sky/0 lg:block"
          />
          {steps.map((s, i) => (
            <li key={s} className="relative">
              <Reveal
                delay={i * 0.07}
                className="h-full rounded-2xl border border-white/10 bg-navy/55 p-5 backdrop-blur-md"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-white/10 bg-navy">
                    <ServiceIcon name={s} className="size-7" />
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {t(`steps.${s}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {t(`steps.${s}.body`)}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
