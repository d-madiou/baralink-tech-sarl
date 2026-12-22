"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  BriefcaseBusiness,
  Check,
  CircleCheck,
  Monitor,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { cn } from "cn";

const stages = [
  { key: "business", Icon: BriefcaseBusiness },
  { key: "it", Icon: Monitor },
  { key: "security", Icon: ShieldCheck },
] as const;

export function ApprovalDemo() {
  const t = useTranslations("enterprise");
  const [step, setStep] = useState(0);
  const done = step === stages.length;
  const current = stages[step];
  return (
    <div className="bg-navy text-white [clip-path:polygon(26px_0,100%_0,100%_100%,0_100%,0_26px)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-6 py-5 sm:px-9">
        <h3 className="font-medium">{t("project")}</h3>
        <span className="text-xs text-cyan">
          {t("demo")} · {step}/{stages.length}
        </span>
      </div>
      <div className="p-5 sm:p-9">
        <ol className="grid grid-cols-3">
          {stages.map(({ key, Icon }, i) => (
            <li
              key={key}
              aria-current={step === i ? "step" : undefined}
              className="relative flex flex-col items-center gap-3 text-center text-xs sm:text-sm"
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className="absolute top-6 right-1/2 h-px w-full bg-white/20"
                >
                  <span
                    className={cn(
                      "block h-full origin-left bg-cyan motion-safe:transition-transform motion-safe:duration-500",
                      i > step && "scale-x-0",
                    )}
                  />
                </span>
              )}
              <span
                className={cn(
                  "relative grid size-12 place-items-center rounded-full border transition-colors",
                  i < step
                    ? "border-cyan bg-cyan text-navy"
                    : i === step
                      ? "border-gold bg-midnight text-gold"
                      : "border-white/20 bg-navy text-grey",
                )}
              >
                {i < step ? (
                  <Check aria-hidden className="size-5" />
                ) : (
                  <Icon aria-hidden className="size-5" />
                )}
              </span>
              <span className={i > step ? "text-grey" : "text-white"}>
                {t(`roles.${key}`)}
              </span>
            </li>
          ))}
        </ol>
        <div
          role="status"
          aria-atomic="true"
          className="mt-8 min-h-36 border-t border-white/15 pt-6 sm:min-h-40"
        >
          <div key={step} className="motion-safe:animate-fade-up">
            <h4 className="flex items-center gap-2 text-xl font-medium tracking-tight">
              {done && <CircleCheck aria-hidden className="size-5 text-cyan" />}
              {done ? t("done") : t(`checks.${current.key}`)}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-grey sm:text-base">
              {done ? t("summary") : t(`details.${current.key}`)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStep(done ? 0 : step + 1)}
          className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-sky px-5 text-sm font-medium text-navy hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {done ? (
            <RotateCcw aria-hidden className="size-4" />
          ) : (
            <Check aria-hidden className="size-4" />
          )}
          {t(done ? "reset" : "approve")}
        </button>
      </div>
    </div>
  );
}
