import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  MessageCircle,
  CalendarDays,
  BellRing,
  Workflow,
  Check,
  Globe,
  PanelsTopLeft,
  Smartphone,
  Wallet,
  Blocks,
  Package,
  GraduationCap,
  Headphones,
  Cloud,
  DatabaseBackup,
  Mail,
  Headset,
  ClipboardList,
  Database,
  ChartColumn,
  FileText,
} from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { serviceCapabilities, serviceImages } from "@/lib/site";
import { DataDemo } from "./DataDemo";
import { HostingDemo } from "./HostingDemo";
import { InventoryDemo } from "./InventoryDemo";
import { SoftwareDemo } from "./SoftwareDemo";
import { AutomationDemo } from "./AutomationDemo";
import { CtaBanner } from "./CtaBanner";

const icons = {
  whatsappAssistant: MessageCircle,
  ordersAppointments: CalendarDays,
  reminders: BellRing,
  taskAutomation: Workflow,
  websites: Globe,
  webApps: PanelsTopLeft,
  mobileApps: Smartphone,
  mobileMoney: Wallet,
  erp: Blocks,
  invoicingStock: Package,
  training: GraduationCap,
  itSupport: Headphones,
  hosting: Cloud,
  backups: DatabaseBackup,
  workspace: Mail,
  support24: Headset,
  mobileCollection: ClipboardList,
  database: Database,
  dashboards: ChartColumn,
  autoReports: FileText,
};

const demos = {
  "data-business-intelligence": { content: "analytics", Demo: DataDemo },
  "hosting-maintenance": { content: "hosting", Demo: HostingDemo },
  "ai-automation": { content: "automation", Demo: AutomationDemo },
  "software-development": { content: "software", Demo: SoftwareDemo },
  "business-digitalisation": { content: "digitalisation", Demo: InventoryDemo },
} as const;

export async function InteractiveService({
  slug,
}: {
  slug: keyof typeof demos;
}) {
  const { content, Demo } = demos[slug];
  const t = await getTranslations();
  const service = await getTranslations(`services.items.${slug}`);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy pt-28 text-white lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,var(--brand-midnight),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 bg-[radial-gradient(var(--brand-sky)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse,black,transparent_72%)] bg-size-[16px_16px] opacity-25"
        />
        <div className="container-site">
          <div className="grid items-center gap-10 pb-14 lg:grid-cols-[1.07fr_1fr] lg:gap-14 lg:pb-20">
            <div>
              <p className="flex items-center gap-2 text-sm text-cyan">
                <Link href="/services" className="text-grey hover:text-white">
                  {t("nav.services")}
                </Link>
                <ChevronRight className="size-4" aria-hidden />
                {service("title")}
              </p>
              <h1 className="mt-7 max-w-[17ch] text-[clamp(2.4rem,4.55vw,4rem)] leading-[1.04] font-medium tracking-[-0.05em] text-balance">
                {t(`${content}.title`)}
              </h1>
              <p className="mt-6 max-w-lg leading-relaxed text-grey sm:text-lg">
                {t(`${content}.intro`)}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-3 rounded-full bg-sky px-6 text-navy hover:bg-cyan"
                >
                  {t("nav.cta")}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a
                  href="#features"
                  className="inline-flex h-11 items-center gap-2 hover:text-cyan"
                >
                  {t("serviceDetail.explore")}
                  <ArrowDown className="size-4 text-cyan" aria-hidden />
                </a>
              </div>
            </div>
            <Demo />
          </div>
          <dl className="flex flex-wrap justify-between gap-5 border-t border-white/15 py-8">
            {(["forWho", "delay"] as const).map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
              >
                <dt className="text-sm text-grey">
                  {t(
                    k === "forWho"
                      ? "servicesPage.forWho"
                      : "serviceDetail.delayLabel",
                  )}
                </dt>
                <dd className="font-medium">{service(k)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section
        id="features"
        className="container-site scroll-mt-16 section-y text-navy"
      >
        <h2 className="max-w-xl text-3xl leading-tight font-medium tracking-tight sm:text-[2.6rem]">
          {t("serviceDetail.capabilitiesTitle")}
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCapabilities[slug].map(({ key }) => {
            const Icon = icons[key];
            return (
              <li key={key} className="border-t pt-6">
                <Icon
                  className="size-7 text-midnight"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-5 text-lg font-medium">
                  {t(`capabilities.${key}`)}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {t(`serviceFeatures.${key}`)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="bg-mist section-y">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <figure className="relative isolate flex min-h-80 items-end overflow-hidden bg-navy p-7 text-white [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] sm:min-h-96 sm:p-10">
            <Image
              src={serviceImages[slug]}
              fill
              alt=""
              sizes="(min-width:1024px) 45vw, 100vw"
              className="absolute -z-20 object-cover object-right"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/55 to-transparent" />
            <figcaption>
              <span className="eyebrow text-cyan">
                {t("serviceDetail.exampleLabel")}
              </span>
              <p className="mt-3 text-xl leading-snug tracking-tight sm:text-2xl">
                {service("example")}
              </p>
            </figcaption>
          </figure>
          <div className="space-y-8">
            {(["problem", "answer"] as const).map((k) => (
              <div key={k}>
                <h2 className="text-2xl font-medium tracking-tight">
                  {t(`serviceDetail.${k}Label`)}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {service(k)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-site grid gap-8 pt-16 lg:grid-cols-[1fr_1.6fr] lg:pt-24">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {t("serviceDetail.termsTitle")}
        </h2>
        <ul className="divide-y border-y">
          {(["t1", "t2", "t3", "t4"] as const).map((k) => (
            <li key={k} className="flex items-start gap-4 py-5">
              <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
              {t(`serviceDetail.terms.${k}`)}
            </li>
          ))}
        </ul>
      </section>
      <CtaBanner />
    </>
  );
}
