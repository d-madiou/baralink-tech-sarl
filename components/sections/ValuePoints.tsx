import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";

const items = ["clarity", "quality", "context", "ownership"] as const;

function Illustration({ name }: { name: (typeof items)[number] }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 180 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-auto w-32 text-cyan sm:w-40"
    >
      <path
        d="M1 22H178 M1 90H178 M27 4V108 M135 4V108"
        strokeDasharray="2 5"
        strokeWidth="1"
        opacity=".3"
      />
      {name === "clarity" && (
        <>
          <path d="M39 10H101L119 28V101H39Z" fill="var(--brand-midnight)" />
          <path d="M101 10V28H119 M53 32H78 M53 49H103 M53 60H89 M53 80H73" />
          <path d="M105 69V60a11 11 0 0 1 22 0V69" stroke="var(--brand-gold)" />
          <rect
            x="96"
            y="69"
            width="40"
            height="29"
            rx="5"
            fill="var(--brand-navy)"
            stroke="var(--brand-gold)"
          />
          <path d="M116 81V87" strokeWidth="3" stroke="var(--brand-gold)" />
        </>
      )}
      {name === "quality" && (
        <>
          <path d="M27 56H135 M42 56C65 56 52 22 76 22H90C114 22 101 56 124 56 M42 56C65 56 52 90 76 90H90C114 90 101 56 124 56" />
          <circle cx="27" cy="56" r="6" fill="var(--brand-navy)" />
          {[22, 56, 90].map((y) => (
            <g key={y} transform={`translate(82 ${y})`}>
              <circle r="12" fill="var(--brand-midnight)" />
              <path d="M-5 0L-1 4L6 -4" />
            </g>
          ))}
          <circle
            cx="135"
            cy="56"
            r="9"
            fill="var(--brand-navy)"
            stroke="var(--brand-gold)"
          />
          <circle
            cx="135"
            cy="56"
            r="3"
            fill="var(--brand-gold)"
            stroke="none"
          />
        </>
      )}
      {name === "context" && (
        <>
          <circle
            cx="80"
            cy="56"
            r="44"
            strokeDasharray="1 5.91"
            strokeWidth="4"
          />
          <path
            d="M80 12A44 44 0 0 1 124 56"
            stroke="var(--brand-gold)"
            strokeWidth="4"
          />
          <circle cx="80" cy="56" r="34" fill="var(--brand-midnight)" />
          <path d="M80 33V56L96 67" />
          <circle cx="80" cy="56" r="3" fill="var(--brand-cyan)" />
          <path d="M10 49H24 M2 58H24 M15 67H24" />
        </>
      )}
      {name === "ownership" && (
        <>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              transform={`translate(${i * 11} ${i * 9})`}
              d="M23 12H54L63 23H108V79H23Z"
              fill="var(--brand-midnight)"
            />
          ))}
          <path d="M71 58L61 67L71 76 M88 58L98 67L88 76 M83 55L76 79" />
          <g
            stroke="var(--brand-gold)"
            transform="translate(119 81) rotate(-42)"
          >
            <circle r="12" fill="var(--brand-navy)" />
            <path d="M12 0H46V9 M35 0V7" strokeWidth="3" />
          </g>
        </>
      )}
    </svg>
  );
}

export async function ValuePoints() {
  const t = await getTranslations("home.why");
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="scroll-mt-16 bg-navy text-white"
    >
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <p className="mb-4 eyebrow text-cyan">{t("eyebrow")}</p>
        <h2
          id="why-title"
          className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.045em] text-balance"
        >
          {t("title")}
        </h2>
        <ul className="mt-10 grid border-t border-white/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {items.map((key, i) => (
            <li
              key={key}
              className="border-white/15 max-sm:not-last:border-b sm:odd:pr-8 sm:even:border-l sm:even:pl-8 sm:max-lg:nth-[-n+2]:border-b lg:not-first:border-l lg:not-first:pl-6 lg:not-last:pr-6 xl:not-first:pl-8 xl:not-last:pr-8"
            >
              <Reveal delay={i * 0.09} className="py-8 lg:pt-10 lg:pb-2">
                <Illustration name={key} />
                <h3 className="mt-5 text-xl leading-snug font-medium tracking-tight sm:mt-8">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 max-w-md text-[0.96rem] leading-relaxed text-grey">
                  {t(`items.${key}.body`)}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
