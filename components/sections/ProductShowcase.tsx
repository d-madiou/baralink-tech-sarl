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
    <section className="dark relative overflow-hidden bg-gradient-to-br from-navy to-midnight section-y">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 eyebrow text-cyan">
            {t("home.product.eyebrow")}
            <span className="rounded-full bg-gold px-2 py-0.5 text-[0.65rem] tracking-wider text-navy">
              {t("home.product.badgeSoon")}
            </span>
          </p>
          <h2 className="text-3xl leading-tight font-semibold text-white sm:text-4xl">
            {t("home.product.title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-grey sm:text-lg">
            {t("home.product.body")}
          </p>
          <ul className="mt-8 space-y-3.5">
            {points.map((n) => (
              <li key={n} className="flex items-start gap-3 text-white/90">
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
                  "h-12 px-2 font-semibold text-cyan",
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
            className="absolute inset-[10%] rounded-full bg-sky/25 blur-3xl"
          />
          {/* Phone mock-up slot. TODO(image): replace product-phone.webp with the real app mock-up (3:2). */}
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl glass">
            <Image
              src="/images/product-phone.webp"
              alt={t("productsPage.mockupAlt")}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
