"use client";

import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "cn";
import { Logo } from "@/components/brand/Logo";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navGroups, primaryLinks } from "./nav-data";

export function MobileNav({ onDark = false }: { onDark?: boolean }) {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const row =
    "flex min-h-14 cursor-pointer items-center justify-between gap-3 py-3 text-lg font-medium tracking-tight hover:text-midnight";
  const sub = "block py-3 text-sm text-muted-foreground hover:text-navy";
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={t("a11y.openMenu")}
        className={cn(
          "grid size-10 place-items-center rounded-full border min-[1152px]:hidden",
          onDark ? "border-white/20 text-white" : "border-navy/15 text-navy",
        )}
      >
        <Menu aria-hidden className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="overflow-y-auto bg-white text-navy data-[side=right]:w-full"
      >
        <div className="flex min-h-16 items-center border-b px-6">
          <SheetTitle render={<div />}>
            <Link onClick={close} href="/" aria-label={t("a11y.home")}>
              <Logo tone="dark" className="h-7" />
            </Link>
          </SheetTitle>
          <SheetDescription className="sr-only">
            {t("a11y.mainNav")}
          </SheetDescription>
        </div>
        <nav aria-label={t("a11y.mainNav")} className="divide-y px-6">
          {navGroups.map(({ key, items }) => (
            <details
              key={key}
              name="main-menu"
              className="group"
              open={pathname.startsWith("/" + key)}
            >
              <summary
                className={cn(
                  row,
                  "list-none [&::-webkit-details-marker]:hidden",
                )}
              >
                {t(`nav.${key}`)}
                <ChevronDown
                  aria-hidden
                  className="size-4 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="mb-4 border-l-2 border-sky pl-4">
                {key === "services" && (
                  <Link
                    href="/services"
                    className={cn(sub, "font-medium text-navy")}
                    onClick={close}
                  >
                    {t("nav.allServices")}
                  </Link>
                )}
                {items.map(({ slug, message }) => (
                  <Link
                    key={slug}
                    href={`/${key}/${slug}`}
                    className={sub}
                    onClick={close}
                  >
                    {t(`${message}.title`)}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          {[
            ...primaryLinks,
            { key: "careers", href: "/careers" } as const,
            { key: "contact", href: "/contact" } as const,
          ].map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              onClick={close}
              className={row}
              aria-current={pathname === href ? "page" : undefined}
            >
              {t(`nav.${key}`)}
              {pathname === href && (
                <span className="size-2 rounded-full bg-sky" />
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 bg-mist p-5">
          <LanguageSwitcher />
          <Link
            href="/contact"
            onClick={close}
            className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 font-medium text-white"
          >
            {t("nav.cta")}
            <ArrowUpRight aria-hidden className="size-4 text-cyan" />
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
