import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function CtaBanner() {
  const t = await getTranslations("home.cta");
  return (
    <section className="border-t bg-background">
      <Reveal className="container-site section-y text-center">
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-semibold sm:text-5xl">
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
              "h-12 rounded-md border-navy/80 bg-transparent px-7 font-semibold text-navy hover:bg-navy hover:text-white",
            )}
          >
            {t("secondary")}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
