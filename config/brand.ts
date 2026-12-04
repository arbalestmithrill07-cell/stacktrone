export const brand = {
  name: "StackTrone",
  tagline: "Delight users. Drive growth.",
  description:
    "AI automation for SaaS companies: growth analytics, churn prediction, support copilot and feedback intelligence in one workspace.",
  parent: { name: "Evotrone", color: "#76E63A" },
  palette: {
    primary: "#06B6D4",
    secondary: "#0B1324",
    accent: "#A3E635",
    background: "#050A14",
    surface: "#0F1A2E",
    success: "#22C55E",
    danger: "#F43F5E",
  },
  fonts: { heading: "Manrope", ui: "Inter", mono: "JetBrains Mono" },
  pricing: [
    { name: "Starter", price: 99, users: "Up to 5k tracked users", features: ["Growth & account dashboards", "Support inbox", "AI assistant (500 req/mo)", "3 automations"] },
    { name: "Growth", price: 299, users: "Up to 25k tracked users", popular: true, features: ["Everything in Starter", "Churn prediction", "Feedback clustering", "Unlimited automations", "Slack alerts"] },
    { name: "Scale", price: 799, users: "Up to 100k tracked users", features: ["Everything in Growth", "Expansion signals", "SSO & audit logs", "Custom branding", "Priority support"] },
  ],
  trialDays: 14,
} as const;
