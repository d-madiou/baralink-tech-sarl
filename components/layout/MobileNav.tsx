"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "cn";
import { Logo } from "@/components/brand/Logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { audienceSlugs, primaryLinks, serviceSlugs } from "./nav-data";

export function MobileNav() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass =
    "block rounded-md px-3 py-2 text-sm text-grey transition-colors hover:bg-white/5 hover:text-white";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={t("a11y.openMenu")}
        className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10 lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="dark w-full max-w-sm overflow-y-auto border-white/10 bg-navy text-white"
      >
        <div className="flex h-18 items-center px-5">
          <SheetTitle render={<div />}>
            <Logo />
          </SheetTitle>
          <SheetDescription className="sr-only">
            {t("a11y.mainNav")}
          </SheetDescription>
        </div>
        <nav
          aria-label={t("a11y.mainNav")}
          className="flex flex-col gap-6 px-5 pb-8"
        >
          <div>
            <p className="px-3 pb-2 eyebrow text-cyan">{t("nav.services")}</p>
            <Link
              href="/services"
              onClick={close}
              className={cn(linkClass, "font-medium text-white")}
            >
              {t("nav.allServices")}
            </Link>
            {serviceSlugs.map((s) => (
              <Link
                key={s}
                href={`/services/${s}`}
                onClick={close}
                className={linkClass}
              >
                {t(`services.items.${s}.title`)}
              </Link>
            ))}
          </div>
          <div>
            <p className="px-3 pb-2 eyebrow text-cyan">{t("nav.solutions")}</p>
            {audienceSlugs.map((s) => (
              <Link
                key={s}
                href={`/solutions/${s}`}
                onClick={close}
                className={linkClass}
              >
                {t(`audiences.items.${s}.title`)}
              </Link>
            ))}
          </div>
          <div className="border-t border-white/10 pt-4">
            {[
              ...primaryLinks,
              { key: "careers", href: "/careers" } as const,
              { key: "contact", href: "/contact" } as const,
            ].map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={close}
                className={cn(linkClass, "text-base text-white")}
              >
                {t(`nav.${l.key}`)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <LanguageSwitcher className="w-fit" />
            <Link
              href="/contact"
              onClick={close}
              className={cn(
                buttonVariants(),
                "h-11 rounded-full font-semibold",
              )}
            >
              {t("nav.cta")}
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
