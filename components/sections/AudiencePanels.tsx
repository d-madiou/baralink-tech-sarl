"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "cn";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Link } from "@/i18n/navigation";
import type { AudienceSlug } from "@/lib/site";

export type AudiencePanel = {
  slug: AudienceSlug;
  title: string;
  description: string;
  image: string;
};

/**
 * Expanding image panels (desktop): the active panel opens wide with its full
 * text, the others stay narrow. Hover or keyboard focus changes the active one.
 * Below lg, panels are stacked cards that always show their content.
 */
export function AudiencePanels({
  items,
  discoverLabel,
}: {
  items: AudiencePanel[];
  discoverLabel: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop: expanding panels */}
      <ul className="mt-12 hidden h-[500px] gap-3 lg:flex">
        {items.map((item, i) => {
          const open = i === active;
          return (
            <li
              key={item.slug}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "relative min-w-0 overflow-hidden rounded-2xl bg-navy transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none",
                open ? "grow-[3.2]" : "grow",
              )}
              style={{ flexBasis: 0 }}
            >
              <Link
                href={`/solutions/${item.slug}`}
                onFocus={() => setActive(i)}
                className="group absolute inset-0 block text-white"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={cn(
                    "object-cover transition-transform duration-700 ease-out motion-reduce:transition-none",
                    open ? "scale-100" : "scale-110",
                  )}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 bg-linear-to-t transition-opacity duration-500",
                    open
                      ? "from-navy/95 via-navy/45 to-navy/5"
                      : "from-navy/95 via-navy/70 to-navy/40",
                  )}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 xl:p-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ServiceIcon name={item.slug} className="size-9" />
                  </div>
                  <h3
                    className={cn(
                      "mt-4 font-semibold text-white transition-[font-size] duration-500",
                      open
                        ? "max-w-md text-[1.75rem] leading-tight"
                        : "text-lg leading-snug",
                    )}
                  >
                    {item.title}
                  </h3>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none",
                      open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/75">
                        {item.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
                        {discoverLabel}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 text-gold transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Phones / tablets: stacked image cards */}
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
        {items.map((item, i) => (
          <li key={item.slug}>
            <Link
              href={`/solutions/${item.slug}`}
              className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-navy p-6 text-white"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy/95 via-navy/55 to-navy/10"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-white/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ServiceIcon name={item.slug} className="size-8" />
                </div>
                <h3 className="mt-3 text-xl leading-snug font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                  {discoverLabel}
                  <ArrowRight aria-hidden="true" className="size-4 text-gold" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
