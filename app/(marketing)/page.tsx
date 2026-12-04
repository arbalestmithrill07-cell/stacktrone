import { Activity, BellRing, Bot, Brain, HeartPulse, Inbox, LineChart, MessageSquareQuote, Rocket, Sparkles, TrendingUp, Workflow } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { DashboardMockup } from "@/components/marketing/dashboard-mockup";
import { PricingTable } from "@/components/marketing/pricing-table";
import { brand } from "@/config/brand";

const featureList = [
  { icon: LineChart, title: "Growth Overview", text: "MRR, ARR, NRR, churn and trial-to-paid in one live view, with movement broken down by new, expansion, contraction and churn." },
  { icon: HeartPulse, title: "Account 360 & health", text: "Every account with plan, MRR, usage, tickets and NPS rolled into a health score your whole team trusts." },
  { icon: Activity, title: "Product analytics", text: "Feature heatmaps, retention cohorts and activation funnels — fed by a Segment-style event API." },
  { icon: Inbox, title: "Support inbox", text: "Tickets with account context and AI-drafted replies that cite your knowledge base." },
  { icon: MessageSquareQuote, title: "Feedback hub", text: "Requests and votes clustered into themes automatically, linked straight to your roadmap." },
  { icon: Workflow, title: "Automations", text: "Trigger → conditions → actions. Email, SMS, tasks, webhooks and AI steps, with run history and retries." },
];

const aiList = [
  { icon: Bot, title: "Support Copilot", text: "Drafts answers from your docs with citations. Agents review before anything is sent." },
  { icon: Brain, title: "Churn Prediction", text: "Scores accounts from usage, tickets, billing and sentiment — and explains why." },
  { icon: Sparkles, title: "Feedback Clustering", text: "Groups thousands of requests into themes with counts and real quotes." },
  { icon: Rocket, title: "Onboarding Sequences", text: "Generates lifecycle emails per persona, tuned to your activation milestones." },
  { icon: TrendingUp, title: "Expansion Signals", text: "Spots accounts hitting seat or usage limits so growth can act first." },
  { icon: BellRing, title: "Assistant everywhere", text: "Ask questions about any screen in plain English and get suggested next actions." },
];

const faqs = [
  { q: "How long does setup take?", a: "Most teams connect Stripe and drop in the tracking snippet in under 15 minutes. You can also start with sample data and explore right away." },
  { q: "What counts as a tracked user?", a: "An end user of your product that sent at least one event in the billing month. Internal teammates are free." },
  { q: "Does the AI send anything to my customers automatically?", a: "No. Every AI-drafted email, reply or message goes through a human review step before it leaves StackTrone." },
  { q: "Is my data secure?", a: "Data is isolated per organization with row-level security, all actions are audit-logged, and we provide GDPR export and delete endpoints." },
  { q: "Can I cancel anytime?", a: `Yes. Plans are monthly, there's a ${brand.trialDays}-day free trial, and you can manage or cancel your subscription from the billing portal.` },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 text-center md:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> AI automation for SaaS teams
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            <span className="text-gradient">Delight users.</span> Drive growth.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            StackTrone unifies revenue, product usage, support and feedback — then uses AI to predict churn, draft replies and surface expansion before your competitors do.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/signup" size="lg">Start {brand.trialDays}-day free trial</ButtonLink>
            <ButtonLink href="/login" size="lg" variant="outline">Try the live demo</ButtonLink>
          </div>
          <p className="mt-4 text-xs text-muted">No credit card required</p>
          <div className="mt-16"><DashboardMockup /></div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Everything your growth stack needs</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">One workspace for product, success, support and growth.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureList.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-surface p-6">
              <f.icon className="h-6 w-6 text-primary-text" />
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">How it works</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Connect", "Import Stripe billing, drop in the JS snippet or call the REST API, and pull history from Intercom or Zendesk."],
              ["02", "Understand", "StackTrone builds health scores, cohorts and funnels automatically, and the AI explains what changed."],
              ["03", "Act", "Automations and AI playbooks route risks to CSMs, nudge trials and flag upsells — with humans in the loop."],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-border bg-surface p-6">
                <span className="num text-sm font-bold text-accent-text">{n}</span>
                <h3 className="mt-2 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-text">AI features</span>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">An AI teammate for every growth motion</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiList.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/60">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10"><f.icon className="h-5 w-5 text-primary-text" /></div>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Simple pricing that scales with you</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">Priced by tracked users. Every plan starts with a {brand.trialDays}-day free trial.</p>
          <div className="mt-12"><PricingTable /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">What teams say</h2>
        <p className="mt-2 text-center text-xs font-semibold uppercase tracking-widest text-muted">Placeholder testimonials — to be replaced with real customer quotes</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <figure key={i} className="rounded-2xl border border-dashed border-border bg-surface p-6">
              <blockquote className="text-sm text-muted">&ldquo;Placeholder: a short quote from a customer about the result they got with StackTrone.&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs font-semibold">Customer name · Role, Company <span className="text-muted">(placeholder)</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}<span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-10 text-center md:p-16">
          <div className="absolute inset-0 -z-0 bg-gradient-brand opacity-10" />
          <h2 className="relative text-3xl font-extrabold sm:text-4xl">Ready to grow faster with less churn?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-muted">Explore the live demo workspace or start your free trial today.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/signup" size="lg">Start free trial</ButtonLink>
            <ButtonLink href="/login" size="lg" variant="outline">Open live demo</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
