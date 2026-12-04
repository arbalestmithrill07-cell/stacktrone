import { Activity, Bot, HeartPulse, Inbox, LayoutDashboard, MessageSquareQuote, Rocket, Settings, Users, Workflow } from "lucide-react";

export const nav = [
  { href: "/dashboard", label: "Growth Overview", icon: LayoutDashboard, key: "overview" },
  { href: "/dashboard/accounts", label: "Accounts", icon: Users, key: "accounts" },
  { href: "/dashboard/churn", label: "Churn Risk", icon: HeartPulse, key: "churn" },
  { href: "/dashboard/analytics", label: "Product Analytics", icon: Activity, key: "analytics" },
  { href: "/dashboard/support", label: "Support Inbox", icon: Inbox, key: "support" },
  { href: "/dashboard/feedback", label: "Feedback Hub", icon: MessageSquareQuote, key: "feedback" },
  { href: "/dashboard/onboarding", label: "Onboarding", icon: Rocket, key: "onboarding" },
  { href: "/dashboard/automations", label: "Automations", icon: Workflow, key: "automations" },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, key: "settings" },
] as const;

export const AssistantIcon = Bot;

export function pageKey(pathname: string) {
  const seg = pathname.split("/")[2];
  return seg ?? "overview";
}
