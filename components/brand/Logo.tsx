import Image from "next/image";
import { cn } from "cn";

/**
 * BaraLink Technologies logo: Concept C symbol + text wordmark.
 * Symbol files: public/brand/symbol-white.png (dark backgrounds) and
 * public/brand/symbol-colour.png (light backgrounds), derived from
 * brand-assets/BaraLink-Tech-Concept-C-Batch-1.
 * TODO(logo): swap the PNG symbol (and text wordmark) for the final vector SVG here.
 */
export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  /** "light" = for dark backgrounds, "dark" = for light backgrounds */
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        tone === "light" ? "text-white" : "text-navy",
        className,
      )}
    >
      <Image
        src={
          tone === "light"
            ? "/brand/symbol-white.png"
            : "/brand/symbol-colour.png"
        }
        alt=""
        width={tone === "light" ? 381 : 376}
        height={256}
        priority
        className="h-7 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.15rem] font-bold tracking-tight">
          BaraLink
        </span>
        <span
          className={cn(
            "mt-0.5 font-heading text-[0.56rem] font-medium tracking-[0.34em]",
            tone === "light" ? "text-grey" : "text-midnight/70",
          )}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
