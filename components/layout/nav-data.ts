import { audienceSlugs, serviceSlugs } from "@/lib/site";

/** Pages whose header area is dark (the site header turns white-on-transparent there). */
export function hasDarkHero(pathname: string) {
  return (
    pathname === "/" ||
    pathname.startsWith("/services/") ||
    pathname.startsWith("/solutions/") ||
    pathname === "/contact" ||
    pathname === "/about"
  );
}

export const primaryLinks = [
  { key: "products", href: "/products" },
  { key: "work", href: "/work" },
  { key: "about", href: "/about" },
  { key: "insights", href: "/insights" },
] as const;

export const companyLinks = [
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "work", href: "/work" },
  { key: "careers", href: "/careers" },
  { key: "insights", href: "/insights" },
  { key: "contact", href: "/contact" },
] as const;

export { audienceSlugs, serviceSlugs };
