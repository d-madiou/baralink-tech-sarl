import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { AppStoreBadge } from "@/components/brand/AppStoreBadge";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function ProductShowcase({
  showLink = true,
}: {
  showLink?: boolean;
}) {
  const t = await getTranslations();
  const points = [1, 2, 3] as const;
  return (
    <section className="section-y">
      <div className="container-site">
        <div className="relative grid items-center gap-12 overflow-hidden rounded-3xl border bg-mist/70 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 eyebrow text-muted-foreground">
              {t("home.product.eyebrow")}
              <span className="rounded-full bg-gold px-2 py-0.5 font-mono text-[0.62rem] tracking-wider text-navy">
                {t("home.product.badgeSoon")}
              </span>
            </p>
            <h2 className="text-3xl leading-[1.1] font-semibold text-navy sm:text-[2.6rem]">
              {t("home.product.title")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("home.product.body")}
            </p>
            <ul className="mt-8 space-y-3.5">
              {points.map((n) => (
                <li key={n} className="flex items-start gap-3 text-foreground">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sky/15 text-sky">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {t(`home.product.point${n}`)}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <AppStoreBadge
                top={t("home.product.badgeTop")}
                store={t("home.product.badgeStore")}
              />
              {showLink && (
                <Link
                  href="/products"
                  className={cn(
                    buttonVariants({ variant: "link" }),
                    "h-12 px-2 font-semibold text-foreground",
                  )}
                >
                  {t("home.product.cta")}{" "}
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              )}
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[10%] rounded-full bg-sky/10 blur-3xl"
            />
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-navy shadow-xl shadow-midnight/10">
              <Image
                src="/images/product-phone.webp"
                alt={t("productsPage.mockupAlt")}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              {/*
              App screen slot, positioned over the phone's blank white display
              (measured on product-phone.webp: x 59.57%, y 7.71%, w 21.61%, h 69.63%).
              TODO(image): replace this placeholder with a real app screenshot
              (<Image fill className="object-cover" /> inside this same box).
            */}
              <div
                aria-hidden="true"
                className="absolute flex flex-col items-center justify-center gap-[6%] overflow-hidden bg-linear-to-b from-midnight to-navy"
                style={{
                  left: "59.57%",
                  top: "7.71%",
                  width: "21.61%",
                  height: "69.63%",
                  borderRadius: "11% / 5%",
                }}
              >
                <Image
                  src="/brand/symbol-white.png"
                  alt=""
                  width={381}
                  height={256}
                  className="w-[46%]"
                />
                <span className="font-heading text-[clamp(0.55rem,1.1vw,0.9rem)] font-bold text-white">
                  BaraLink
                </span>
                <span className="rounded-full bg-gold px-[8%] py-[2%] text-[clamp(0.4rem,0.7vw,0.6rem)] font-semibold tracking-wider text-navy uppercase">
                  {t("home.product.badgeSoon")}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
