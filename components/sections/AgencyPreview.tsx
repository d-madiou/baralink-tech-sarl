"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Layers, RotateCcw } from "lucide-react";

const colors = { blue: "#114a86", purple: "#583692", green: "#096450" };
const defaultName = "Studio Kaloum";

export function AgencyPreview() {
  const t = useTranslations("agency");
  const [name, setName] = useState(defaultName);
  const [color, setColor] = useState<keyof typeof colors>("blue");
  return (
    <div className="bg-navy p-5 text-white [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%,0_24px)] sm:p-9">
      <div className="flex flex-wrap items-end gap-5">
        <label className="min-w-0 flex-1 basis-48 text-sm">
          {t("name")}
          <input
            value={name}
            maxLength={40}
            placeholder={defaultName}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 block h-11 w-full rounded-md border border-white/30 bg-midnight px-3 text-base outline-offset-2 focus:outline-cyan"
          />
        </label>
        <div
          role="group"
          aria-label={t("color")}
          className="flex h-11 items-center gap-3"
        >
          {(Object.keys(colors) as (keyof typeof colors)[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-label={t(key)}
              aria-pressed={key === color}
              onClick={() => setColor(key)}
              style={{ backgroundColor: colors[key] }}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/50 aria-pressed:ring-2 aria-pressed:ring-white aria-pressed:ring-offset-2 aria-pressed:ring-offset-navy"
            >
              {key === color && <Check aria-hidden className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 mb-3 flex items-center justify-between gap-3 text-xs text-grey">
        {t("sample")}
        <button
          type="button"
          onClick={() => {
            setColor("blue");
            setName(defaultName);
          }}
          className="inline-flex cursor-pointer items-center gap-1 py-2 hover:text-white"
        >
          <RotateCcw aria-hidden className="size-3" />
          {t("reset")}
        </button>
      </div>
      <div className="overflow-hidden rounded-lg bg-white text-navy">
        <div
          style={{ backgroundColor: colors[color] }}
          className="flex items-center gap-3 px-5 py-4 text-lg font-semibold text-white motion-safe:transition-colors"
        >
          <Layers aria-hidden className="size-5 shrink-0" />
          <span className="break-all">{name.trim() || defaultName}</span>
        </div>
        <div className="p-5 sm:p-7">
          <p style={{ color: colors[color] }} className="text-sm font-medium">
            {t("report")} · {t("review")}
          </p>
          <h3 className="mt-3 text-xl font-medium tracking-tight">
            {t("ready")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("body")}
          </p>
        </div>
      </div>
    </div>
  );
}
