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

// Each ring turns as one layer; nodes and dots ride on it. Both service rings share
// direction and speed so their nodes never collide; only the inner dots counter-turn.
type Ring = {
  radius: number;
  direction: "cw" | "ccw";
  duration: number; // seconds per turn
  nodes: { slug: ServiceSlug; angle: number }[];
  dots: { angle: number; className: string }[];
};

const rings: Ring[] = [
  {
    radius: 50,
    direction: "cw",
    duration: 80,
    nodes: [
      { slug: "ai-automation", angle: -140 },
      { slug: "data-business-intelligence", angle: -20 },
      { slug: "hosting-maintenance", angle: 100 },
    ],
    dots: [
      { angle: 165, className: "size-3.5 bg-gold" },
      { angle: 40, className: "size-3.5 bg-gold" },
    ],
  },
  {
    radius: 34,
    direction: "cw",
    duration: 80,
    nodes: [
      { slug: "software-development", angle: -80 },
      { slug: "business-digitalisation", angle: 140 },
    ],
    dots: [
      { angle: -15, className: "size-3 bg-sky" },
      { angle: 105, className: "size-3 bg-sky" },
    ],
  },
  {
    radius: 21,
    direction: "ccw",
    duration: 50,
    nodes: [],
    dots: [
      { angle: -120, className: "size-2 bg-cyan" },
      { angle: 60, className: "size-2 bg-sky" },
    ],
  },
];

// Literal class names so Tailwind generates them; paused on hover, off for reduced motion.
const spin = {
  cw: "animate-orbit-cw group-hover/orbit:[animation-play-state:paused] motion-reduce:animate-none",
  ccw: "animate-orbit-ccw group-hover/orbit:[animation-play-state:paused] motion-reduce:animate-none",
} as const;

async function Orbit() {
  const t = await getTranslations("services.items");
  return (
    // Outer box reserves room for nodes that sit on the outer ring (half a node beyond it).
    <div
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      <div className="group/orbit absolute inset-[11.5%]">
        {/* ring outlines (static) */}
        {[100, 68, 42].map((size) => (
          <span
            key={size}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-midnight/15"
            style={{ width: `${size}%`, height: `${size}%` }}
          />
        ))}

        {/* centre: brand symbol */}
        <span className="absolute top-1/2 left-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2">
          <span className="relative grid size-full place-items-center rounded-full border border-sky bg-midnight shadow-xl shadow-sky/30">
            <Image
              src="/brand/symbol-white.png"
              alt=""
              width={381}
              height={256}
              className="w-[56%]"
            />
          </span>
        </span>

        {/* turning layers */}
        {rings.map((ring) => {
          const counter = ring.direction === "cw" ? spin.ccw : spin.cw;
          return (
            <div
              key={ring.radius}
              data-ring
              className={cn("absolute inset-0", spin[ring.direction])}
              style={{ animationDuration: `${ring.duration}s` }}
            >
              {ring.dots.map((d) => (
                <span
                  key={d.angle}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                    d.className,
                  )}
                  style={at(ring.radius, d.angle)}
                />
              ))}
              {ring.nodes.map(({ slug, angle }) => (
                <span
                  key={slug}
                  className={cn(
                    "absolute aspect-square -translate-x-1/2 -translate-y-1/2",
                    ring.radius === 50 ? "w-[27%]" : "w-[23%]",
                  )}
                  style={at(ring.radius, angle)}
                >
                  <span
                    data-ring
                    data-node={slug}
                    className={cn(
                      "flex size-full flex-col items-center justify-center gap-1.5 rounded-full border border-sky/30 bg-midnight px-2 text-center shadow-lg shadow-midnight/8",
                      counter,
                    )}
                    style={{ animationDuration: `${ring.duration}s` }}
                  >
                    <ServiceIcon name={slug} className="size-6" />
                    <span className="font-heading text-[0.6rem] leading-tight font-medium text-white">
                      {t(`${slug}.title`)}
                    </span>
                  </span>
                </span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export async function ServicesGrid() {
  const t = await getTranslations();
  return (
    <section className="orbit-link bg-white py-16 text-navy sm:py-20">
      <div className="container-site">
        <SectionHeading
          align="center"
          compact
          eyebrow={t("home.services.eyebrow")}
          title={t("home.services.title")}
          subtitle={t("home.services.subtitle")}
        />

        <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
          <Reveal className="hidden lg:block">
            <Orbit />
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-2">
            {serviceSlugs.map((slug, i) => (
              <li key={slug} className="sm:last:odd:col-span-2">
                <Reveal delay={i * 0.05} className="h-full">
                  <Link
                    data-card={slug}
                    href={`/services/${slug}`}
                    className="group flex h-full flex-col justify-between gap-5 rounded-xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky hover:bg-mist hover:shadow-[0_12px_40px_-16px_rgba(10,26,47,0.25)]"
                  >
                    <span className="flex items-start justify-between">
                      <ServiceIcon name={slug} className="size-9" />
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-navy transition-transform group-hover:translate-x-1"
                      />
                    </span>
                    <h3 className="text-[0.95rem] font-semibold">
                      {t(`services.items.${slug}.title`)}
                    </h3>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-10 rounded-full border-navy/60 bg-transparent px-6 text-sm font-semibold text-navy hover:bg-cyan hover:text-navy",
            )}
          >
            {t("home.services.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
