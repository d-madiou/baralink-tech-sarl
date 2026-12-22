"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Bandage,
  Check,
  Cross,
  Droplet,
  Layers,
  PackagePlus,
  ReceiptText,
  RotateCcw,
} from "lucide-react";
import { cn } from "cn";

const products = [
  { name: "bandages", icon: Bandage, price: 15000 },
  { name: "gel", icon: Droplet, price: 25000 },
  { name: "gauze", icon: Layers, price: 10000 },
] as const;
const initial = { stock: [6, 18, 32], sales: 475000 };
const number = new Intl.NumberFormat("fr-FR");

export function InventoryDemo() {
  const t = useTranslations("digitalisation");
  const [selected, setSelected] = useState(0);
  const [ledger, setLedger] = useState(initial);
  const [notice, setNotice] = useState<"sold" | "restocked" | null>(null);
  function record(delta: -1 | 10) {
    if (delta < 0 && ledger.stock[selected] === 0) return;
    setLedger((prev) => ({
      stock: prev.stock.map((count, i) =>
        i === selected ? count + delta : count,
      ),
      sales: prev.sales + (delta < 0 ? products[selected].price : 0),
    }));
    setNotice(delta < 0 ? "sold" : "restocked");
  }
  return (
    <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-xl bg-white text-navy shadow-2xl">
      <div className="flex items-center gap-2 border-b px-4 py-4 sm:px-6">
        <Cross
          aria-hidden
          className="size-5 fill-emerald-600 text-emerald-600"
        />
        <span className="font-semibold">{t("pharmacy")}</span>
        <span className="ml-auto text-right text-xs text-muted-foreground">
          {t("demo")}
        </span>
        <button
          type="button"
          aria-label={t("reset")}
          title={t("reset")}
          onClick={() => {
            setSelected(0);
            setLedger(initial);
            setNotice(null);
          }}
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-mist"
        >
          <RotateCcw aria-hidden className="size-4" />
        </button>
      </div>
      <dl className="grid grid-cols-[1.4fr_1fr] divide-x border-b bg-mist py-5 text-xs text-muted-foreground">
        {(
          [
            ["sales", ledger.sales],
            ["units", ledger.stock.reduce((a, b) => a + b, 0)],
          ] as const
        ).map(([key, value]) => (
          <div key={key} className="px-4 sm:px-6">
            <dt>{t(key)}</dt>
            <dd
              key={value}
              className="mt-1 text-lg font-semibold tracking-tight text-navy tabular-nums motion-safe:animate-fade-up sm:text-2xl"
            >
              {number.format(value)}
              {key === "sales" && (
                <span className="ml-1 text-xs font-medium">GNF</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="p-4 sm:p-6">
        <fieldset>
          <legend className="mb-3 text-sm font-medium">{t("select")}</legend>
          <div className="space-y-2">
            {products.map(({ name, icon: Icon, price }, i) => {
              const count = ledger.stock[i];
              return (
                <label
                  key={name}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-3 transition-colors has-checked:border-sky has-checked:bg-sky/5 has-focus-visible:ring-2 has-focus-visible:ring-sky sm:gap-3"
                >
                  <input
                    type="radio"
                    name="inventory-item"
                    className="sr-only"
                    checked={selected === i}
                    onChange={() => {
                      setSelected(i);
                      setNotice(null);
                    }}
                  />
                  <Icon
                    aria-hidden
                    className="hidden size-5 shrink-0 text-midnight sm:block"
                  />
                  <span className="flex-1 text-sm font-medium">
                    {t(name)}
                    <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                      {number.format(price)} GNF
                    </span>
                  </span>
                  <span className="w-[32%] text-right text-sm font-semibold tabular-nums">
                    {count}
                    <span
                      aria-hidden
                      className="my-1 block h-1 overflow-hidden rounded-full bg-navy/10"
                    >
                      <span
                        className={cn(
                          "block h-full origin-left rounded-full motion-safe:transition-transform motion-safe:duration-500",
                          count <= 5 ? "bg-amber-500" : "bg-emerald-600",
                        )}
                        style={{
                          transform: `scaleX(${Math.min(count / 40, 1)})`,
                        }}
                      />
                    </span>
                    <span
                      className={cn(
                        "block text-[0.7rem] font-medium",
                        count <= 5 ? "text-amber-800" : "text-muted-foreground",
                      )}
                    >
                      {t(count === 0 ? "out" : count <= 5 ? "low" : "stock")}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid size-4 shrink-0 place-items-center rounded-full border sm:ml-2",
                      i === selected
                        ? "border-navy bg-navy text-white"
                        : "border-grey",
                    )}
                  >
                    {i === selected && <Check aria-hidden className="size-3" />}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="mt-5 grid grid-cols-2 gap-2 text-sm font-medium">
          <button
            type="button"
            disabled={!ledger.stock[selected]}
            onClick={() => record(-1)}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-navy px-2 py-2 text-white hover:bg-midnight disabled:cursor-default disabled:opacity-40"
          >
            <ReceiptText aria-hidden className="hidden size-4 sm:block" />
            {t("sell")}
          </button>
          <button
            type="button"
            onClick={() => record(10)}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-navy/20 px-2 py-2 hover:bg-mist"
          >
            <PackagePlus aria-hidden className="hidden size-4 sm:block" />
            {t("add")}
          </button>
        </div>
        <div
          role="status"
          className="mt-3 min-h-5 text-center text-xs leading-5 text-emerald-800"
        >
          {notice && (
            <span
              key={ledger.stock[selected]}
              className="inline-block motion-safe:animate-fade-up"
            >
              {t(notice)} · {t(products[selected].name)} ·{" "}
              {notice === "sold"
                ? `+${number.format(products[selected].price)} GNF`
                : "+10"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
