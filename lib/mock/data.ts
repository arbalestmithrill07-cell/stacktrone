/** Deterministic demo data for the Phase 1 prototype. Replaced by Supabase queries in Phase 2. */

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];
const between = (a: number, b: number) => Math.round(a + rand() * (b - a));

export type Plan = "Starter" | "Growth" | "Scale" | "Enterprise";
export type Account = {
  id: string; name: string; domain: string; plan: Plan; mrr: number; seats: number; seatLimit: number;
  health: number; churnRisk: number; usageTrend: number; owner: string; industry: string;
  lastActive: string; openTickets: number; nps: number | null; renewal: string; riskReasons: string[];
  expansion?: string;
};

const prefixes = ["Nimbus", "Quanta", "Brightline", "Halcyon", "Vertex", "Lumen", "Arcadia", "Northwind", "Pixelforge", "Tidal",
  "Orbital", "Ferro", "Kinetic", "Sable", "Juniper", "Cobalt", "Meridian", "Polaris", "Atlas", "Helix", "Ember", "Solstice",
  "Granite", "Wavelength", "Cascade", "Ridge", "Fathom", "Lattice", "Beacon", "Driftwood", "Summit", "Mosaic", "Prism",
  "Keystone", "Aurora", "Parallax", "Sierra", "Velvet", "Cinder", "Harbor", "Zephyr", "Onyx", "Clover", "Basalt", "Tandem",
  "Quill", "Sprocket", "Marigold"];
const suffixes = ["Labs", "Health", "Logistics", "AI", "Studio", "Finance", "Systems", "Commerce", "Robotics", "Media"];
const industries = ["Fintech", "Healthtech", "E-commerce", "Logistics", "Media", "Dev tools", "HR tech", "Edtech"];
export const owners = ["Maya Chen", "Diego Alvarez", "Priya Nair", "Tom Becker", "Amara Okafor"];
const reasonsPool = ["Usage down 38% in 30 days", "Champion left the company", "3 unresolved P1 tickets", "Failed payment last cycle",
  "Detractor NPS score (3)", "Key feature never adopted", "Seat count dropped 25%", "Renewal in < 45 days", "Negative ticket sentiment"];
const planMrr: Record<Plan, [number, number]> = { Starter: [99, 199], Growth: [299, 899], Scale: [799, 2400], Enterprise: [3000, 9000] };

const today = new Date("2026-12-04T12:00:00Z");
const daysAgo = (d: number) => new Date(today.getTime() - d * 86400000);
const iso = (d: Date) => d.toISOString().slice(0, 10);

export const accounts: Account[] = prefixes.map((p, i) => {
  const plan: Plan = pick(["Starter", "Starter", "Growth", "Growth", "Growth", "Scale", "Scale", "Enterprise"] as const);
  const health = between(18, 98);
  const churnRisk = Math.max(2, Math.min(97, 100 - health + between(-10, 10)));
  const seatLimit = plan === "Starter" ? 10 : plan === "Growth" ? 40 : plan === "Scale" ? 120 : 400;
  const seats = between(Math.round(seatLimit * 0.3), seatLimit);
  const name = `${p} ${pick(suffixes)}`;
  const reasons = churnRisk > 55 ? [...reasonsPool].sort(() => rand() - 0.5).slice(0, between(2, 3)) : churnRisk > 35 ? [pick(reasonsPool)] : [];
  const nearLimit = seats / seatLimit > 0.88;
  return {
    id: `acc_${(i + 1).toString().padStart(3, "0")}`,
    name,
    domain: `${p.toLowerCase()}.io`,
    plan,
    mrr: between(...planMrr[plan]),
    seats, seatLimit, health, churnRisk,
    usageTrend: health > 60 ? between(-5, 35) : between(-45, 5),
    owner: pick(owners),
    industry: pick(industries),
    lastActive: iso(daysAgo(health > 50 ? between(0, 3) : between(2, 21))),
    openTickets: health > 70 ? between(0, 2) : between(1, 7),
    nps: rand() > 0.3 ? Math.max(0, Math.min(10, Math.round(health / 10) + between(-2, 1))) : null,
    renewal: iso(new Date(today.getTime() + between(10, 330) * 86400000)),
    riskReasons: reasons,
    expansion: health > 65 && nearLimit ? `At ${Math.round((seats / seatLimit) * 100)}% of seat limit — propose ${plan === "Scale" ? "Enterprise" : "next tier"}` : undefined,
  };
});

export const totalMrr = accounts.reduce((s, a) => s + a.mrr, 0) * 14; // scale demo book to a realistic company size

/** 12 months of MRR movement */
export const mrrMovement = Array.from({ length: 12 }, (_, i) => {
  const m = new Date(Date.UTC(2026, i, 1)).toLocaleString("en-US", { month: "short" });
  const growth = 1 + i * 0.07;
  return {
    month: m,
    new: Math.round(between(9000, 14000) * growth),
    expansion: Math.round(between(4000, 8000) * growth),
    contraction: -Math.round(between(1500, 3500) * growth),
    churn: -Math.round(between(3000, 6500) * (1 + i * 0.02)),
  };
});
let running = totalMrr - mrrMovement.reduce((s, m) => s + m.new + m.expansion + m.contraction + m.churn, 0);
export const mrrSeries = mrrMovement.map((m) => {
  running += m.new + m.expansion + m.contraction + m.churn;
  return { month: m.month, mrr: running };
});

export const kpis = {
  mrr: totalMrr,
  arr: totalMrr * 12,
  mrrDelta: 6.8,
  logoChurn: 1.9,
  revenueChurn: 1.2,
  nrr: 112.4,
  dau: 18420,
  mau: 51200,
  nps: 47,
  npsDelta: 4,
  openTickets: accounts.reduce((s, a) => s + a.openTickets, 0),
  ticketsDelta: -12,
};

export const trialFunnel = [
  { stage: "Trial started", value: 1840 },
  { stage: "Activated", value: 1122 },
  { stage: "Invited team", value: 690 },
  { stage: "Hit paywall", value: 412 },
  { stage: "Converted to paid", value: 297 },
];

export const activationFunnel = [
  { stage: "Signed up", value: 2400 },
  { stage: "Connected data", value: 1680 },
  { stage: "Created first dashboard", value: 1290 },
  { stage: "Invited teammate", value: 820 },
  { stage: "Weekly active (wk 2)", value: 610 },
];

export const features = ["Dashboards", "Reports", "Automations", "AI Assistant", "Integrations", "Exports", "Alerts", "API"];
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const featureHeatmap = features.map((f, fi) =>
  weekdays.map((_, di) => Math.round((di > 4 ? 0.35 : 1) * (100 - fi * 9) * (0.6 + rand() * 0.5))),
);

export const cohorts = Array.from({ length: 8 }, (_, ci) => {
  const month = new Date(Date.UTC(2026, 3 + ci, 1)).toLocaleString("en-US", { month: "short", year: "2-digit" });
  const size = between(180, 320);
  const retention: number[] = [];
  let r = 100;
  for (let w = 0; w < 8 - ci; w++) {
    retention.push(Math.round(r));
    r = r * (w === 0 ? 0.62 + rand() * 0.08 + ci * 0.01 : 0.9 + rand() * 0.06);
  }
  return { month, size, retention };
});

export type Ticket = {
  id: string; subject: string; accountId: string; requester: string; priority: "Low" | "Normal" | "High" | "Urgent";
  status: "Open" | "Pending" | "Solved"; sentiment: "Positive" | "Neutral" | "Negative"; created: string; body: string;
  suggestion: string; citations: string[];
};
const ticketTemplates = [
  { s: "SSO login loop after Okta update", b: "Since this morning our team gets redirected back to the login screen after authenticating with Okta. This is blocking 40 people.", r: "Thanks for flagging this — the loop happens when the Okta app's ACS URL still points to the old callback. Please update it to /auth/sso/callback in your Okta admin, then clear the session. I've also refreshed your SAML metadata on our side.", c: ["KB-112 Configuring Okta SSO", "KB-087 SAML troubleshooting"] },
  { s: "How do I export cohort data to CSV?", b: "We want to share retention cohorts with our board. Is there a way to export?", r: "Yes! Open Product Analytics → Retention cohorts and click Export → CSV in the card menu. Scheduled exports to email or S3 are available on Growth and above.", c: ["KB-045 Exporting reports"] },
  { s: "Billing: charged twice this month", b: "Our card shows two charges of $299 for December. Please refund the duplicate.", r: "I'm sorry about that. I can confirm a duplicate charge occurred during a payment retry. A refund of $299 has been prepared for your approval and should appear in 5–10 business days once issued.", c: ["KB-201 Billing & refunds policy"] },
  { s: "Webhook events arriving late", b: "Our event webhooks are delayed by 10+ minutes since yesterday.", r: "We had elevated queue latency between 14:00–16:30 UTC yesterday, now resolved. Events were delivered in order with no loss. You can replay any window from Settings → Integrations → Webhooks.", c: ["Status incident #4411", "KB-150 Webhook delivery"] },
  { s: "Feature request: Slack digest per team", b: "Would love a weekly Slack digest of KPIs per team channel.", r: "Great idea — this is on our roadmap under 'Team digests' (planned for Q1). I've added your vote and linked this ticket so you'll be notified when it ships.", c: ["Roadmap: Team digests"] },
  { s: "API rate limit 429s on ingest", b: "We're seeing 429 errors on the /v1/track endpoint during peak.", r: "Your workspace is on the Growth plan limit of 500 req/s. Batch events using /v1/batch (up to 500 per call) — that alone should resolve it. If you need more headroom, Scale raises the limit to 2,000 req/s.", c: ["KB-098 Ingest API limits", "KB-099 Batching events"] },
  { s: "Dashboard loading slowly", b: "The accounts dashboard takes 8s to load for our team.", r: "Thanks — large unfiltered account lists can be slow. I've enabled the new paginated view for your workspace; load times should drop below 1s. Let me know if you still see delays.", c: ["KB-130 Performance tips"] },
  { s: "Can't invite new teammate", b: "Invite button is greyed out for our admin.", r: "Your workspace has reached its seat limit (40/40). An admin can free a seat or upgrade in Settings → Billing. I've attached a 7-day courtesy seat so your new teammate can start today.", c: ["KB-021 Managing seats"] },
];
export const tickets: Ticket[] = Array.from({ length: 24 }, (_, i) => {
  const t = ticketTemplates[i % ticketTemplates.length];
  const acc = accounts[(i * 7) % accounts.length];
  return {
    id: `T-${4820 + i}`,
    subject: t.s,
    accountId: acc.id,
    requester: `${pick(["alex", "sam", "jordan", "casey", "riley", "morgan"])}@${acc.domain}`,
    priority: pick(["Low", "Normal", "Normal", "High", "Urgent"] as const),
    status: i < 14 ? "Open" : i < 19 ? "Pending" : "Solved",
    sentiment: pick(["Positive", "Neutral", "Neutral", "Negative"] as const),
    created: daysAgo(between(0, 6)).toISOString(),
    body: t.b,
    suggestion: t.r,
    citations: t.c,
  };
});

export const feedbackThemes = [
  { theme: "Slack & Teams integrations", count: 64, votes: 412, trend: 18, quotes: ["We live in Slack — digests there would be huge.", "Teams support is a blocker for our IT."] },
  { theme: "Custom reports & exports", count: 51, votes: 356, trend: 9, quotes: ["Need to send cohorts to the board as CSV.", "Scheduled PDF reports please!"] },
  { theme: "Granular permissions", count: 38, votes: 241, trend: 22, quotes: ["Support agents shouldn't see billing.", "Need read-only for investors."] },
  { theme: "Mobile app", count: 29, votes: 188, trend: -4, quotes: ["Would love alerts on my phone."] },
  { theme: "Performance on large workspaces", count: 22, votes: 120, trend: -11, quotes: ["Accounts page is slow with 10k rows."] },
  { theme: "AI explanations of metrics", count: 19, votes: 97, trend: 31, quotes: ["Tell me WHY churn went up, not just that it did."] },
];

export const feedbackItems = [
  { id: "F-301", title: "Weekly KPI digest in Slack per channel", theme: "Slack & Teams integrations", votes: 142, status: "Planned", account: "Nimbus Labs" },
  { id: "F-298", title: "Scheduled CSV/PDF exports", theme: "Custom reports & exports", votes: 118, status: "In progress", account: "Quanta Health" },
  { id: "F-294", title: "Role: read-only investor view", theme: "Granular permissions", votes: 96, status: "Under review", account: "Vertex AI" },
  { id: "F-289", title: "Microsoft Teams alerts", theme: "Slack & Teams integrations", votes: 88, status: "Planned", account: "Halcyon Finance" },
  { id: "F-285", title: "Explain metric changes with AI", theme: "AI explanations of metrics", votes: 74, status: "In progress", account: "Lumen Studio" },
  { id: "F-280", title: "iOS app with push alerts", theme: "Mobile app", votes: 63, status: "Under review", account: "Orbital Media" },
  { id: "F-277", title: "Hide billing from support role", theme: "Granular permissions", votes: 58, status: "Shipped", account: "Tidal Commerce" },
  { id: "F-270", title: "Virtualized accounts table", theme: "Performance on large workspaces", votes: 41, status: "Shipped", account: "Ferro Systems" },
];

export const roadmap = {
  "Under review": ["Read-only investor role", "iOS app with push alerts", "Custom health score formulas"],
  Planned: ["Slack digests per channel", "Microsoft Teams alerts", "HubSpot sync"],
  "In progress": ["Scheduled exports", "AI metric explanations"],
  Shipped: ["Billing-hidden support role", "Virtualized accounts table", "Zendesk import"],
} as const;

export const onboardingChecklist = [
  { step: "Install tracking snippet", completion: 92 },
  { step: "Connect Stripe", completion: 78 },
  { step: "Invite teammates", completion: 61 },
  { step: "Create first automation", completion: 44 },
  { step: "Enable Slack alerts", completion: 37 },
];

export const sequences = [
  { name: "Trial welcome — Founder persona", emails: 5, sent: 1840, open: 61.2, click: 18.4, convert: 14.9, status: "Active" },
  { name: "Trial welcome — PM persona", emails: 4, sent: 1210, open: 57.8, click: 16.1, convert: 12.3, status: "Active" },
  { name: "Activation nudge (no data in 3d)", emails: 3, sent: 690, open: 48.5, click: 12.7, convert: 9.8, status: "Active" },
  { name: "Paywall → upgrade", emails: 2, sent: 412, open: 66.9, click: 24.3, convert: 21.6, status: "Active" },
  { name: "Win-back (churned 30d)", emails: 3, sent: 228, open: 34.2, click: 6.1, convert: 3.9, status: "Paused" },
];

export const automations = [
  { id: "au_1", name: "Churn risk → CSM task + Slack", trigger: "Account churn risk rises above 70", conditions: ["Plan is Growth or higher", "MRR ≥ $500"], actions: ["Create task for account owner", "Send Slack alert to #cs-alerts", "Run AI step: draft save-play email"], enabled: true, runs: 128, success: 99.2 },
  { id: "au_2", name: "Seat limit reached → upsell", trigger: "Seat usage reaches 90% of plan", conditions: ["Health score ≥ 65"], actions: ["Update record: tag 'expansion'", "Send email: upgrade offer (needs review)"], enabled: true, runs: 46, success: 100 },
  { id: "au_3", name: "Failed payment dunning", trigger: "Stripe invoice.payment_failed", conditions: [], actions: ["Send email: update card", "Send SMS after 3 days", "Call webhook: billing system"], enabled: true, runs: 74, success: 97.3 },
  { id: "au_4", name: "Detractor NPS follow-up", trigger: "NPS response ≤ 6", conditions: ["Account MRR ≥ $200"], actions: ["Create task for CSM", "Run AI step: summarize account context"], enabled: false, runs: 31, success: 100 },
];

export const automationRuns = Array.from({ length: 10 }, (_, i) => ({
  id: `run_${9120 - i}`,
  automation: automations[i % automations.length].name,
  account: accounts[(i * 5) % accounts.length].name,
  status: i === 3 ? "Failed" : i === 6 ? "Retried" : "Success",
  duration: `${between(1, 9)}.${between(0, 9)}s`,
  at: daysAgo(i * 0.3).toISOString(),
  detail: i === 3 ? "Webhook returned 502 — will retry in 5 min (attempt 1 of 3)" : i === 6 ? "Succeeded on attempt 2" : "All 3 actions completed",
}));

export const team = [
  { name: "Demo User", email: "you@demo.stacktrone", role: "Admin" },
  { name: "Maya Chen", email: "maya@demo.stacktrone", role: "Customer Success" },
  { name: "Diego Alvarez", email: "diego@demo.stacktrone", role: "Product Manager" },
  { name: "Priya Nair", email: "priya@demo.stacktrone", role: "Support Agent" },
  { name: "Tom Becker", email: "tom@demo.stacktrone", role: "Growth" },
  { name: "Amara Okafor", email: "amara@demo.stacktrone", role: "Viewer" },
];

export function getAccount(id: string) {
  return accounts.find((a) => a.id === id);
}
export function healthTone(h: number) {
  return h >= 70 ? "success" : h >= 45 ? "warning" : "danger";
}
