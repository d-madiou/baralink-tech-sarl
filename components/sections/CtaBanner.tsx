import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function CtaBanner() {
  const t = await getTranslations("home.cta");
  return (
    <section className="pb-20 sm:pb-24 lg:pb-28">
      <div className="container-site">
        <Reveal className="relative isolate overflow-hidden rounded-3xl border bg-white px-6 py-16 text-center sm:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-grid mask-fade"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 left-1/2 -z-10 h-96 w-[min(760px,100%)] -translate-x-1/2 rounded-full bg-sky/15 blur-3xl"
          />
          <h2 className="mx-auto max-w-3xl text-3xl leading-[1.05] font-semibold tracking-[-0.045em] text-navy sm:text-[3.4rem]">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("body")}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(
                buttonVariants(),
                "h-11 rounded-md px-6 font-medium",
              )}
            >
              {t("button")}{" "}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-md bg-white px-6 font-medium text-navy hover:bg-mist",
              )}
            >
              {t("secondary")}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
