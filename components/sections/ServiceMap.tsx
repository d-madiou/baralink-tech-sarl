import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Link } from "@/i18n/navigation";
import { serviceSlugs } from "@/lib/site";

export async function ServiceMap() {
  const t = await getTranslations();
  return (
    <nav aria-label={t("nav.services")} className="service-map">
      <div className="service-core" aria-hidden="true">
        <Image
          src="/brand/symbol-white.png"
          alt=""
          width={381}
          height={256}
          className="w-1/2"
        />
      </div>
      {serviceSlugs.map((slug, i) => {
        // All traces converge at (120, 240) on a 600 × 480 grid.
        const y = 48 + i * 96;
        const x = 320 - Math.abs(i - 2) * 34;
        const path = `M120 240 C240 240 ${x - 100} ${y} ${x} ${y}`;
        return (
          <div
            key={slug}
            className="service-branch"
            style={{ animationDelay: `${i * 1.4}s` }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 600 480"
              fill="none"
              stroke="currentColor"
            >
              <path d={path} opacity=".55" />
              <path
                d={path}
                pathLength="100"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="7 107"
                className="service-signal"
              />
              <circle cx={x} cy={y} r="4" fill="currentColor" />
            </svg>
            <Link
              href={`/services/${slug}`}
              className="service-node"
              style={{ left: `${x / 6}%`, top: `${y / 4.8}%` }}
            >
              <ServiceIcon name={slug} className="size-[6cqw]" />
              {t(`services.items.${slug}.title`)}
              <ArrowUpRight
                aria-hidden
                className="ml-auto size-[3cqw] shrink-0 text-cyan max-[360px]:hidden"
              />
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
