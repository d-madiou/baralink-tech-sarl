"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { Link } from "@/i18n/navigation";
import type { AudienceSlug } from "@/lib/site";
import { AudienceDiagram } from "./AudienceDiagram";

type AudiencePanel = {
  slug: AudienceSlug;
  title: string;
  description: string;
  labels: string[];
};

export function AudiencePanels({
  items,
  discoverLabel,
  label,
}: {
  items: AudiencePanel[];
  discoverLabel: string;
  label: string;
}) {
  const [active, setActive] = useState(0);
  const panels = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = panels.current;
    if (!root) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    function track() {
      if (!desktop.matches || !root) return;
      const middle = (window.innerHeight + 64) / 2;
      let closest = 0;
      let distance = Infinity;
      Array.from(root.children).forEach((panel, i) => {
        const rect = panel.getBoundingClientRect();
        const delta = Math.abs(rect.top + rect.height / 2 - middle);
        if (delta < distance) {
          closest = i;
          distance = delta;
        }
      });
      setActive(closest);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return (
    <div className="mt-10 grid items-start lg:mt-20 lg:grid-cols-[39fr_61fr] lg:gap-14">
      <nav
        aria-label={label}
        className="sticky top-[clamp(6rem,22vh,14rem)] hidden lg:block"
      >
        <ol className="relative grid gap-[clamp(2rem,7vh,4rem)]">
          {items.map(({ slug, title }, i) => (
            <li key={slug} className="relative">
              {i < items.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-4 left-[15px] h-[calc(100%+clamp(2rem,7vh,4rem))] w-px bg-navy/15"
                >
                  <span
                    className={cn(
                      "block h-full origin-top bg-sky motion-safe:transition-transform motion-safe:duration-500",
                      i >= active && "scale-y-0",
                    )}
                  />
                </span>
              )}
              <a
                href={`#audience-${slug}`}
                aria-current={active === i ? "step" : undefined}
                className={cn(
                  "relative flex items-start gap-4 text-xl leading-8 tracking-tight hover:text-navy",
                  active === i
                    ? "font-medium text-navy"
                    : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border bg-white font-mono text-sm text-navy transition-colors",
                    active === i
                      ? "border-sky bg-sky"
                      : i < active
                        ? "border-sky"
                        : "border-navy/20",
                  )}
                >
                  {i + 1}
                </span>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div ref={panels} className="grid min-w-0 gap-12 lg:gap-24">
        {items.map((item, i) => (
          <article
            key={item.slug}
            id={`audience-${item.slug}`}
            className="scroll-mt-24 outline-none lg:scroll-mt-[14vh]"
            tabIndex={-1}
          >
            <h3 className="mb-5 flex items-center gap-3 text-xl leading-tight font-medium lg:sr-only">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky font-mono text-sm">
                {i + 1}
              </span>
              {item.title}
            </h3>
            <div className="overflow-hidden bg-navy text-white [clip-path:polygon(6%_0,100%_0,100%_100%,0_100%,0_8%)]">
              <AudienceDiagram slug={item.slug} labels={item.labels} />
              <div className="border-t border-white/10 p-6 sm:p-8">
                <p className="leading-relaxed text-mist/90">
                  {item.description}
                </p>
                <Link
                  href={`/solutions/${item.slug}`}
                  aria-label={`${discoverLabel} · ${item.title}`}
                  className="group mt-5 inline-flex items-center gap-2 font-medium text-cyan hover:text-white"
                >
                  {discoverLabel}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 group-hover:translate-x-1 motion-safe:transition-transform"
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
