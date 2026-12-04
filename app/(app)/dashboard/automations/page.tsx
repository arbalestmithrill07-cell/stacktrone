import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/stacktrone/widgets";
import { automationRuns, automations } from "@/lib/mock/data";
import { Filter, Plus, Zap, Play } from "lucide-react";

export const metadata = { title: "Automations" };

const templates = ["Trial day-3 activation nudge", "NPS detractor → CSM task", "Usage drop alert to Slack", "Renewal in 60 days → QBR task", "New feature request → tag theme"];

export default function AutomationsPage() {
  return (
    <>
      <PageHeader title="Automations" description="Trigger → conditions → actions, with run history and automatic retries" actions={<Button size="sm"><Plus className="h-3.5 w-3.5" />New automation</Button>} />
      <div className="grid gap-4 xl:grid-cols-2">
        {automations.map((a) => (
          <Card key={a.id}>
            <CardHeader title={a.name} description={`${a.runs} runs · ${a.success}% success`} action={<Badge tone={a.enabled ? "success" : "neutral"}>{a.enabled ? "Enabled" : "Paused"}</Badge>} />
            <CardBody>
              <div className="flex flex-col gap-2">
                <Step icon={<Zap className="h-3.5 w-3.5" />} tone="primary" label="Trigger" items={[a.trigger]} />
                {a.conditions.length > 0 && <Step icon={<Filter className="h-3.5 w-3.5" />} tone="neutral" label="Conditions" items={a.conditions} />}
                <Step icon={<Play className="h-3.5 w-3.5" />} tone="accent" label="Actions" items={a.actions} />
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Run history" />
          <CardBody className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead className="text-left text-xs text-muted"><tr className="border-b border-border"><th className="pb-2 font-semibold">Run</th><th className="pb-2 font-semibold">Automation</th><th className="pb-2 font-semibold">Account</th><th className="pb-2 font-semibold">Status</th><th className="pb-2 font-semibold">Detail</th></tr></thead>
              <tbody>
                {automationRuns.map((r) => (
                  <tr key={r.id} className="border-b border-border/60 last:border-0">
                    <td className="num py-2.5 text-xs text-muted">{r.id}<div>{r.duration}</div></td>
                    <td className="py-2.5 text-xs">{r.automation}</td>
                    <td className="py-2.5 text-xs">{r.account}</td>
                    <td className="py-2.5"><Badge tone={r.status === "Success" ? "success" : r.status === "Failed" ? "danger" : "warning"}>{r.status}</Badge></td>
                    <td className="py-2.5 text-xs text-muted">{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="SaaS templates" description="Pre-installed, ready to enable" />
          <CardBody className="space-y-2">
            {templates.map((t) => (
              <div key={t} className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">{t}<Button size="sm" variant="ghost">Use</Button></div>
            ))}
          </CardBody>
        </Card>
      </div>
    </>
  );
}

function Step({ icon, label, items, tone }: { icon: React.ReactNode; label: string; items: string[]; tone: "primary" | "accent" | "neutral" }) {
  const color = { primary: "border-primary/40 text-primary-text", accent: "border-accent/40 text-accent-text", neutral: "border-border text-muted" }[tone];
  return (
    <div className={`rounded-lg border bg-surface-2 p-3 ${color}`}>
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">{icon}{label}</div>
      <ul className="mt-1.5 space-y-1 text-sm text-foreground">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}
