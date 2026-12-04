import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KpiCard, Meter, PageHeader } from "@/components/stacktrone/widgets";
import { UsageSparkChart } from "@/components/stacktrone/charts";
import { accounts, getAccount, healthTone, tickets } from "@/lib/mock/data";
import { fmtMoney } from "@/lib/utils";

export function generateStaticParams() {
  return accounts.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const a = getAccount((await params).id);
  return { title: a?.name ?? "Account" };
}

export default async function AccountPage({ params }: { params: Promise<{ id: string }> }) {
  const a = getAccount((await params).id);
  if (!a) notFound();
  const seed = a.id.charCodeAt(5);
  const usage = Array.from({ length: 30 }, (_, i) => ({
    day: `D${i + 1}`,
    events: Math.max(20, Math.round(400 + (a.usageTrend * i * 4) + Math.sin(i + seed) * 80)),
  }));
  const accTickets = tickets.filter((t) => t.accountId === a.id);
  return (
    <>
      <Link href="/dashboard/accounts" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"><ArrowLeft className="h-4 w-4" />Accounts</Link>
      <PageHeader
        title={a.name}
        description={`${a.domain} · ${a.industry} · Owner ${a.owner} · Renews ${a.renewal}`}
        actions={<><Badge tone="primary">{a.plan}</Badge><Badge tone={healthTone(a.health)}>Health {a.health}</Badge></>}
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="MRR" value={fmtMoney(a.mrr)} sub={`${fmtMoney(a.mrr * 12)} ARR`} />
        <KpiCard label="Usage (30d)" value={`${a.usageTrend >= 0 ? "+" : ""}${a.usageTrend}%`} delta={a.usageTrend} deltaLabel="trend" />
        <KpiCard label="Seats" value={`${a.seats}/${a.seatLimit}`} sub={`${Math.round((a.seats / a.seatLimit) * 100)}% utilised`} />
        <KpiCard label="NPS" value={a.nps === null ? "—" : String(a.nps)} sub={`${a.openTickets} open tickets`} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Product usage" description="Tracked events per day" />
          <CardBody><UsageSparkChart data={usage} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Churn prediction" description="AI score from usage, tickets, billing and sentiment" />
          <CardBody>
            <div className="flex items-end gap-2"><span className="num text-4xl font-bold">{a.churnRisk}</span><span className="pb-1 text-sm text-muted">/ 100 risk</span></div>
            <div className="mt-3"><Meter value={a.churnRisk} tone={a.churnRisk > 60 ? "danger" : a.churnRisk > 35 ? "warning" : "success"} /></div>
            <ul className="mt-4 space-y-2 text-sm">
              {(a.riskReasons.length ? a.riskReasons : ["Healthy engagement across teams", "No unresolved escalations"]).map((r) => (
                <li key={r} className="flex gap-2"><span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${a.riskReasons.length ? "bg-danger" : "bg-success"}`} />{r}</li>
              ))}
            </ul>
            {a.expansion && <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-3 text-xs"><span className="font-semibold text-accent-text">Expansion signal:</span> {a.expansion}</div>}
            <Button size="sm" variant="outline" className="mt-4 w-full"><Sparkles className="h-3.5 w-3.5" />Draft a playbook email (review before send)</Button>
          </CardBody>
        </Card>
      </div>
      <Card className="mt-4">
        <CardHeader title="Recent tickets" />
        <CardBody>
          {accTickets.length === 0 ? <p className="text-sm text-muted">No recent tickets.</p> : (
            <ul className="divide-y divide-border">
              {accTickets.map((t) => (
                <li key={t.id} className="flex items-center justify-between py-2.5 text-sm">
                  <span><span className="num mr-2 text-xs text-muted">{t.id}</span>{t.subject}</span>
                  <Badge tone={t.status === "Solved" ? "success" : t.priority === "Urgent" ? "danger" : "neutral"}>{t.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
    </>
  );
}
