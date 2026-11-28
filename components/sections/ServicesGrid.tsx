import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { serviceSlugs, type ServiceSlug } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

/** Point on a circle, as % of the (square) orbit box. Angle in degrees, 0° = right, clockwise. */
function at(radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    left: `${50 + radius * Math.cos(rad)}%`,
    top: `${50 + radius * Math.sin(rad)}%`,
  };
}

// Services alternate between the outer and middle rings, evenly spread.
const nodes: { slug: ServiceSlug; radius: number; angle: number }[] = [
  { slug: "web-development", radius: 50, angle: -135 },
  { slug: "mobile-apps", radius: 34, angle: -75 },
  { slug: "ai-integration", radius: 50, angle: -15 },
  { slug: "data-analytics", radius: 34, angle: 45 },
  { slug: "cloud-devops", radius: 50, angle: 105 },
  { slug: "design-consulting", radius: 34, angle: 165 },
];

const dots = [
  { radius: 50, angle: 165, className: "size-3.5 bg-gold" },
  { radius: 50, angle: 40, className: "size-3.5 bg-gold" },
  { radius: 34, angle: -15, className: "size-3 bg-sky" },
  { radius: 34, angle: 105, className: "size-3 bg-sky" },
  { radius: 21, angle: -120, className: "size-2 bg-cyan" },
];

async function Orbit() {
  const t = await getTranslations("services.items");
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[540px]"
      aria-hidden="true"
    >
      {/* rings */}
      {[100, 68, 42].map((size) => (
        <span
          key={size}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-midnight/12"
          style={{ width: `${size}%`, height: `${size}%` }}
        />
      ))}

      {/* centre: brand symbol */}
      <span className="absolute top-1/2 left-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-[-18%] rounded-full bg-sky/15 blur-2xl" />
        <span className="relative grid size-full place-items-center rounded-full bg-navy shadow-xl shadow-navy/25">
          <Image
            src="/brand/symbol-white.png"
            alt=""
            width={381}
            height={256}
            className="w-[56%]"
          />
        </span>
      </span>

      {/* decorative dots */}
      {dots.map((d, i) => (
        <span
          key={i}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
            d.className,
          )}
          style={at(d.radius, d.angle)}
        />
      ))}

      {/* service nodes */}
      {nodes.map(({ slug, radius, angle }) => (
        <span
          key={slug}
          className={cn(
            "absolute flex aspect-square -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-full border border-midnight/8 bg-white px-2 text-center shadow-lg shadow-midnight/8",
            radius === 50 ? "w-[23%]" : "w-[20%]",
          )}
          style={at(radius, angle)}
        >
          <ServiceIcon name={slug} className="size-8 xl:size-9" />
          <span className="font-heading text-[0.68rem] leading-tight font-medium text-navy xl:text-xs">
            {t(`${slug}.title`)}
          </span>
        </span>
      ))}
    </div>
  );
}

export async function ServicesGrid() {
  const t = await getTranslations();
  return (
    <section className="bg-background section-y">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow={t("home.services.eyebrow")}
          title={t("home.services.title")}
          subtitle={t("home.services.subtitle")}
        />

        <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <Reveal className="hidden lg:block">
            <Orbit />
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {serviceSlugs.map((slug, i) => (
              <li key={slug}>
                <Reveal delay={i * 0.05} className="h-full">
                  <Link
                    href={`/services/${slug}`}
                    className="group flex h-full flex-col justify-between gap-8 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/60 hover:shadow-xl hover:shadow-midnight/8"
                  >
                    <span className="flex items-start justify-between">
                      <ServiceIcon name={slug} className="size-12" />
                      <ArrowRight
                        aria-hidden="true"
                        className="size-5 text-navy transition-transform group-hover:translate-x-1"
                      />
                    </span>
                    <h3 className="text-lg font-semibold">
                      {t(`services.items.${slug}.title`)}
                    </h3>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-12 rounded-md border-navy/80 bg-transparent px-8 text-[0.95rem] font-semibold text-navy hover:bg-navy hover:text-white",
            )}
          >
            {t("home.services.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
