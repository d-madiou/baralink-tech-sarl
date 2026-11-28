import Image from "next/image";
import { cn } from "cn";

/**
 * BaraLink Technologies horizontal logo (Concept C), cut from the brand PNGs by
 * scripts/extract-logo.mjs:
 *   public/brand/logo-white.png  – for dark backgrounds
 *   public/brand/logo-colour.png – for light backgrounds
 * TODO(logo): swap for the vector SVG lockup when available (this file only).
 */
export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  /** "light" = white logo for dark backgrounds, "dark" = colour logo for light backgrounds */
  tone?: "light" | "dark";
}) {
  const white = tone === "light";
  return (
    <Image
      src={white ? "/brand/logo-white.png" : "/brand/logo-colour.png"}
      alt="BaraLink Technologies"
      width={white ? 940 : 935}
      height={200}
      priority
      className={cn("h-9 w-auto select-none sm:h-10", className)}
    />
  );
}
