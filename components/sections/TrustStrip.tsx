import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";

const items = [
  { key: "local", icon: "location" },
  { key: "standards", icon: "quality" },
  { key: "bilingual", icon: "global" },
  { key: "endToEnd", icon: "devops" },
  { key: "region", icon: "local" },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("home.trust");
  return (
    <section aria-label={t("label")} className="border-b bg-background">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-3 lg:flex lg:justify-between">
        {items.map(({ key, icon }) => (
          <li
            key={key}
            className="flex items-center gap-3 text-sm font-medium text-foreground last:col-span-2 sm:last:col-span-1"
          >
            <ServiceIcon name={icon} className="size-6" />
            {t(key)}
          </li>
        ))}
      </ul>
    </section>
  );
}
