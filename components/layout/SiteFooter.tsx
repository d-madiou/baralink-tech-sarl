import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { Link } from "@/i18n/navigation";
import { legalSlugs, siteConfig } from "@/lib/site";
import { companyLinks, navGroups } from "./nav-data";

const socialNames = {
  linkedin: "LinkedIn",
  x: "X",
  facebook: "Facebook",
  instagram: "Instagram",
};

const linkClass =
  "inline-block py-1.5 text-sm leading-snug text-grey transition-colors hover:text-cyan focus-visible:text-white";
const headingClass = "mb-3 text-base font-medium text-white";

export async function SiteFooter() {
  const t = await getTranslations();
  const { contact, social } = siteConfig;
  const profiles = Object.entries(social).filter(([, url]) => url);
  return (
    <footer className="relative z-[1] bg-navy text-white">
      <div className="container-site">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 py-8 sm:py-10">
          <Link href="/" aria-label={t("a11y.home")}>
            <Logo tone="light" className="h-8 sm:h-10" />
          </Link>
          <div className="flex items-center gap-8">
            <p className="hidden items-center gap-2 text-sm text-grey sm:flex">
              <MapPin aria-hidden className="size-4 text-cyan" />
              {contact.address.city}, {t("footer.country")}
            </p>
            <a
              href="#main"
              aria-label={t("footer.top")}
              className="group flex items-center gap-3 text-sm text-white hover:text-cyan"
            >
              <span className="hidden border-l border-white/20 pl-8 lg:inline">
                {t("footer.top")}
              </span>
              <span className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors group-hover:border-cyan">
                <ArrowUp
                  aria-hidden
                  className="size-5 group-hover:-translate-y-0.5 motion-safe:transition-transform"
                />
              </span>
            </a>
          </div>
        </div>
        <div className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_2.25fr] lg:gap-16">
          <div>
            <p className="max-w-md text-base leading-relaxed text-mist">
              {t("footer.pitch")}
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-cyan hover:text-white"
            >
              {t("nav.cta")}
              <ArrowUpRight
                aria-hidden
                className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-safe:transition-transform"
              />
            </Link>
            <address className="mt-3 flex flex-col items-start text-sm text-grey not-italic">
              {!contact.email.endsWith("@example.com") && (
                <a className={linkClass} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              )}
              {!contact.phoneHref.endsWith("000000000") && (
                <a className={linkClass} href={`tel:${contact.phoneHref}`}>
                  {contact.phone}
                </a>
              )}
              {!contact.address.street.includes("à confirmer") && (
                <p>{contact.address.street}</p>
              )}
            </address>
            {profiles.length > 0 && (
              <ul
                aria-label={t("footer.social")}
                className="flex flex-wrap gap-x-4"
              >
                {profiles.map(([key, url]) => (
                  <li key={key}>
                    <a className={linkClass} href={url}>
                      {socialNames[key as keyof typeof socialNames]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav
            aria-label={t("a11y.footerNav")}
            className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-[1.15fr_1.15fr_.7fr] sm:gap-x-8"
          >
            {navGroups.map(({ key, items }) => (
              <div key={key}>
                <h2 className={headingClass}>{t(`nav.${key}`)}</h2>
                <ul>
                  {items.map(({ slug, message }) => (
                    <li key={slug}>
                      <Link className={linkClass} href={`/${key}/${slug}`}>
                        {t(`${message}.title`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="max-sm:col-span-2">
              <h2 className={headingClass}>{t("footer.company")}</h2>
              <ul className="grid grid-cols-2 gap-x-5 sm:block">
                {companyLinks.map(({ key, href }) => (
                  <li key={key}>
                    <Link className={linkClass} href={href}>
                      {t(`nav.${key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <div className="flex flex-col-reverse gap-5 border-t border-white/15 py-7 text-xs leading-relaxed text-grey lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {siteConfig.name}. {t("footer.rights")}
          </p>
          <ul
            aria-label={t("footer.legalTitle")}
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {legalSlugs.map((slug) => (
              <li key={slug}>
                <Link href={`/legal/${slug}`} className="hover:text-cyan">
                  {t(`legal.${slug}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
