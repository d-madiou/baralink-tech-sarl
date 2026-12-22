"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  CalendarCheck,
  BellRing,
  ShoppingBag,
  Stethoscope,
  BedDouble,
  Store,
  CheckCheck,
  Heart,
  Coffee,
  Smile,
  Star,
  Music,
  Camera,
  Plane,
  Sun,
  Bike,
  Sparkles,
  MessageCircle,
  Pizza,
  Headphones,
  Cloud,
  Send,
  Moon,
  Gift,
  Flower2,
  Umbrella,
  IceCreamCone,
} from "lucide-react";
import { cn } from "cn";

const examples = {
  clinic: { tab: Stethoscope, result: CalendarCheck },
  hotel: { tab: BedDouble, result: BellRing },
  shop: { tab: Store, result: ShoppingBag },
};
type Example = keyof typeof examples;

const doodles = [
  Smile,
  Coffee,
  Star,
  Plane,
  Heart,
  Music,
  Camera,
  Sparkles,
  Bike,
  Sun,
  Cloud,
  Pizza,
  MessageCircle,
  Moon,
  Headphones,
  Gift,
  Send,
  Flower2,
  Umbrella,
  IceCreamCone,
];

function ChatWallpaper() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full text-[#897c65] opacity-[0.16]"
    >
      <defs>
        <pattern
          id="chat-doodles"
          width="210"
          height="168"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-12)"
        >
          {doodles.map((Doodle, i) => {
            const x = 20 + (i % 5) * 42;
            const y = 19 + Math.floor(i / 5) * 42 + (i % 3) * 3;
            const size = 16 + ((i * 7) % 14);
            return (
              <g
                key={i}
                transform={`translate(${x} ${y}) rotate(${((i * 47) % 62) - 31})`}
              >
                <Doodle
                  x={-size / 2}
                  y={-size / 2}
                  size={size}
                  strokeWidth={1.3}
                />
                <circle
                  cx="18"
                  cy="13"
                  r={i % 2 ? 1.3 : 2.4}
                  stroke="currentColor"
                  fill="none"
                />
              </g>
            );
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chat-doodles)" />
    </svg>
  );
}

export function AutomationDemo() {
  const t = useTranslations("automation");
  const [active, setActive] = useState<Example>("clinic");
  const Icon = examples[active].result;
  return (
    <div className="relative mx-auto w-full max-w-[510px]">
      <div
        role="group"
        aria-label={t("demo")}
        className="flex border-b border-white/20"
      >
        {(Object.keys(examples) as Example[]).map((key) => {
          const TabIcon = examples[key].tab;
          return (
            <button
              type="button"
              key={key}
              aria-pressed={active === key}
              onClick={() => setActive(key)}
              className="flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 border-b-2 border-transparent py-3 text-sm text-grey transition-colors hover:text-white focus-visible:outline-cyan aria-pressed:border-cyan aria-pressed:text-cyan sm:flex-row sm:gap-2"
            >
              <TabIcon
                aria-hidden
                className="size-5 shrink-0"
                strokeWidth={1.75}
              />
              {t(`${key}.label`)}
            </button>
          );
        })}
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl bg-white text-[#111b21] shadow-2xl shadow-navy/40">
        <div className="flex items-center gap-2.5 border-b border-black/10 px-4 py-3.5 font-semibold sm:px-5">
          <Image
            src="/brand/whatsapp.svg"
            width={30}
            height={30}
            alt=""
            className="size-8 shrink-0"
            unoptimized
          />
          WhatsApp
          <span className="ml-auto text-right text-xs font-normal text-[#54656f]">
            {t("demo")}
          </span>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={active}>
            <div className="relative bg-[#f6f4ef]">
              <ChatWallpaper />
              <ol className="relative flex min-h-72 flex-col justify-center gap-3 px-4 py-7 text-sm leading-snug sm:px-6 sm:text-[0.95rem]">
                {(["question", "reply", "followup"] as const).map((part, i) => (
                  <li
                    key={part}
                    style={{ animationDelay: `${i * 0.18}s` }}
                    className={cn(
                      "relative max-w-[86%] rounded-[9px] px-3 py-2 shadow-[0_1px_2px_#0002] before:absolute before:top-0 before:border-t-[11px] motion-safe:animate-fade-up",
                      i === 1
                        ? "self-start rounded-tl-none bg-white before:-left-2 before:border-l-8 before:border-t-white before:border-l-transparent"
                        : "self-end rounded-tr-none bg-[#d9fdd3] before:-right-2 before:border-r-8 before:border-t-[#d9fdd3] before:border-r-transparent",
                    )}
                  >
                    <span className="sr-only">
                      {t(i === 1 ? "assistant" : "customer")} —{" "}
                    </span>
                    {t(`${active}.${part}`)}
                    <span
                      aria-hidden
                      className="float-right mt-1.5 ml-3 inline-flex items-center gap-1 text-[0.67rem] text-[#54656f]"
                    >
                      {active === "clinic" ? "21:" : "10:"}
                      {i === 2 ? "43" : "42"}
                      {i !== 1 && (
                        <CheckCheck className="size-4 text-[#2797cd]" />
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p
              style={{ animationDelay: ".6s" }}
              className="flex items-center gap-3 border-t border-black/10 px-5 py-4 text-sm font-medium text-[#075e54] motion-safe:animate-fade-up"
            >
              <Icon aria-hidden className="size-5 shrink-0" />
              {t(`${active}.outcome`)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
