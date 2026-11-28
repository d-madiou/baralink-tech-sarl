import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function CtaBanner() {
  const t = await getTranslations("home.cta");
  return (
    <section className="dark relative isolate overflow-hidden bg-navy">
      <Image
        src="/images/hero-particles.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-50"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/60" />
      <Reveal className="container-site section-y text-center">
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-semibold text-white sm:text-5xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-grey sm:text-lg">
          {t("body")}
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "h-12 rounded-md px-7 font-semibold",
            )}
          >
            {t("button")}{" "}
            <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Link>
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-12 rounded-md border-white/60 bg-transparent px-7 font-semibold text-white hover:bg-white/10 dark:border-white/60 dark:bg-transparent dark:hover:bg-white/10",
            )}
          >
            {t("secondary")}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
