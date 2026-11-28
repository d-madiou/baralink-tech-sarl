"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";
import { cn } from "cn";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn(
        "inline-flex items-center rounded-full border border-white/15 p-0.5 text-xs font-semibold",
        pending && "opacity-70",
        className,
      )}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-current={active ? "true" : undefined}
            aria-label={t(`languages.${l}`)}
            onClick={() =>
              startTransition(() =>
                router.replace(
                  // @ts-expect-error -- params always match the current pathname
                  { pathname, params },
                  { locale: l, scroll: false },
                ),
              )
            }
            className={cn(
              "rounded-full px-2.5 py-1 uppercase transition-colors",
              active ? "bg-white text-navy" : "text-grey hover:text-white",
            )}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
