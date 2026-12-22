"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Activity,
  CircleCheck,
  CircleAlert,
  DatabaseBackup,
  RotateCcw,
  Server,
  Loader2,
} from "lucide-react";
import { cn } from "cn";

const phases = {
  online: { message: "healthy", action: "simulate", next: "offline" },
  offline: { message: "reported", action: "restore", next: "restoring" },
  restoring: { message: "working", action: "restoring", next: "restored" },
  restored: { message: "verified", action: "replay", next: "offline" },
} as const;
type Phase = keyof typeof phases;

function ResponseChart({ phase }: { phase: Phase }) {
  const t = useTranslations("hosting");
  const down = phase === "offline" || phase === "restoring";
  const end =
    phase === "online"
      ? "L340 56 354 60 368 50 376 53 390 44 400 48"
      : down
        ? "L336 20"
        : "L336 20 M364 38 380 55 390 50 400 48";
  const path =
    "M0 64 12 55 22 59 32 45 46 51 56 42 65 58 80 55 88 60 97 50 115 54 126 27 134 36 142 30 154 51 166 56 181 48 192 57 208 43 220 50 230 39 247 55 264 52 275 63 289 49 308 56 322 50 " +
    end;
  return (
    <div className="border-y bg-mist/70 px-5 py-5 sm:px-6">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="text-muted-foreground">{t("response")}</span>
        <span className={cn("font-semibold", down && "text-rose-700")}>
          {down ? t("down") : "148 ms"}
        </span>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 400 96"
        className="my-3 w-full overflow-visible"
        fill="none"
      >
        {[16, 48, 80].map((y) => (
          <path
            key={y}
            d={`M0 ${y}H400`}
            stroke="var(--brand-grey)"
            opacity=".5"
            strokeDasharray="3 5"
          />
        ))}
        {phase !== "online" && (
          <rect
            x="336"
            y="0"
            width={down ? 64 : 28}
            height="96"
            fill="currentColor"
            className="text-rose-100"
          />
        )}
        <path
          d={path}
          stroke="var(--brand-sky)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <g
          transform={down ? "translate(336 20)" : "translate(400 48)"}
          fill="currentColor"
          className={down ? "text-rose-600" : "text-emerald-600"}
        >
          <circle r="10" opacity=".2" className="motion-safe:animate-pulse" />
          <circle r="5" stroke="white" strokeWidth="2" />
        </g>
      </svg>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{t("ago")}</span>
        <span>{t("now")}</span>
      </div>
    </div>
  );
}

export function HostingDemo() {
  const t = useTranslations("hosting");
  const [phase, setPhase] = useState<Phase>("online");
  const busy = phase === "restoring";
  const failed = phase === "offline";
  const StatusIcon = busy ? Loader2 : failed ? CircleAlert : CircleCheck;
  const { message, action, next } = phases[phase];
  useEffect(() => {
    if (!busy) return;
    const timer = window.setTimeout(() => setPhase("restored"), 2000);
    return () => window.clearTimeout(timer);
  }, [busy]);

  return (
    <div className="mx-auto w-full max-w-[510px] overflow-hidden rounded-xl bg-white text-navy shadow-2xl">
      <div className="flex items-center justify-between gap-2 px-5 pt-5 text-sm sm:px-6">
        <h2 className="flex items-center gap-2 font-semibold">
          <Server aria-hidden className="size-5" />
          {t("status")}
        </h2>
        <span className="text-xs text-muted-foreground">{t("demo")}</span>
      </div>
      <div
        role="status"
        aria-atomic="true"
        className={cn(
          "flex items-center gap-3 px-5 py-5 sm:px-6",
          failed
            ? "text-rose-700"
            : busy
              ? "text-midnight"
              : "text-emerald-700",
        )}
      >
        <StatusIcon
          aria-hidden
          className={cn("size-7 shrink-0", busy && "motion-safe:animate-spin")}
        />
        <div>
          <p className="text-xl font-medium tracking-tight sm:text-2xl">
            {t(phase)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{t(message)}</p>
        </div>
      </div>
      <ResponseChart phase={phase} />
      <div className="px-5 pb-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 py-5 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <DatabaseBackup aria-hidden className="size-4" />
            {t("backup")}
          </span>
          <span className="font-medium">{t("time")}</span>
        </div>
        <button
          type="button"
          onClick={() => setPhase(next)}
          disabled={busy}
          className={cn(
            "flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors disabled:cursor-wait",
            failed
              ? "bg-emerald-700 hover:bg-emerald-800"
              : "bg-navy hover:bg-midnight",
          )}
        >
          {phase === "online" ? (
            <Activity aria-hidden className="size-4 text-cyan" />
          ) : (
            <RotateCcw aria-hidden className="size-4" />
          )}
          {t(action)}
        </button>
      </div>
    </div>
  );
}
