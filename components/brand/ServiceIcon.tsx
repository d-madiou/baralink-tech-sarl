import {
  BarChart3,
  Briefcase,
  Building2,
  Cloud,
  Code2,
  Compass,
  Eye,
  Layers,
  type LucideIcon,
  MapPin,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  User,
  Wrench,
  Hammer,
  KeyRound,
} from "lucide-react";
import { cn } from "cn";

/**
 * Single entry point for brand icons.
 * TODO(icons): swap the lucide icons for the custom SVG icons here, in one place.
 */
const icons = {
  "web-development": Code2,
  "mobile-apps": Smartphone,
  "ai-integration": Sparkles,
  "data-analytics": BarChart3,
  "cloud-devops": Cloud,
  "design-consulting": Palette,
  enterprises: Building2,
  agencies: Layers,
  smes: Store,
  individuals: User,
  discover: Search,
  design: Compass,
  build: Hammer,
  launch: Rocket,
  support: Wrench,
  clarity: Eye,
  quality: ShieldCheck,
  context: MapPin,
  ownership: KeyRound,
  briefcase: Briefcase,
} satisfies Record<string, LucideIcon>;

export type ServiceIconName = keyof typeof icons;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return (
    <Icon
      aria-hidden="true"
      strokeWidth={1.6}
      className={cn("size-5", className)}
    />
  );
}
