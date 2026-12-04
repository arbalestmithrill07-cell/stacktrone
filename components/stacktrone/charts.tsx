"use client";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fmtMoney } from "@/lib/utils";

const axis = { stroke: "var(--muted)", fontSize: 11, tickLine: false, axisLine: false } as const;
const tooltipStyle = {
  contentStyle: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--foreground)" },
  labelStyle: { color: "var(--foreground)", fontWeight: 600 },
  cursor: { fill: "color-mix(in srgb, var(--brand-primary) 8%, transparent)" },
};

export function MrrMovementChart({ data }: { data: { month: string; new: number; expansion: number; contraction: number; churn: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} stackOffset="sign" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => fmtMoney(v, true)} width={56} />
        <Tooltip {...tooltipStyle} formatter={(v) => fmtMoney(Number(v))} />
        <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />
        <ReferenceLine y={0} stroke="var(--border)" />
        <Bar dataKey="new" name="New" stackId="a" fill="var(--chart-1)" radius={[0, 0, 0, 0]} />
        <Bar dataKey="expansion" name="Expansion" stackId="a" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
        <Bar dataKey="contraction" name="Contraction" stackId="a" fill="var(--chart-3)" />
        <Bar dataKey="churn" name="Churn" stackId="a" fill="var(--danger)" radius={[0, 0, 3, 3]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MrrTrendChart({ data, height = 220 }: { data: { month: string; mrr: number }[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => fmtMoney(v, true)} width={56} domain={["dataMin - 20000", "dataMax + 10000"]} />
        <Tooltip {...tooltipStyle} formatter={(v) => fmtMoney(Number(v))} />
        <Area type="monotone" dataKey="mrr" name="MRR" stroke="var(--chart-1)" strokeWidth={2} fill="url(#mrrFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function UsageSparkChart({ data }: { data: { day: string; events: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
        <XAxis dataKey="day" {...axis} interval={4} />
        <YAxis {...axis} width={40} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey="events" name="Events" stroke="var(--chart-2)" strokeWidth={2} fill="color-mix(in srgb, var(--brand-accent) 15%, transparent)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
