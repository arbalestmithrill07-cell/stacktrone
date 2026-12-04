import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, type Tone } from "@/components/ui/badge";
import { PageHeader } from "@/components/stacktrone/widgets";
import { feedbackItems, feedbackThemes, roadmap } from "@/lib/mock/data";
import { ChevronUp, Sparkles } from "lucide-react";

export const metadata = { title: "Feedback Hub" };
const statusTone: Record<string, Tone> = { Shipped: "success", "In progress": "primary", Planned: "accent", "Under review": "neutral" };

export default function FeedbackPage() {
  const maxVotes = Math.max(...feedbackThemes.map((t) => t.votes));
  return (
    <>
      <PageHeader title="Feedback Hub" description="Feature requests and votes, clustered into themes by AI and linked to your roadmap" />
      <div className="grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader title="AI themes" description="Clustered from 223 requests and tickets in the last 90 days" action={<Badge tone="primary"><Sparkles className="h-3 w-3" />AI clustered</Badge>} />
          <CardBody className="space-y-4">
            {feedbackThemes.map((t) => (
              <div key={t.theme}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{t.theme}</span>
                  <span className="num text-xs text-muted">{t.count} requests · {t.votes} votes · <span className={t.trend >= 0 ? "text-accent-text" : "text-danger-text"}>{t.trend >= 0 ? "+" : ""}{t.trend}%</span></span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${(t.votes / maxVotes) * 100}%` }} /></div>
                <p className="mt-1.5 text-xs italic text-muted">&ldquo;{t.quotes[0]}&rdquo;</p>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Top requests" />
          <CardBody>
            <ul className="divide-y divide-border">
              {feedbackItems.map((f) => (
                <li key={f.id} className="flex items-center gap-3 py-2.5">
                  <div className="flex w-12 flex-col items-center rounded-lg border border-border py-1"><ChevronUp className="h-3.5 w-3.5 text-primary-text" /><span className="num text-xs font-bold">{f.votes}</span></div>
                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{f.title}</div><div className="truncate text-xs text-muted">{f.theme} · {f.account}</div></div>
                  <Badge tone={statusTone[f.status]}>{f.status}</Badge>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
      <h2 className="mb-3 mt-8 text-lg font-bold">Roadmap</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(roadmap).map(([col, items]) => (
          <Card key={col} className="p-4">
            <div className="flex items-center justify-between"><Badge tone={statusTone[col]}>{col}</Badge><span className="num text-xs text-muted">{items.length}</span></div>
            <ul className="mt-3 space-y-2">
              {items.map((i) => <li key={i} className="rounded-lg border border-border bg-surface-2 p-3 text-sm">{i}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
