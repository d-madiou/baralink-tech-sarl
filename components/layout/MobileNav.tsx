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

export function MobileNav({ onDark = false }: { onDark?: boolean }) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass =
    "block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-mist hover:text-navy";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={t("a11y.openMenu")}
        className={cn(
          "grid size-10 place-items-center rounded-lg lg:hidden",
          onDark ? "text-white hover:bg-white/10" : "text-navy hover:bg-navy/5",
        )}
      >
        <Menu aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm overflow-y-auto bg-white text-navy"
      >
        <div className="flex h-16 items-center px-5">
          <SheetTitle render={<div />}>
            <Logo tone="dark" className="h-8" />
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
            <p className="px-3 pb-2 eyebrow text-muted-foreground">
              {t("nav.services")}
            </p>
            <Link
              href="/services"
              onClick={close}
              className={cn(linkClass, "font-medium text-navy")}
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
            <p className="px-3 pb-2 eyebrow text-muted-foreground">
              {t("nav.solutions")}
            </p>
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
          <div className="border-t pt-4">
            {[
              ...primaryLinks,
              { key: "careers", href: "/careers" } as const,
              { key: "contact", href: "/contact" } as const,
            ].map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={close}
                className={cn(linkClass, "text-base text-navy")}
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
              className={cn(buttonVariants(), "h-11 rounded-md font-medium")}
            >
              {t("nav.cta")}
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
