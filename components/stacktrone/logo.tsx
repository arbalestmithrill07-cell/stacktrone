import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8 shrink-0", className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
      <path
        d="M10.5 22h11a4.5 4.5 0 0 0 .6-8.96A6 6 0 0 0 10.6 14.6 3.75 3.75 0 0 0 10.5 22Z"
        fill="none"
        stroke="var(--brand-primary)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="9.5" r="2" fill="var(--brand-accent)" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)} aria-label="StackTrone">
      <LogoMark />
      {!compact && (
        <span className="font-heading text-lg font-extrabold tracking-tight">
          Stack<span className="text-primary-text">Trone</span>
        </span>
      )}
    </span>
  );
}

export function PoweredByEvotrone({ className }: { className?: string }) {
  return (
    <a
      href="#"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted hover:text-foreground",
        className,
      )}
    >
      <span className="h-2 w-2 rounded-full bg-evotrone" aria-hidden="true" />
      Powered by <span className="font-semibold text-foreground">Evotrone</span>
    </a>
  );
}
