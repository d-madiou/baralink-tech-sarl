"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, ChartColumn, Boxes, ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/navigation";

const goals = [
  { key: "sell", Icon: ShoppingBag, slug: "software-development" },
  { key: "manage", Icon: Boxes, slug: "business-digitalisation" },
  { key: "measure", Icon: ChartColumn, slug: "data-business-intelligence" },
] as const;

export function SmePlanner() {
  const t = useTranslations("sme");
  const [goal, setGoal] = useState<(typeof goals)[number]>(goals[0]);
  return (
    <div className="bg-navy p-5 text-white [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%,0_24px)] sm:p-9">
      <div
        role="group"
        aria-label={t("goal")}
        className="grid grid-cols-3 border-b border-white/20"
      >
        {goals.map((item) => (
          <button
            type="button"
            key={item.key}
            onClick={() => setGoal(item)}
            aria-pressed={goal === item}
            className="flex cursor-pointer flex-col items-center gap-3 border-b-2 border-transparent px-1 py-4 text-xs text-grey hover:text-white aria-pressed:border-cyan aria-pressed:text-cyan sm:text-sm"
          >
            <item.Icon aria-hidden className="size-6" />
            {t(item.key)}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <ol
          key={goal.key}
          className="my-7 space-y-6 motion-safe:animate-fade-up"
        >
          {(["start", "later"] as const).map((step, i) => (
            <li key={step} className="flex gap-4">
              <span aria-hidden className="mt-1 font-mono text-sm text-gold">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-medium">{t(step)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-grey sm:text-base">
                  {t(`${goal.key}Plan.${step}`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Link
        href={`/services/${goal.slug}`}
        className="inline-flex items-center gap-2 rounded-full bg-sky px-5 py-3 text-sm font-medium text-navy hover:bg-cyan"
      >
        {t("link")}
        <ArrowUpRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}
