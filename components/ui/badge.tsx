import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const tones = {
  neutral: "bg-surface-2 text-muted border-border",
  primary: "bg-primary/10 text-primary-text border-primary/30",
  accent: "bg-accent/10 text-accent-text border-accent/30",
  success: "bg-success/10 text-success-text border-success/30",
  danger: "bg-danger/10 text-danger-text border-danger/30",
  warning: "bg-warning/10 text-warning border-warning/30",
} as const;

export type Tone = keyof typeof tones;

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-semibold", tones[tone], className)}
      {...props}
    />
  );
}
