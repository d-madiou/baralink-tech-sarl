import { Apple } from "lucide-react";

/**
 * TODO(app-store): replace with Apple's official "Download on the App Store"
 * badge and link once the app is live.
 */
export function AppStoreBadge({ top, store }: { top: string; store: string }) {
  return (
    <span
      role="img"
      aria-label={`${top} ${store}`}
      className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-white/20 bg-black px-4 text-white"
    >
      <Apple aria-hidden="true" className="size-6" />
      <span className="flex flex-col leading-tight">
        <span className="text-[0.65rem] text-white/80">{top}</span>
        <span className="font-heading text-base font-semibold">{store}</span>
      </span>
    </span>
  );
}
