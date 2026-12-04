import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-primary text-on-primary hover:brightness-110 shadow-[0_0_0_1px_var(--brand-primary),0_8px_24px_-8px_var(--brand-primary)]",
  accent: "bg-accent text-on-primary hover:brightness-105",
  outline: "border border-border bg-transparent text-foreground hover:bg-surface-2",
  ghost: "text-muted hover:bg-surface-2 hover:text-foreground",
  danger: "bg-danger text-white hover:brightness-110",
} as const;
const sizes = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-base" } as const;

type Common = { variant?: keyof typeof variants; size?: keyof typeof sizes };
const base = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

export function Button({ variant = "primary", size = "md", className, ...props }: ComponentProps<"button"> & Common) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ComponentProps<typeof Link> & Common) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}
