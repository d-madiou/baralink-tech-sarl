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

/** Localised OG card drawn on top of public/images/og-default.png (drop in the real one to restyle). */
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{ display: "flex", flexDirection: "column", color: "#FFFFFF" }}
        >
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1 }}>
            BaraLink
          </div>
          <div style={{ fontSize: 18, letterSpacing: 10, color: "#7FD3FF" }}>
            TECHNOLOGIES
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 44,
              color: "#FFFFFF",
              maxWidth: 900,
              lineHeight: 1.15,
            }}
          >
            {t("siteTitle")}
          </div>
          <div style={{ marginTop: 20, fontSize: 24, color: "#A9B6C8" }}>
            {t("ogTagline")}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
