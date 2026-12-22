import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { StoreLinks } from "@/components/brand/StoreLinks";
import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";

function AppPreview({ alt }: { alt: string }) {
  return (
    <div className="relative isolate grid min-h-[420px] place-items-center overflow-hidden bg-mist py-9 sm:min-h-[560px] lg:order-first lg:min-h-[610px]">
      <svg
        aria-hidden
        viewBox="0 0 600 620"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 size-full text-midnight"
        fill="none"
      >
        <defs>
          <pattern
            id="streets"
            width="152"
            height="112"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-24)"
          >
            <path
              d="M0 0H152V112H0Z M57 0V112 M57 46H152 M106 46V112"
              stroke="currentColor"
              opacity=".09"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="600" height="620" fill="url(#streets)" />
        <path
          d="M-20 520 Q110 421 72 290 T180 -20 M-20 25 L615 472 M322 640 L445 306 L625 222"
          stroke="white"
          strokeWidth="14"
        />
        <path
          d="M98 198 163 169 224 306 398 306 459 442 505 421"
          stroke="var(--brand-sky)"
          strokeWidth="3"
          strokeDasharray="7 6"
          strokeLinecap="round"
        />
        {[
          [98, 198],
          [505, 421],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle
              r="24"
              fill="var(--brand-sky)"
              opacity=".18"
              className="motion-safe:animate-pulse"
            />
            <circle r="6" fill="var(--brand-sky)" />
            <MapPin
              x="-21"
              y="-40"
              width="42"
              height="42"
              strokeWidth="1.5"
              fill="var(--brand-navy)"
              color="var(--brand-cyan)"
            />
          </g>
        ))}
      </svg>
      <div className="w-[46%] max-w-[232px] -rotate-6 rounded-[16%/7.5%] bg-navy p-[6px] shadow-[0_24px_38px_-12px_var(--brand-midnight)] ring-2 ring-grey">
        <Image
          src="/images/baralink-home.png"
          width={1320}
          height={2868}
          sizes="(min-width: 540px) 220px, 46vw"
          alt={alt}
          className="h-auto w-full rounded-[14%/6.5%]"
        />
      </div>
    </div>
  );
}

export async function ProductShowcase({
  showLink = true,
}: {
  showLink?: boolean;
}) {
  const t = await getTranslations();
  return (
    <section
      id="baralink"
      aria-labelledby="app-title"
      className="scroll-mt-16 bg-white section-y text-navy"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        <Reveal>
          <p className="mb-5 eyebrow text-muted-foreground">
            {t("home.product.eyebrow")}
          </p>
          <h2
            id="app-title"
            className="max-w-[19ch] text-[clamp(2.25rem,3.75vw,3.3rem)] leading-[1.07] font-medium tracking-[-0.045em] text-balance"
          >
            {t("home.product.title")}
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground sm:text-lg">
            {t("home.product.body")}
          </p>
          <p className="mt-9 mb-4 font-medium">{t("home.product.download")}</p>
          <StoreLinks label={t("home.product.download")} />
          {showLink && (
            <Link
              href="/products"
              className="group mt-7 inline-flex items-center gap-2 font-medium hover:underline"
            >
              {t("home.product.cta")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          )}
        </Reveal>
        <AppPreview alt={t("productsPage.screenAlt")} />
      </div>
    </section>
  );
}
