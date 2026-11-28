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
    <section
      aria-label={t("label")}
      className="border-y bg-white/60 backdrop-blur"
    >
      <ul className="container-site grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
        {items.map(({ key, icon }) => (
          <li
            key={key}
            className="flex items-center gap-3 py-5 text-sm text-navy/75 last:col-span-2 sm:last:col-span-1 lg:justify-center lg:px-4"
          >
            <ServiceIcon name={icon} className="size-5" />
            {t(key)}
          </li>
        ))}
      </ul>
    </section>
  );
}
