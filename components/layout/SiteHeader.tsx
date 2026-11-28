"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Logo } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { audienceSlugs, primaryLinks, serviceSlugs } from "./nav-data";

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const triggerClass =
    "h-10 bg-transparent px-3 text-sm font-medium text-white/85 hover:bg-white/8 hover:text-white focus:bg-white/8 data-open:bg-white/10 data-popup-open:bg-white/10";

  return (
    <header
      className={cn(
        "dark fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-white/10 bg-navy/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={t("a11y.home")}
          className="shrink-0 rounded-lg"
        >
          <Logo />
        </Link>

        <NavigationMenu
          aria-label={t("a11y.mainNav")}
          className="hidden lg:flex"
          align="center"
        >
          <NavigationMenuList className="gap-0.5">
            <NavigationMenuItem>
              <NavigationMenuTrigger className={triggerClass}>
                {t("nav.services")}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-0">
                <div className="grid w-[min(92vw,760px)] grid-cols-[1fr_2fr]">
                  <div className="flex flex-col justify-between rounded-l-lg bg-navy p-6 text-white">
                    <p className="text-sm leading-relaxed text-grey">
                      {t("nav.servicesMenuIntro")}
                    </p>
                    <NavigationMenuLink
                      render={<Link href="/services" />}
                      className="mt-6 inline-flex w-fit p-0 text-sm font-semibold text-cyan hover:bg-transparent hover:underline focus:bg-transparent"
                    >
                      {t("nav.allServices")} →
                    </NavigationMenuLink>
                  </div>
                  <ul className="grid grid-cols-2 gap-1 p-3">
                    {serviceSlugs.map((slug) => (
                      <li key={slug}>
                        <NavigationMenuLink
                          render={<Link href={`/services/${slug}`} />}
                          className="items-start gap-3 rounded-md p-3"
                        >
                          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md bg-accent text-midnight">
                            <ServiceIcon name={slug} className="size-4" />
                          </span>
                          <span>
                            <span className="block font-medium text-foreground">
                              {t(`services.items.${slug}.title`)}
                            </span>
                            <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted-foreground">
                              {t(`services.items.${slug}.short`)}
                            </span>
                          </span>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className={triggerClass}>
                {t("nav.solutions")}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-0">
                <div className="grid w-[min(92vw,640px)] grid-cols-[1fr_2fr]">
                  <p className="rounded-l-lg bg-navy p-6 text-sm leading-relaxed text-grey">
                    {t("nav.solutionsMenuIntro")}
                  </p>
                  <ul className="grid gap-1 p-3">
                    {audienceSlugs.map((slug) => (
                      <li key={slug}>
                        <NavigationMenuLink
                          render={<Link href={`/solutions/${slug}`} />}
                          className="items-start gap-3 rounded-md p-3"
                        >
                          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md bg-accent text-midnight">
                            <ServiceIcon name={slug} className="size-4" />
                          </span>
                          <span>
                            <span className="block font-medium text-foreground">
                              {t(`audiences.items.${slug}.title`)}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                              {t(`audiences.items.${slug}.short`)}
                            </span>
                          </span>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {primaryLinks.map((l) => (
              <NavigationMenuItem key={l.key}>
                <NavigationMenuLink
                  render={<Link href={l.href} />}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    triggerClass,
                    "inline-flex",
                    isActive(l.href) && "text-white",
                  )}
                >
                  {t(`nav.${l.key}`)}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "hidden h-10 rounded-full px-5 font-semibold lg:inline-flex",
            )}
          >
            {t("nav.cta")}
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
