"use client";

import { ChartColumn, Download, TrendingUp, TrendingDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "cn";

const surveys = [
  { Conakry: 212, Kindia: 123, Mamou: 105 },
  { Conakry: 288, Kindia: 172, Mamou: 130 },
  { Conakry: 304, Kindia: 246, Mamou: 170 },
  { Conakry: 261, Kindia: 194, Mamou: 165 },
  { Conakry: 384, Kindia: 309, Mamou: 227 },
  { Conakry: 510, Kindia: 390, Mamou: 280 },
];
const totals = surveys.map((row) =>
  Object.values(row).reduce((a, b) => a + b, 0),
);
const peak = Math.max(...totals);

export function DataDemo() {
  const t = useTranslations("analytics");
  const locale = useLocale();
  const [selected, select] = useState(surveys.length - 1);
  const number = new Intl.NumberFormat(locale);
  const months = surveys.map((_, i) => new Date(Date.UTC(2026, i, 1)));
  const month = (i: number, style: "short" | "long" = "long") =>
    months[i].toLocaleDateString(locale, { month: style, timeZone: "UTC" });
  const rows = Object.entries(surveys[selected]);
  const total = totals[selected];
  const delta = selected
    ? Math.round(100 * (total / totals[selected - 1] - 1))
    : 0;
  const Trend = delta < 0 ? TrendingDown : TrendingUp;
  const period = month(selected) + " 2026";
  const csv = [
    [t("month"), t("region"), t("surveys"), "Source"],
    ...rows.map(([region, count]) => [period, region, count, t("sample")]),
    [period, t("total"), total, t("sample")],
  ]
    .map((row) => row.join(","))
    .join("\r\n");
  return (
    <div className="mx-auto w-full max-w-[510px] overflow-hidden rounded-xl bg-white text-navy shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-mist px-4 py-4 sm:px-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <ChartColumn aria-hidden className="size-5" />
          {t("dashboard")}
        </h2>
        <span className="text-xs text-muted-foreground">{t("sample")}</span>
      </div>
      <div className="p-4 sm:p-6">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-muted-foreground">
            {t("surveys")} · {period}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">
              {number.format(total)}
            </span>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              {selected > 0 ? (
                <>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 font-medium",
                      delta < 0 ? "text-amber-800" : "text-emerald-700",
                    )}
                  >
                    <Trend aria-hidden className="size-4" />
                    {delta > 0 ? "+" : ""}
                    {delta}%
                  </span>
                  {t("comparison", { month: month(selected - 1) })}
                </>
              ) : (
                t("first")
              )}
            </span>
          </div>
        </div>
        <div
          role="group"
          aria-label={t("select")}
          className="mt-5 grid grid-cols-6"
        >
          {totals.map((count, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={selected === i}
              aria-label={`${month(i)} 2026 · ${count} ${t("surveys")}`}
              onClick={() => select(i)}
              className="group cursor-pointer rounded-sm text-xs text-muted-foreground capitalize focus-visible:outline-2 focus-visible:outline-sky aria-pressed:font-semibold aria-pressed:text-navy"
            >
              <span className="flex h-24 items-end justify-center border-b border-navy/15">
                <span
                  style={{ height: `${(100 * count) / peak}%` }}
                  className="block w-3/5 max-w-11 rounded-t bg-sky/25 transition-colors group-hover:bg-sky/55 group-aria-pressed:bg-midnight group-aria-pressed:shadow-[inset_0_4px_var(--brand-sky)]"
                />
              </span>
              <span className="block pt-2">
                {month(i, "short").replace(".", "")}
              </span>
            </button>
          ))}
        </div>
        <dl className="my-5 space-y-3 border-t pt-5">
          {rows.map(([region, count]) => (
            <div
              key={region}
              className="grid grid-cols-[5rem_1fr] items-center text-sm"
            >
              <dt>{region}</dt>
              <dd className="flex items-center gap-3 font-medium tabular-nums">
                <span
                  aria-hidden
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist"
                >
                  <span
                    style={{ transform: `scaleX(${count / total})` }}
                    className="block h-full origin-left rounded-full bg-sky motion-safe:transition-transform motion-safe:duration-500"
                  />
                </span>
                <span className="w-9 text-right">{number.format(count)}</span>
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={`data:text/csv;charset=utf-8,${encodeURIComponent("\uFEFF" + csv)}`}
          download={`baralink-demo-2026-${String(selected + 1).padStart(2, "0")}.csv`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy px-2 py-2 text-sm font-medium text-white hover:bg-midnight"
        >
          <Download aria-hidden className="size-4 shrink-0 text-cyan" />
          {t("download")} <span className="text-xs text-cyan">CSV</span>
        </a>
      </div>
    </div>
  );
}
