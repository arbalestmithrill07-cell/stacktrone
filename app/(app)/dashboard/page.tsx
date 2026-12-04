import Link from "next/link";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Funnel, KpiCard, PageHeader } from "@/components/stacktrone/widgets";
import { MrrMovementChart, MrrTrendChart } from "@/components/stacktrone/charts";
import { accounts, kpis, mrrMovement, mrrSeries, trialFunnel } from "@/lib/mock/data";
import { fmtMoney, fmtNum } from "@/lib/utils";

export const metadata = { title: "Growth Overview" };

export default function OverviewPage() {
  const risks = [...accounts].sort((a, b) => b.churnRisk - a.churnRisk).slice(0, 5);
  const wins = accounts.filter((a) => a.expansion).slice(0, 4);
  return (
    <>
      <PageHeader
        title="Growth Overview"
        description="Revenue, retention and engagement across your customer base · last 30 days"
        actions={<><ButtonLink href="/dashboard/churn" variant="outline" size="sm">View churn risks</ButtonLink><ButtonLink href="/dashboard/accounts" size="sm">All accounts</ButtonLink></>}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="MRR / ARR" value={fmtMoney(kpis.mrr, true)} delta={kpis.mrrDelta} sub={`ARR ${fmtMoney(kpis.arr, true)}`} />
        <KpiCard label="Logo / revenue churn" value={`${kpis.logoChurn}% / ${kpis.revenueChurn}%`} delta={-0.4} deltaLabel="0.4pt" goodWhenUp={false} sub="vs last month" />
        <KpiCard label="Net revenue retention" value={`${kpis.nrr}%`} delta={2.1} deltaLabel="2.1pt" sub="trailing 12m" />
        <KpiCard label="Active users (DAU/MAU)" value={fmtNum(kpis.dau, true)} delta={5.2} sub={`${((kpis.dau / kpis.mau) * 100).toFixed(0)}% stickiness`} />
        <KpiCard label="NPS" value={String(kpis.nps)} delta={kpis.npsDelta} deltaLabel={`+${kpis.npsDelta}`} sub="412 responses" />
        <KpiCard label="Open tickets" value={String(kpis.openTickets)} delta={kpis.ticketsDelta} goodWhenUp={false} sub="vs last week" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="MRR movement" description="New, expansion, contraction and churned MRR by month" />
          <CardBody><MrrMovementChart data={mrrMovement} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Trial → paid funnel" description="Trials started in the last 90 days" action={<Badge tone="accent">16.1% conv.</Badge>} />
          <CardBody><Funnel data={trialFunnel} /></CardBody>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader title="MRR trend" description="Ending MRR per month" />
          <CardBody><MrrTrendChart data={mrrSeries} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Highest churn risk" action={<Link href="/dashboard/churn" className="text-xs font-semibold text-primary-text hover:underline">See all</Link>} />
          <CardBody className="space-y-3">
            {risks.map((a) => (
              <Link key={a.id} href={`/dashboard/accounts/${a.id}`} className="flex items-center justify-between rounded-lg p-1 hover:bg-surface-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{a.name}</div>
                  <div className="truncate text-xs text-muted">{a.riskReasons[0] ?? "Low engagement"}</div>
                </div>
                <div className="text-right">
                  <Badge tone="danger" className="num">{a.churnRisk}</Badge>
                  <div className="num mt-0.5 text-[11px] text-muted">{fmtMoney(a.mrr)}</div>
                </div>
              </Link>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Expansion signals" description="Accounts near plan limits with healthy usage" />
          <CardBody className="space-y-3">
            {wins.length === 0 && <p className="text-sm text-muted">No signals this week.</p>}
            {wins.map((a) => (
              <Link key={a.id} href={`/dashboard/accounts/${a.id}`} className="block rounded-lg border border-accent/30 bg-accent/5 p-3 hover:bg-accent/10">
                <div className="flex justify-between text-sm font-semibold"><span>{a.name}</span><span className="num text-accent-text">{a.seats}/{a.seatLimit} seats</span></div>
                <div className="mt-0.5 text-xs text-muted">{a.expansion}</div>
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>
    </>
  );
}
