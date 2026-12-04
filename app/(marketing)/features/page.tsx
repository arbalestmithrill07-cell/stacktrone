import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Features", description: "Growth analytics, account health, churn prediction, support copilot, feedback clustering and automations." };

const groups = [
  { h: "Revenue & growth", items: ["MRR / ARR with movement breakdown", "Logo & revenue churn, NRR", "Trial → paid funnel", "Stripe billing import"] },
  { h: "Accounts & success", items: ["Health score per account", "Account 360 view", "Ranked churn risk with reasons", "Playbooks and CSM tasks"] },
  { h: "Product analytics", items: ["Feature usage heatmap", "Retention cohorts", "Activation funnel", "JS snippet + REST ingest API"] },
  { h: "Support & feedback", items: ["Support inbox with AI replies", "Knowledge-base citations", "Feedback themes & votes", "Public roadmap"] },
  { h: "Automation", items: ["Visual trigger → conditions → actions", "Email, SMS, tasks, webhooks, AI steps", "Run history with retries", "Pre-built SaaS templates"] },
  { h: "Security", items: ["Org isolation with row-level security", "Role-based permissions", "Audit logs", "GDPR export & delete"] },
];

export default function FeaturesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-center text-4xl font-extrabold sm:text-5xl">Features</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">Built for founders, product, customer success, support and growth teams.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.h} className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold">{g.h}</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {g.items.map((i) => <li key={i} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center"><ButtonLink href="/login" size="lg">Explore the live demo</ButtonLink></div>
    </section>
  );
}
