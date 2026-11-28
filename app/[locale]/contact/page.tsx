import { Clock } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage.meta" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const { contact } = siteConfig;

  const rows = [
    {
      icon: <ServiceIcon name="email" className="size-7" />,
      label: t("info.email"),
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: <ServiceIcon name="phone" className="size-7" />,
      label: t("info.phone"),
      value: contact.phone,
      href: `tel:${contact.phoneHref}`,
    },
    {
      icon: <ServiceIcon name="location" className="size-7" />,
      label: t("info.address"),
      value: `${contact.address.street}, ${contact.address.city}, ${contact.address.country}`,
    },
    {
      icon: (
        <Clock
          aria-hidden="true"
          className="size-6 text-sky"
          strokeWidth={1.75}
        />
      ),
      label: t("info.hours"),
      value: t("info.hoursValue"),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        image="/images/contact-office.webp"
        variant="background"
        cta={{ label: t("hero.cta"), href: "#project-form" }}
      />
      <section
        id="project-form"
        className="scroll-mt-24 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pb-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <ContactForm />
          </div>
          <aside className="space-y-6 lg:col-span-5 xl:col-span-4">
            <div className="rounded-2xl border bg-card p-8">
              <h2 className="text-xl font-semibold">{t("info.title")}</h2>
              {/* TODO(contact): placeholder contact details, see lib/site.ts */}
              <dl className="mt-6 space-y-5">
                {rows.map(({ icon, label, value, href }) => (
                  <div key={label} className="flex gap-4">
                    <span className="grid size-7 shrink-0 place-items-center">
                      {icon}
                    </span>
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm">
                        {href ? (
                          <a
                            href={href}
                            className="hover:underline hover:decoration-sky"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border bg-card p-8">
              <h2 className="text-xl font-semibold">{t("info.next")}</h2>
              <ol className="mt-6 space-y-5">
                {(["step1", "step2", "step3"] as const).map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent font-heading text-xs font-semibold text-midnight">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t(`info.${s}`)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
