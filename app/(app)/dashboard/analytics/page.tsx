import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Funnel, KpiCard, PageHeader } from "@/components/stacktrone/widgets";
import { activationFunnel, cohorts, featureHeatmap, features, weekdays } from "@/lib/mock/data";

export const metadata = { title: "Product Analytics" };

export default function AnalyticsPage() {
  const max = Math.max(...featureHeatmap.flat());
  return (
    <>
      <PageHeader title="Product Analytics" description="Feature adoption, retention and activation from your event stream" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Events (30d)" value="48.2M" delta={11} />
        <KpiCard label="Activation rate" value="53.8%" delta={3.4} deltaLabel="3.4pt" />
        <KpiCard label="Week-4 retention" value="41%" delta={2} deltaLabel="2pt" />
        <KpiCard label="Time to value" value="2.3 days" delta={-14} goodWhenUp={false} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader title="Feature usage heatmap" description="Active users per feature by weekday (relative)" />
          <CardBody className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-separate border-spacing-1 text-xs">
              <thead><tr><th />{weekdays.map((d) => <th key={d} className="font-medium text-muted">{d}</th>)}</tr></thead>
              <tbody>
                {features.map((f, fi) => (
                  <tr key={f}>
                    <th className="pr-2 text-left font-medium">{f}</th>
                    {featureHeatmap[fi].map((v, di) => (
                      <td key={di} title={`${f} · ${weekdays[di]}: ${v}`} className="num h-8 rounded text-center text-[10px]"
                        style={{ background: `color-mix(in srgb, var(--brand-primary) ${Math.round((v / max) * 90) + 5}%, var(--surface-2))`, color: v / max > 0.55 ? "var(--on-primary)" : "var(--foreground)" }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Activation funnel" description="New signups, last 90 days" />
          <CardBody><Funnel data={activationFunnel} /></CardBody>
        </Card>
      </div>
      <Card className="mt-4">
        <CardHeader title="Retention cohorts" description="% of signup cohort still active by week" />
        <CardBody className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-1 text-xs">
            <thead><tr><th className="text-left font-medium text-muted">Cohort</th><th className="font-medium text-muted">Users</th>{Array.from({ length: 8 }, (_, w) => <th key={w} className="font-medium text-muted">W{w}</th>)}</tr></thead>
            <tbody>
              {cohorts.map((c) => (
                <tr key={c.month}>
                  <th className="pr-2 text-left font-medium">{c.month}</th>
                  <td className="num text-center text-muted">{c.size}</td>
                  {Array.from({ length: 8 }, (_, w) => {
                    const v = c.retention[w];
                    return v === undefined ? <td key={w} /> : (
                      <td key={w} className="num h-8 rounded text-center"
                        style={{ background: `color-mix(in srgb, var(--brand-accent) ${Math.round(v * 0.85)}%, var(--surface-2))`, color: v > 55 ? "var(--on-primary)" : "var(--foreground)" }}>
                        {v}%
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </>
  );
}
