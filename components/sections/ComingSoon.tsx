import { Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

/** Clean placeholder body for pages that are not written yet. */
export async function ComingSoon({
  title,
  body,
}: {
  title?: string;
  body?: string;
}) {
  const t = await getTranslations("common");
  return (
    <section className="bg-background section-y">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-10 text-center sm:p-14">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-midnight">
            <Clock aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-6 text-2xl font-semibold">
            {title ?? t("comingSoon")}
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {body ?? t("comingSoonBody")}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(
                buttonVariants(),
                "h-11 rounded-full px-6 font-semibold",
              )}
            >
              {t("contactUs")}
            </Link>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-full bg-card px-6 font-semibold",
              )}
            >
              {t("backHome")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
