"use client";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, Check, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge, type Tone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Account, Ticket } from "@/lib/mock/data";
import { cn, fmtMoney } from "@/lib/utils";

const prio: Record<Ticket["priority"], Tone> = { Urgent: "danger", High: "warning", Normal: "neutral", Low: "neutral" };
const sent: Record<Ticket["sentiment"], Tone> = { Positive: "success", Neutral: "neutral", Negative: "danger" };

export function SupportInbox({ tickets, accounts }: { tickets: Ticket[]; accounts: Record<string, Account> }) {
  const [filter, setFilter] = useState<Ticket["status"] | "All">("Open");
  const list = tickets.filter((t) => filter === "All" || t.status === filter);
  const [sel, setSel] = useState(list[0]?.id);
  const t = tickets.find((x) => x.id === sel) ?? list[0];
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  const acc = t ? accounts[t.accountId] : undefined;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-4">
        <div className="flex gap-1 border-b border-border p-2">
          {(["Open", "Pending", "Solved", "All"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={cn("rounded-md px-2.5 py-1 text-xs font-semibold", filter === f ? "bg-primary text-on-primary" : "text-muted hover:text-foreground")}>
              {f} <span className="num opacity-70">{f === "All" ? tickets.length : tickets.filter((x) => x.status === f).length}</span>
            </button>
          ))}
        </div>
        <ul className="max-h-[70vh] divide-y divide-border overflow-y-auto">
          {list.map((x) => (
            <li key={x.id}>
              <button onClick={() => setSel(x.id)} className={cn("w-full p-3 text-left hover:bg-surface-2", t?.id === x.id && "bg-surface-2")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">{x.subject}</span>
                  <Badge tone={prio[x.priority]}>{x.priority}</Badge>
                </div>
                <div className="mt-1 truncate text-xs text-muted">{accounts[x.accountId]?.name} · {x.requester}</div>
              </button>
            </li>
          ))}
        </ul>
      </Card>
      {t && (
        <Card className="lg:col-span-5">
          <div className="border-b border-border p-5">
            <div className="flex flex-wrap items-center gap-2"><span className="num text-xs text-muted">{t.id}</span><Badge tone={sent[t.sentiment]}>{t.sentiment}</Badge><Badge>{t.status}</Badge></div>
            <h2 className="mt-2 text-lg font-bold">{t.subject}</h2>
            <p className="mt-3 rounded-lg bg-surface-2 p-3 text-sm">{t.body}</p>
            <p className="mt-2 text-xs text-muted">From {t.requester} · {new Date(t.created).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-bold"><Sparkles className="h-4 w-4 text-primary-text" />Support Copilot suggestion</div>
            <textarea
              value={drafts[t.id] ?? t.suggestion}
              onChange={(e) => setDrafts((d) => ({ ...d, [t.id]: e.target.value }))}
              rows={6}
              aria-label="Suggested reply"
              className="mt-3 w-full rounded-lg border border-border bg-surface-2 p-3 text-sm outline-none focus:border-primary"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {t.citations.map((c) => <span key={c} className="inline-flex items-center gap-1 rounded-md border border-primary/30 px-2 py-0.5 text-[11px] text-primary-text"><BookOpen className="h-3 w-3" />{c}</span>)}
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" onClick={() => setApproved((a) => ({ ...a, [t.id]: true }))} disabled={approved[t.id]}>
                {approved[t.id] ? <><Check className="h-3.5 w-3.5" />Approved (demo — not sent)</> : "Approve & send"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => setDrafts((d) => ({ ...d, [t.id]: t.suggestion }))}>Regenerate</Button>
            </div>
          </div>
        </Card>
      )}
      {acc && (
        <Card className="h-fit p-5 lg:col-span-3">
          <div className="text-xs font-semibold text-muted">Account context</div>
          <Link href={`/dashboard/accounts/${acc.id}`} className="mt-1 block text-base font-bold hover:text-primary-text">{acc.name}</Link>
          <dl className="mt-4 space-y-2 text-sm">
            {[["Plan", acc.plan], ["MRR", fmtMoney(acc.mrr)], ["Health", String(acc.health)], ["Churn risk", String(acc.churnRisk)], ["Open tickets", String(acc.openTickets)], ["Owner", acc.owner], ["Renewal", acc.renewal]].map(([k, v]) => (
              <div key={k} className="flex justify-between"><dt className="text-muted">{k}</dt><dd className="num font-semibold">{v}</dd></div>
            ))}
          </dl>
          {acc.churnRisk > 60 && <p className="mt-4 rounded-lg border border-danger/30 bg-danger/10 p-2 text-xs text-danger-text">High churn risk — consider looping in {acc.owner}.</p>}
        </Card>
      )}
    </div>
  );
}
