import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KpiCard, Meter, PageHeader } from "@/components/stacktrone/widgets";
import { onboardingChecklist, sequences } from "@/lib/mock/data";
import { Sparkles } from "lucide-react";

export const metadata = { title: "Onboarding" };

export default function OnboardingPage() {
  return (
    <>
      <PageHeader title="Onboarding" description="In-app checklist completion and lifecycle email performance" actions={<Button size="sm"><Sparkles className="h-3.5 w-3.5" />Generate sequence with AI</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Checklist completion" value="62%" delta={7} deltaLabel="7pt" />
        <KpiCard label="Median time to activate" value="2.3d" delta={-14} goodWhenUp={false} />
        <KpiCard label="Sequence open rate" value="56.4%" delta={3.1} deltaLabel="3.1pt" />
        <KpiCard label="Trial conversion" value="16.1%" delta={1.8} deltaLabel="1.8pt" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-2">
          <CardHeader title="In-app checklist" description="% of new workspaces completing each step" />
          <CardBody className="space-y-4">
            {onboardingChecklist.map((s, i) => (
              <div key={s.step}>
                <div className="mb-1.5 flex justify-between text-sm"><span><span className="num mr-2 text-xs text-muted">{i + 1}</span>{s.step}</span><span className="num text-xs font-semibold">{s.completion}%</span></div>
                <Meter value={s.completion} tone={s.completion > 70 ? "success" : s.completion > 45 ? "primary" : "warning"} />
              </div>
            ))}
          </CardBody>
        </Card>
        <Card className="xl:col-span-3">
          <CardHeader title="Email sequences" description="Per-persona lifecycle sequences" />
          <CardBody className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="text-left text-xs text-muted"><tr className="border-b border-border"><th className="pb-2 font-semibold">Sequence</th><th className="pb-2 text-right font-semibold">Sent</th><th className="pb-2 text-right font-semibold">Open</th><th className="pb-2 text-right font-semibold">Click</th><th className="pb-2 text-right font-semibold">Convert</th><th className="pb-2 pl-3 font-semibold">Status</th></tr></thead>
              <tbody>
                {sequences.map((s) => (
                  <tr key={s.name} className="border-b border-border/60 last:border-0">
                    <td className="py-2.5"><div className="font-semibold">{s.name}</div><div className="text-xs text-muted">{s.emails} emails</div></td>
                    <td className="num py-2.5 text-right">{s.sent.toLocaleString()}</td>
                    <td className="num py-2.5 text-right">{s.open}%</td>
                    <td className="num py-2.5 text-right">{s.click}%</td>
                    <td className="num py-2.5 text-right font-semibold text-accent-text">{s.convert}%</td>
                    <td className="py-2.5 pl-3"><Badge tone={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
