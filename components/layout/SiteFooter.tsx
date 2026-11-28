import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Link } from "@/i18n/navigation";
import {
  audienceSlugs,
  legalSlugs,
  serviceSlugs,
  siteConfig,
} from "@/lib/site";
import { companyLinks } from "./nav-data";

const socials = [
  // TODO(icons): replace the monograms with the brand's social SVG icons
  { key: "linkedin", label: "LinkedIn", mono: "in" },
  { key: "x", label: "X", mono: "X" },
  { key: "facebook", label: "Facebook", mono: "f" },
  { key: "instagram", label: "Instagram", mono: "ig" },
] as const;

export async function SiteFooter() {
  const t = await getTranslations();
  const { contact } = siteConfig;
  const linkClass =
    "text-sm text-muted-foreground transition-colors hover:text-navy";
  const headClass = "eyebrow mb-4 text-navy";

  return (
    <footer className="relative z-[1] border-t bg-mist/60 text-navy">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="dark" className="h-9" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t("footer.pitch")}
          </p>
          <p className="sr-only">{t("footer.social")}</p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ key, label, mono }) => {
              const href = siteConfig.social[key];
              const cls =
                "grid size-9 place-items-center rounded-lg border bg-white font-mono text-xs font-medium text-muted-foreground transition-colors hover:border-navy/30 hover:text-navy";
              return (
                <li key={key}>
                  {/* TODO(social): links appear once real URLs are set in lib/site.ts */}
                  {href ? (
                    <a
                      href={href}
                      aria-label={label}
                      className={cls}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span aria-hidden="true">{mono}</span>
                    </a>
                  ) : (
                    <span aria-hidden="true" className={`${cls} opacity-50`}>
                      {mono}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav
          aria-label={t("a11y.footerNav")}
          className="grid gap-10 sm:grid-cols-3 lg:col-span-5"
        >
          <div>
            <p className={headClass}>{t("nav.services")}</p>
            <ul className="space-y-2.5">
              {serviceSlugs.map((s) => (
                <li key={s}>
                  <Link href={`/services/${s}`} className={linkClass}>
                    {t(`services.items.${s}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headClass}>{t("nav.solutions")}</p>
            <ul className="space-y-2.5">
              {audienceSlugs.map((s) => (
                <li key={s}>
                  <Link href={`/solutions/${s}`} className={linkClass}>
                    {t(`audiences.items.${s}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headClass}>{t("footer.company")}</p>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.key}>
                  <Link href={l.href} className={linkClass}>
                    {t(`nav.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <p className={headClass}>{t("footer.contact")}</p>
          {/* TODO(contact): placeholder contact details, see lib/site.ts */}
          <address className="space-y-3 text-sm text-muted-foreground not-italic">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2.5 hover:text-navy"
            >
              <ServiceIcon name="email" className="size-5" /> {contact.email}
            </a>
            <a
              href={`tel:${contact.phoneHref}`}
              className="flex items-center gap-2.5 hover:text-navy"
            >
              <ServiceIcon name="phone" className="size-5" /> {contact.phone}
            </a>
            <p className="flex items-start gap-2.5">
              <ServiceIcon name="location" className="size-5" />
              <span>
                {contact.address.street}
                <br />
                {contact.address.city}, {contact.address.country}
              </span>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t">
        <div className="container-site flex flex-col gap-4 py-6 font-mono text-[0.7rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© BaraLink Technologies SARL. {t("footer.rights")}</p>
          <ul
            className="flex flex-wrap gap-x-6 gap-y-2"
            aria-label={t("footer.legalTitle")}
          >
            {legalSlugs.map((s) => (
              <li key={s}>
                <Link href={`/legal/${s}`} className="hover:text-navy">
                  {t(`legal.${s}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
