"use client";

import {
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  Building2,
  ChartNoAxesCombined,
  Cloud,
  CodeXml,
  PanelsTopLeft,
  Store,
  UserRound,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { Logo } from "@/components/brand/Logo";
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
import { hasDarkHero, primaryLinks, navGroups } from "./nav-data";

const icons = {
  "ai-automation": BrainCircuit,
  "software-development": CodeXml,
  "business-digitalisation": Blocks,
  "data-business-intelligence": ChartNoAxesCombined,
  "hosting-maintenance": Cloud,
  enterprises: Building2,
  agencies: PanelsTopLeft,
  smes: Store,
  individuals: UserRound,
};

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const dark = hasDarkHero(pathname) && !scrolled;
  const active = (url: string) =>
    pathname === url || pathname.startsWith(url + "/");
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [opened, setOpened] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const current =
    navGroups.find(({ key }) => active("/" + key))?.key ??
    primaryLinks.find(({ href }) => active(href))?.key;
  const highlighted = hovered ?? focused ?? opened ?? current;
  const highlight = (key: string) =>
    highlighted === key && (
      <motion.span
        aria-hidden="true"
        layoutId="site-navigation-pill"
        initial={false}
        transition={{
          duration: reduceMotion ? 0 : 0.23,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={cn(
          "pointer-events-none absolute inset-x-0 inset-y-1 rounded-full",
          dark ? "bg-white/10" : "bg-sky/12",
        )}
      />
    );
  const interactions = (key: string) => ({
    onPointerEnter: () => setHovered(key),
    onFocus: () => {
      setHovered(null);
      setFocused(key);
    },
    onBlur: () => setFocused(null),
  });
  const itemClass = cn(
    "site-nav-item relative inline-flex h-11 items-center whitespace-nowrap rounded-full px-2.5 text-sm font-medium xl:px-3.5",
    dark
      ? "text-white/85 hover:text-cyan focus-visible:text-cyan data-popup-open:text-cyan"
      : "text-midnight hover:text-navy focus-visible:text-navy",
  );
  return (
    <header
      ref={header}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl motion-safe:transition-colors",
        dark ? "border-white/10 bg-navy/95" : "border-navy/10 bg-white/95",
        scrolled && "shadow-sm shadow-navy/5",
      )}
    >
      <div
        className={cn(
          "container-site flex items-center justify-between gap-3 motion-safe:transition-[height]",
          scrolled ? "h-16" : "h-16 sm:h-[76px]",
        )}
      >
        <Link href="/" aria-label={t("a11y.home")} className="shrink-0">
          <Logo tone={dark ? "light" : "dark"} className="h-7 sm:h-8 xl:h-9" />
        </Link>
        <NavigationMenu
          aria-label={t("a11y.mainNav")}
          className="hidden min-[1152px]:flex"
          align="center"
          anchor={header}
          onValueChange={(value) =>
            setOpened(typeof value === "string" ? value : null)
          }
        >
          <NavigationMenuList onPointerLeave={() => setHovered(null)}>
            {navGroups.map(({ key, items }) => {
              const services = key === "services";

              return (
                <NavigationMenuItem key={key} value={key}>
                  {highlight(key)}
                  <NavigationMenuTrigger
                    {...interactions(key)}
                    className={itemClass}
                    aria-current={active("/" + key) ? "location" : undefined}
                  >
                    {t(`nav.${key}`)}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="grid max-h-[calc(100dvh-7rem)] w-[900px] grid-cols-[235px_1fr] overflow-x-hidden overflow-y-auto rounded-lg">
                      <div className="relative isolate flex flex-col overflow-hidden bg-navy p-6 text-white">
                        <div
                          aria-hidden
                          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,var(--brand-midnight),transparent_80%)]"
                        />
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 235 180"
                          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full [mask-image:linear-gradient(105deg,transparent_10%,black_95%)] text-sky"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray="0.1 7"
                        >
                          {Array.from({ length: 24 }, (_, i) => (
                            <path
                              key={i}
                              d={`M-10 ${80 + i * 4} C100 ${190 - i * 3} 170 ${30 + i * 9} 245 ${4 + i * 9}`}
                              opacity={0.12 + 0.024 * i}
                            />
                          ))}
                        </svg>
                        <p className="text-2xl font-medium tracking-tight">
                          {t(`nav.${key}`)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-grey">
                          {t(`nav.${key}MenuIntro`)}
                        </p>
                        <NavigationMenuLink
                          render={
                            <Link
                              href={services ? "/services" : "/#audiences"}
                            />
                          }
                          className="mt-auto w-fit px-0 pt-6 text-cyan hover:bg-transparent hover:underline focus:bg-transparent focus:underline"
                        >
                          {services
                            ? t("nav.allServices")
                            : t("home.audiences.eyebrow")}
                          <ArrowUpRight aria-hidden />
                        </NavigationMenuLink>
                      </div>
                      <ul className="grid grid-cols-2 gap-1 p-3">
                        {items.map(({ slug, message }) => {
                          const Icon = icons[slug];
                          const href = `/${key}/${slug}`;
                          return (
                            <li key={slug}>
                              <NavigationMenuLink
                                render={<Link href={href} />}
                                aria-current={active(href) ? "page" : undefined}
                                className="group/entry h-full items-start gap-3 rounded-xl p-3 hover:bg-sky/10 focus-visible:bg-sky/10 motion-reduce:transition-none"
                              >
                                <Icon
                                  aria-hidden
                                  className="mt-0.5 size-5 shrink-0 text-midnight group-hover/entry:text-sky group-focus-visible/entry:text-sky motion-safe:transition-colors"
                                  strokeWidth={1.6}
                                />
                                <span>
                                  <span className="block font-medium text-navy">
                                    {t(`${message}.title`)}
                                  </span>
                                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                                    {t(`${message}.short`)}
                                  </span>
                                </span>
                              </NavigationMenuLink>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              );
            })}
            {primaryLinks.map(({ key, href }) => (
              <NavigationMenuItem key={key}>
                {highlight(key)}
                <NavigationMenuLink
                  {...interactions(key)}
                  render={<Link href={href} />}
                  aria-current={active(href) ? "page" : undefined}
                  className={itemClass}
                >
                  {t(`nav.${key}`)}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <LanguageSwitcher onDark={dark} />
          <Link
            href="/contact"
            className={cn(
              "group hidden h-10 items-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors sm:inline-flex",
              dark
                ? "bg-sky text-navy hover:bg-cyan"
                : "bg-navy text-white hover:bg-midnight",
            )}
          >
            {t("nav.cta")}
            <ArrowUpRight
              aria-hidden
              className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-safe:transition-transform"
            />
          </Link>
          <MobileNav onDark={dark} />
        </div>
      </div>
    </header>
  );
}
