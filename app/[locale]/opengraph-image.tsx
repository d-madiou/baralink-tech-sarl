import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "BaraLink Technologies SARL";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Social-share card: public/images/og-default.png (centred logo) + localised tagline. */
export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale === "en" ? "en" : "fr";
  const t = await getTranslations({ locale: lang, namespace: "meta" });
  const bg = await readFile(
    join(process.cwd(), "public/images/og-default.png"),
  );
  const src = `data:image/png;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        justifyContent: "center",
        background: "#0A1A2F",
      }}
    >
      <img
        src={src}
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", inset: 0 }}
      />
      {/* og-default.png already carries the centred logo; only the localised tagline is added. */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          fontSize: 26,
          letterSpacing: 1,
          color: "#A9B6C8",
        }}
      >
        {t("ogTagline")}
      </div>
    </div>,
    size,
  );
}
