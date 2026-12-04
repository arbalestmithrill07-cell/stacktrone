"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Meter } from "./widgets";
import { healthTone, type Account } from "@/lib/mock/data";
import { cn, fmtMoney } from "@/lib/utils";

type SortKey = "name" | "mrr" | "health" | "churnRisk" | "usageTrend";

export function AccountsTable({ data }: { data: Account[] }) {
  const [q, setQ] = useState("");
  const [plan, setPlan] = useState("All");
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "mrr", dir: -1 });
  const rows = useMemo(() => {
    const s = q.toLowerCase();
    return data
      .filter((a) => (plan === "All" || a.plan === plan) && (a.name.toLowerCase().includes(s) || a.owner.toLowerCase().includes(s)))
      .sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * sort.dir);
  }, [data, q, plan, sort]);
  const th = (k: SortKey, label: string, cls = "") => (
    <th className={cn("px-4 py-3 font-semibold", cls)}>
      <button onClick={() => setSort((p) => ({ k, dir: p.k === k ? (p.dir === 1 ? -1 : 1) : -1 }))} className="inline-flex items-center gap-1 hover:text-foreground">
        {label}<ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  );
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search accounts or owners" aria-label="Search accounts" className="h-9 w-full rounded-lg border border-border bg-surface-2 pl-9 pr-3 text-sm outline-none focus:border-primary" />
        </div>
        <div className="flex gap-1 rounded-lg border border-border p-1">
          {["All", "Starter", "Growth", "Scale", "Enterprise"].map((p) => (
            <button key={p} onClick={() => setPlan(p)} className={cn("rounded-md px-2.5 py-1 text-xs font-semibold", plan === p ? "bg-primary text-on-primary" : "text-muted hover:text-foreground")}>{p}</button>
          ))}
        </div>
        <span className="ml-auto text-xs text-muted">{rows.length} accounts</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="text-left text-xs text-muted">
            <tr className="border-b border-border">
              {th("name", "Account")}
              <th className="px-4 py-3 font-semibold">Plan</th>
              {th("mrr", "MRR", "text-right")}
              {th("health", "Health")}
              {th("churnRisk", "Churn risk")}
              {th("usageTrend", "Usage 30d")}
              <th className="px-4 py-3 font-semibold">Seats</th>
              <th className="px-4 py-3 font-semibold">Owner</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="border-b border-border/60 last:border-0 hover:bg-surface-2/60">
                <td className="px-4 py-3">
                  <Link href={`/dashboard/accounts/${a.id}`} className="font-semibold hover:text-primary-text">{a.name}</Link>
                  <div className="text-xs text-muted">{a.industry}</div>
                </td>
                <td className="px-4 py-3"><Badge tone={a.plan === "Enterprise" || a.plan === "Scale" ? "primary" : "neutral"}>{a.plan}</Badge></td>
                <td className="num px-4 py-3 text-right">{fmtMoney(a.mrr)}</td>
                <td className="px-4 py-3"><div className="flex w-28 items-center gap-2"><span className="num w-7 text-xs">{a.health}</span><Meter value={a.health} tone={healthTone(a.health)} /></div></td>
                <td className="px-4 py-3"><Badge tone={a.churnRisk > 60 ? "danger" : a.churnRisk > 35 ? "warning" : "success"} className="num">{a.churnRisk}</Badge></td>
                <td className={cn("num px-4 py-3 text-xs font-semibold", a.usageTrend >= 0 ? "text-accent-text" : "text-danger-text")}>{a.usageTrend >= 0 ? "+" : ""}{a.usageTrend}%</td>
                <td className="num px-4 py-3 text-xs">{a.seats}/{a.seatLimit}</td>
                <td className="px-4 py-3 text-xs text-muted">{a.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
