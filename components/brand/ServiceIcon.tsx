import Image from "next/image";
import { cn } from "cn";

/**
 * Single entry point for brand icons.
 * Files live in public/icons/*.png (sky-blue/cyan on transparent), cut from the
 * brand icon sheets by scripts/extract-icons.mjs.
 * TODO(icons): when vector SVGs arrive, swap the <Image> below for them here.
 */
export const brandIconFiles = [
  // services
  "web",
  "mobile",
  "ai",
  "data",
  "cloud",
  "devops",
  "uiux",
  "consulting",
  // technical
  "api",
  "automation",
  "database",
  "security",
  "ecommerce",
  "support-tools",
  "performance",
  "dashboard",
  // audiences
  "enterprise",
  "agency",
  "sme",
  "individual",
  // process
  "discover",
  "design",
  "build",
  "launch",
  "support",
  // values & contact
  "quality",
  "trust",
  "speed",
  "local",
  "global",
  "phone",
  "email",
  "location",
] as const;
export type BrandIconFile = (typeof brandIconFiles)[number];

/** Semantic names used across the site → icon file. */
const aliases = {
  "ai-automation": "ai",
  "software-development": "web",
  "business-digitalisation": "dashboard",
  "data-business-intelligence": "data",
  "hosting-maintenance": "cloud",
  enterprises: "enterprise",
  agencies: "agency",
  smes: "sme",
  individuals: "individual",
  // "Why BaraLink Tech" values
  clarity: "trust",
  context: "local",
  ownership: "security",
} as const satisfies Record<string, BrandIconFile>;

export type ServiceIconName = keyof typeof aliases | BrandIconFile;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const file =
    name in aliases
      ? aliases[name as keyof typeof aliases]
      : (name as BrandIconFile);
  return (
    <Image
      src={`/icons/${file}.png`}
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      unoptimized
      className={cn("size-6 shrink-0 object-contain", className)}
    />
  );
}
