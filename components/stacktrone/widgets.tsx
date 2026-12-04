import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** delta: positive number = up. goodWhenUp decides the color (lime for wins). */
export function KpiCard({ label, value, delta, deltaLabel, goodWhenUp = true, sub }: { label: string; value: string; delta?: number; deltaLabel?: string; goodWhenUp?: boolean; sub?: string }) {
  const up = (delta ?? 0) >= 0;
  const good = up === goodWhenUp;
  return (
    <Card className="p-4">
      <div className="text-xs font-medium text-muted">{label}</div>
      <div className="num mt-2 text-2xl font-bold">{value}</div>
      <div className="mt-1 flex items-center gap-1.5 text-xs">
        {delta !== undefined && (
          <span className={cn("num inline-flex items-center gap-0.5 font-semibold", good ? "text-accent-text" : "text-danger-text")}>
            {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {deltaLabel ?? `${Math.abs(delta)}%`}
          </span>
        )}
        {sub && <span className="text-muted">{sub}</span>}
      </div>
    </Card>
  );
}

export function Meter({ value, tone }: { value: number; tone: "success" | "warning" | "danger" | "primary" }) {
  const color = { success: "bg-success", warning: "bg-warning", danger: "bg-danger", primary: "bg-primary" }[tone];
  return (
    <div className="h-1.5 w-full rounded-full bg-surface-2" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full", color)} style={{ width: `${Math.max(2, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Funnel({ data }: { data: { stage: string; value: number }[] }) {
  const max = data[0]?.value ?? 1;
  return (
    <div className="space-y-3">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100;
        const step = i > 0 ? ((d.value / data[i - 1].value) * 100).toFixed(0) : null;
        return (
          <div key={d.stage}>
            <div className="mb-1 flex justify-between text-xs">
              <span>{d.stage}</span>
              <span className="num text-muted">{d.value.toLocaleString()} {step && <span className="ml-1 text-accent-text">· {step}%</span>}</span>
            </div>
            <div className="h-6 rounded-md bg-surface-2">
              <div className="h-full rounded-md" style={{ width: `${pct}%`, background: i === data.length - 1 ? "var(--brand-accent)" : `color-mix(in srgb, var(--brand-primary) ${100 - i * 15}%, transparent)` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
