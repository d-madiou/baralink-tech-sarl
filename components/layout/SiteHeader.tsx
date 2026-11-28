"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Logo } from "@/components/brand/Logo";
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
import { audienceImages, serviceCodes, serviceImages } from "@/lib/site";
import {
  audienceSlugs,
  hasDarkHero,
  primaryLinks,
  serviceSlugs,
} from "./nav-data";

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

  // Transparent with white content over the dark home hero, light once scrolled.
  const overDark = hasDarkHero(pathname) && !scrolled;

  const triggerClass = cn(
    // Gold underline on hover, on open menu and on the current page (no background highlight)
    "relative h-10 bg-transparent px-3 text-[0.9rem] font-medium hover:bg-transparent focus:bg-transparent focus-visible:bg-transparent data-open:bg-transparent data-popup-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent data-popup-open:hover:bg-transparent data-popup-open:focus:bg-transparent after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 data-open:after:scale-x-100 data-popup-open:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
    overDark
      ? "text-white/80 hover:text-white data-open:text-white data-popup-open:text-white"
      : "text-navy/65 hover:text-navy data-open:text-navy data-popup-open:text-navy",
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        overDark
          ? "border-transparent bg-transparent"
          : scrolled
            ? "border-border bg-white/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-white/0",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={t("a11y.home")}
          className="shrink-0 rounded-lg"
        >
          <Logo tone={overDark ? "light" : "dark"} className="h-8 sm:h-9" />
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
                <div className="grid w-[min(94vw,920px)] grid-cols-[1fr_3fr]">
                  <div className="flex flex-col justify-between rounded-l-lg border-r bg-mist p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("nav.servicesMenuIntro")}
                    </p>
                    <NavigationMenuLink
                      render={<Link href="/services" />}
                      className="mt-6 inline-flex w-fit p-0 text-sm font-medium text-navy hover:bg-transparent hover:underline focus:bg-transparent"
                    >
                      {t("nav.allServices")} →
                    </NavigationMenuLink>
                  </div>
                  <ul className="grid grid-cols-2 gap-1 p-3">
                    {serviceSlugs.map((slug) => (
                      <li key={slug}>
                        <NavigationMenuLink
                          render={<Link href={`/services/${slug}`} />}
                          className="group/svc items-center gap-3.5 rounded-md p-2.5"
                        >
                          <span className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-md bg-navy">
                            <Image
                              src={serviceImages[slug]}
                              alt=""
                              fill
                              sizes="64px"
                              className="object-cover object-[78%_center] transition-transform duration-300 group-hover/svc:scale-105"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 grid place-items-center bg-navy/45 font-mono text-[0.8rem] font-semibold tracking-wider text-white"
                            >
                              {serviceCodes[slug]}
                            </span>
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
                <div className="grid w-[min(92vw,720px)] grid-cols-[1fr_2.2fr]">
                  <p className="rounded-l-lg border-r bg-mist p-6 text-sm leading-relaxed text-muted-foreground">
                    {t("nav.solutionsMenuIntro")}
                  </p>
                  <ul className="grid gap-1 p-3">
                    {audienceSlugs.map((slug) => (
                      <li key={slug}>
                        <NavigationMenuLink
                          render={<Link href={`/solutions/${slug}`} />}
                          className="group/sol items-center gap-4 rounded-md p-2.5"
                        >
                          <span className="relative aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-md bg-navy">
                            <Image
                              src={audienceImages[slug]}
                              alt=""
                              fill
                              sizes="96px"
                              className="object-cover transition-transform duration-300 group-hover/sol:scale-105"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 grid place-items-center bg-navy/45 px-1 font-mono text-[0.62rem] font-semibold tracking-wider text-white"
                            >
                              {t(`audiences.items.${slug}.code`)}
                            </span>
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
                    isActive(l.href) && (overDark ? "text-white" : "text-navy"),
                  )}
                >
                  {t(`nav.${l.key}`)}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <LanguageSwitcher
            onDark={overDark}
            className="hidden sm:inline-flex"
          />
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "hidden h-9 rounded-md px-4 text-sm font-medium lg:inline-flex",
              overDark && "bg-white text-navy hover:bg-white/90",
            )}
          >
            {t("nav.cta")}
          </Link>
          <MobileNav onDark={overDark} />
        </div>
      </div>
    </header>
  );
}
