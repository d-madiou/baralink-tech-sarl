import { useTranslations } from "next-intl";
import { cn } from "cn";
import { PageHero } from "@/components/sections/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("common");
  return (
    <>
      <PageHero
        eyebrow="404"
        title={t("notFoundTitle")}
        subtitle={t("notFoundBody")}
      />
      <div className="container-site py-16">
        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "h-11 rounded-full px-6 font-semibold",
          )}
        >
          {t("backHome")}
        </Link>
      </div>
    </>
  );
}
