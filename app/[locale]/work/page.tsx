import { FolderOpen } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { PageHero } from "@/components/sections/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "workPage.meta" });
  return pageMetadata({
    locale,
    path: "/work",
    title: t("title"),
    description: t("description"),
  });
}

export default async function WorkPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero
        eyebrow={t("workPage.hero.eyebrow")}
        title={t("workPage.hero.title")}
        subtitle={t("workPage.hero.subtitle")}
      />
      <section className="bg-background section-y">
        <div className="container-site">
          {/* Empty state until real, client-approved case studies exist. */}
          <div className="mx-auto max-w-2xl rounded-2xl border border-dashed bg-card p-10 text-center sm:p-14">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-midnight">
              <FolderOpen aria-hidden="true" className="size-5" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold">
              {t("workPage.emptyTitle")}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {t("workPage.emptyBody")}
            </p>
            <Link
              href="/contact"
              className={cn(
                buttonVariants(),
                "mt-8 h-11 rounded-full px-6 font-semibold",
              )}
            >
              {t("nav.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
