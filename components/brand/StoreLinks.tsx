import Image from "next/image";
import { getLocale } from "next-intl/server";

export async function StoreLinks({ label }: { label: string }) {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  const linkStyle =
    "flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky";
  return (
    <div className="flex flex-wrap items-center gap-4 text-[40px] sm:text-[50px]">
      <a className={linkStyle} href="https://apps.apple.com/app/id6825734965">
        <Image
          src={`/brand/apple-${locale}.svg`}
          alt={`${label} · App Store (iOS)`}
          width={locale === "fr" ? 127 : 120}
          height={40}
          unoptimized
          className="h-[1em] w-auto"
        />
      </a>
      {/* Google includes transparent margins. Match the visible badge height to Apple's. */}
      <a
        className={linkStyle}
        href="https://play.google.com/store/apps/details?id=org.baralink.app"
      >
        <Image
          src={`/brand/play-${locale}.png`}
          alt={`${label} · Google Play (Android)`}
          width={646}
          height={250}
          unoptimized
          className={
            locale === "fr"
              ? "h-[1.302em] w-auto"
              : "-mx-[0.244em] h-[1.488em] w-auto"
          }
        />
      </a>
    </div>
  );
}
