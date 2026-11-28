import { Globe2, Languages, MapPin, ShieldCheck, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";

const items = [
  { key: "local", Icon: MapPin },
  { key: "standards", Icon: ShieldCheck },
  { key: "bilingual", Icon: Languages },
  { key: "endToEnd", Icon: Workflow },
  { key: "region", Icon: Globe2 },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("home.trust");
  return (
    <section
      aria-label={t("label")}
      className="dark border-y border-white/10 bg-midnight"
    >
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-3 lg:flex lg:justify-between">
        {items.map(({ key, Icon }) => (
          <li
            key={key}
            className="flex items-center gap-3 text-sm font-medium text-white/90 last:col-span-2 sm:last:col-span-1"
          >
            <Icon
              aria-hidden="true"
              className="size-4.5 shrink-0 text-cyan"
              strokeWidth={1.75}
            />
            {t(key)}
          </li>
        ))}
      </ul>
    </section>
  );
}
