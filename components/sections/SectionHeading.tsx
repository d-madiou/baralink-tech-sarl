import { cn } from "cn";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: Tag = "h2",
  compact = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  /** Smaller title and subtitle */
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <p className="mb-4 eyebrow text-highlight">{eyebrow}</p>}
      <Tag
        className={cn(
          "font-semibold text-foreground",
          Tag === "h1"
            ? "text-4xl leading-[1.08] sm:text-5xl lg:text-6xl"
            : compact
              ? "text-2xl leading-tight sm:text-3xl"
              : "text-3xl leading-tight sm:text-4xl",
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            "leading-relaxed text-muted-foreground",
            compact ? "mt-3 text-sm sm:text-base" : "mt-5 text-base sm:text-lg",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
