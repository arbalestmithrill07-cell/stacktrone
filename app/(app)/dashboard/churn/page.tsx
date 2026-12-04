import Link from "next/link";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KpiCard, Meter, PageHeader } from "@/components/stacktrone/widgets";
import { accounts } from "@/lib/mock/data";
import { fmtMoney } from "@/lib/utils";

export const metadata = { title: "Churn Risk" };

const playbook = (reasons: string[]) => {
  const r = reasons.join(" ").toLowerCase();
  if (r.includes("champion")) return "Exec sponsor outreach + re-onboard new champion";
  if (r.includes("payment")) return "Billing recovery: update card + dunning sequence";
  if (r.includes("ticket") || r.includes("sentiment")) return "Escalate open tickets + CSM check-in call";
  if (r.includes("adopted")) return "Feature adoption workshop + in-app guide";
  return "Usage review call + success plan refresh";
};

export default function ChurnPage() {
  const ranked = [...accounts].filter((a) => a.churnRisk > 35).sort((a, b) => b.churnRisk - a.churnRisk);
  const mrrAtRisk = ranked.filter((a) => a.churnRisk > 60).reduce((s, a) => s + a.mrr, 0);
  return (
    <>
      <PageHeader title="Churn Risk" description="Accounts ranked by AI churn prediction, with reasons and recommended playbooks" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="High-risk accounts" value={String(ranked.filter((a) => a.churnRisk > 60).length)} delta={-8} goodWhenUp={false} sub="vs last month" />
        <KpiCard label="MRR at risk" value={fmtMoney(mrrAtRisk)} delta={-5} goodWhenUp={false} />
        <KpiCard label="Saved this quarter" value="$18.4k" delta={22} sub="MRR retained" />
        <KpiCard label="Model accuracy" value="87%" sub="precision on last 90d" />
      </div>
      <div className="mt-4 space-y-3">
        {ranked.map((a, i) => (
          <Card key={a.id}>
            <CardBody className="grid items-center gap-4 md:grid-cols-12">
              <div className="num text-lg font-bold text-muted md:col-span-1">#{i + 1}</div>
              <div className="md:col-span-3">
                <Link href={`/dashboard/accounts/${a.id}`} className="font-semibold hover:text-primary-text">{a.name}</Link>
                <div className="text-xs text-muted">{a.plan} · <span className="num">{fmtMoney(a.mrr)}</span> MRR · renews {a.renewal}</div>
              </div>
              <div className="md:col-span-2">
                <div className="flex items-center gap-2"><Badge tone={a.churnRisk > 60 ? "danger" : "warning"} className="num">{a.churnRisk}</Badge><Meter value={a.churnRisk} tone={a.churnRisk > 60 ? "danger" : "warning"} /></div>
              </div>
              <div className="flex flex-wrap gap-1.5 md:col-span-3">
                {a.riskReasons.map((r) => <span key={r} className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-muted">{r}</span>)}
              </div>
              <div className="md:col-span-3 md:text-right">
                <div className="text-xs text-muted">Playbook</div>
                <div className="text-sm font-semibold">{playbook(a.riskReasons)}</div>
                <Button size="sm" variant="outline" className="mt-2">Start playbook</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
      <Card className="mt-4"><CardHeader title="How the score works" /><CardBody className="text-sm text-muted">The churn model weighs usage trend (35%), ticket volume & sentiment (25%), billing events (20%), NPS (10%) and seat changes (10%). Scores refresh nightly; playbooks create CSM tasks and AI-drafted emails that require review before sending.</CardBody></Card>
    </>
  );
}
