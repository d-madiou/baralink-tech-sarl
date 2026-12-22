"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Check,
  ChefHat,
  ClipboardList,
  Fish,
  GlassWater,
  Minus,
  Plus,
  Soup,
  Utensils,
  Wallet,
} from "lucide-react";
import { cn } from "cn";

const dishes = [
  { key: "fish", price: 65000, icon: Fish },
  { key: "rice", price: 45000, icon: Soup },
  { key: "juice", price: 10000, icon: GlassWater },
] as const;
const methods = ["Orange Money", "MTN MoMo", "LengoPay"] as const;
type Method = (typeof methods)[number];

function Provider({ name }: { name: Method }) {
  if (name === "LengoPay")
    return <span className="font-semibold text-navy">LengoPay</span>;
  const orange = name === "Orange Money";
  return (
    <span
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md",
        orange ? "bg-black px-3" : "bg-[#004f71] px-2",
      )}
    >
      <Image
        alt={name}
        unoptimized
        src={orange ? "/brand/orange-money.svg" : "/brand/momo.svg"}
        width={orange ? 117 : 73}
        height={orange ? 18 : 34}
      />
    </span>
  );
}

function Confirmation() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 48 48"
      className="size-11 shrink-0"
      initial={reduce ? false : { scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 310, damping: 17 }}
    >
      <circle cx="24" cy="24" r="23" fill="currentColor" />
      <motion.path
        d="M13 24L21 32L35 16"
        fill="none"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.22, duration: 0.35 }}
      />
    </motion.svg>
  );
}
const views = { order: Utensils, pay: Wallet, dashboard: ClipboardList };
type View = keyof typeof views;
const money = (amount: number) =>
  new Intl.NumberFormat("fr-FR").format(amount) + " GNF";
const initial = [1, 0, 1];

export function SoftwareDemo() {
  const t = useTranslations("software");
  const [view, setView] = useState<View>("order");
  const [counts, setCounts] = useState(initial);
  const [method, setMethod] = useState<Method>(methods[0]);
  const [paid, setPaid] = useState(false);
  const confirmed = paid && view === "dashboard";
  const total = dishes.reduce((sum, d, i) => sum + counts[i] * d.price, 0);
  function change(index: number, delta: number) {
    setCounts((values) => values.map((n, i) => (i === index ? n + delta : n)));
    setPaid(false);
  }
  function advance() {
    if (view === "order") setView("pay");
    else if (view === "pay") {
      setPaid(true);
      setView("dashboard");
    } else if (paid) {
      setCounts([0, 0, 0]);
      setPaid(false);
      setMethod(methods[0]);
      setView("order");
    } else setView(total ? "pay" : "order");
  }
  return (
    <div className="mx-auto w-full max-w-[510px]">
      <div
        className="flex border-b border-white/20"
        role="group"
        aria-label={t("demo")}
      >
        {(Object.keys(views) as View[]).map((key) => {
          const Icon = views[key];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              disabled={!total && key !== "order"}
              className="flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 border-b-2 border-transparent py-3 text-sm text-grey transition-colors hover:text-white disabled:cursor-default disabled:opacity-50 aria-pressed:border-cyan aria-pressed:text-cyan sm:flex-row"
            >
              <Icon aria-hidden className="size-5" />
              {t(key)}
            </button>
          );
        })}
      </div>
      <div className="mt-5 overflow-hidden rounded-xl bg-white text-navy shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b bg-mist px-4 py-4 sm:px-6">
          <span className="flex items-center gap-2 font-semibold">
            <ChefHat aria-hidden className="size-5" />
            Kipé Café
          </span>
          <span className="text-right text-xs text-muted-foreground">
            {t("demo")}
          </span>
        </div>
        <div
          className={cn(
            "px-4 py-5 motion-safe:transition-colors motion-safe:duration-500 sm:px-6",
            confirmed && "bg-emerald-50 text-emerald-950",
          )}
        >
          <div key={view} className="min-h-60 motion-safe:animate-fade-up">
            <h2
              className={
                confirmed
                  ? "sr-only"
                  : "mb-3 text-lg font-medium tracking-tight"
              }
            >
              {t(
                view === "order"
                  ? "menu"
                  : view === "pay"
                    ? "method"
                    : "orders",
              )}
            </h2>
            {view === "order" ? (
              <ul className="divide-y">
                {dishes.map(({ key, price, icon: Icon }, i) => (
                  <li key={key} className="flex items-center gap-3 py-3">
                    <Icon
                      className="hidden size-6 text-midnight sm:block"
                      aria-hidden
                      strokeWidth={1.5}
                    />
                    <div className="mr-auto">
                      <p className="text-sm font-medium">{t(key)}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {money(price)}
                      </p>
                    </div>
                    {([-1, 1] as const).map((delta) => (
                      <div key={delta} className="contents">
                        {delta === 1 && (
                          <span className="min-w-3 text-center text-sm tabular-nums">
                            {counts[i]}
                          </span>
                        )}
                        <button
                          type="button"
                          disabled={
                            delta < 0 ? counts[i] === 0 : counts[i] >= 99
                          }
                          aria-label={`${t(delta === 1 ? "add" : "remove")} · ${t(key)}`}
                          onClick={() => change(i, delta)}
                          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-navy/20 hover:bg-mist disabled:cursor-default disabled:opacity-30"
                        >
                          {delta === 1 ? (
                            <Plus aria-hidden className="size-4" />
                          ) : (
                            <Minus aria-hidden className="size-4" />
                          )}
                        </button>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            ) : view === "pay" ? (
              <div className="space-y-2">
                {methods.map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={name === method}
                    onClick={() => {
                      setMethod(name);
                      setPaid(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors aria-pressed:border-sky aria-pressed:bg-sky/10"
                  >
                    <Provider name={name} />
                    {name === method && (
                      <Check aria-hidden className="size-4" />
                    )}
                  </button>
                ))}
                <p className="pt-1 text-xs text-muted-foreground">
                  {t("note")}
                </p>
              </div>
            ) : (
              <>
                {confirmed ? (
                  <div className="flex items-center gap-3 border-b border-dashed border-emerald-700/30 pb-4 text-emerald-700">
                    <Confirmation />
                    <div>
                      <p className="text-lg font-semibold">{t("paid")}</p>
                      <p className="text-sm">{t("receipt")}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap justify-between gap-2 border-b pb-3 text-sm">
                    <span>{t("receipt")}</span>
                    <span className="font-medium">{t("pending")}</span>
                  </div>
                )}
                <ul className="space-y-3 py-4 text-sm">
                  {dishes.map(
                    ({ key, price }, i) =>
                      counts[i] > 0 && (
                        <li key={key} className="flex justify-between gap-2">
                          <span>
                            {counts[i]} × {t(key)}
                          </span>
                          {money(counts[i] * price)}
                        </li>
                      ),
                  )}
                </ul>
                {paid && (
                  <div className="flex flex-wrap items-center gap-3 pb-3">
                    <Provider name={method} />
                    <span className="flex-1 text-xs text-emerald-800">
                      {t("note")}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
          <div
            aria-live="polite"
            className={cn(
              "flex flex-wrap items-center justify-between gap-2 border-t py-4 font-medium",
              confirmed &&
                "border-dashed border-emerald-700/30 text-lg text-emerald-800",
            )}
          >
            {t("total")}
            <span className="tabular-nums">{money(total)}</span>
            <span className="sr-only">
              {view === "dashboard" && t(paid ? "paid" : "pending")}
            </span>
          </div>
          <button
            type="button"
            disabled={!total}
            onClick={advance}
            className={cn(
              "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-2 text-sm font-medium",
              confirmed
                ? "bg-emerald-700 text-white hover:bg-emerald-800"
                : total
                  ? "bg-navy text-white hover:bg-midnight"
                  : "cursor-default bg-mist text-muted-foreground",
            )}
          >
            {t(
              !total
                ? "empty"
                : view === "pay"
                  ? "simulate"
                  : view === "dashboard" && paid
                    ? "restart"
                    : "checkout",
            )}
            {total > 0 && <ArrowRight aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
