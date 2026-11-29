import Image from "next/image";
import { cn } from "cn";

/**
 * Single entry point for brand icons.
 * Files live in public/icons/*.png (sky-blue/cyan on transparent), cut from the
 * brand icon sheets by scripts/extract-icons.mjs.
 * 3D icons (batch 06) live in public/icons-3d/*.png and take precedence for the
 * names listed in `icons3d` (services, process steps, values).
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

export const icons3dFiles = [
  "ai-automation",
  "software-development",
  "business-digitalisation",
  "data-bi",
  "hosting-maintenance",
  "step-demo",
  "step-assessment",
  "step-proposal",
  "step-build",
  "step-maintenance",
  "clear-billing",
  "deliver-promise",
  "reachable",
  "ownership",
  "vision",
  "mission",
  "mobile-money",
  "warranty",
] as const;
type Icon3dFile = (typeof icons3dFiles)[number];

/** Names rendered with a 3D icon (public/icons-3d). */
const icons3d = {
  "ai-automation": "ai-automation",
  "software-development": "software-development",
  "business-digitalisation": "business-digitalisation",
  "data-business-intelligence": "data-bi",
  "hosting-maintenance": "hosting-maintenance",
  // "Why BaraLink Tech" values
  clarity: "clear-billing",
  quality: "deliver-promise",
  context: "reachable",
  ownership: "ownership",
  // About pillars
  vision: "vision",
  mission: "mission",
  values: "warranty",
} as const satisfies Record<string, Icon3dFile>;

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

export type ServiceIconName =
  keyof typeof aliases | keyof typeof icons3d | BrandIconFile | Icon3dFile;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const src =
    name in icons3d
      ? `/icons-3d/${icons3d[name as keyof typeof icons3d]}.png`
      : (icons3dFiles as readonly string[]).includes(name)
        ? `/icons-3d/${name}.png`
        : `/icons/${name in aliases ? aliases[name as keyof typeof aliases] : name}.png`;
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      unoptimized
      className={cn("size-6 shrink-0 object-contain", className)}
    />
  );
}
