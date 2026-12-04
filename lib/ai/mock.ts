import type { AIProvider, AssistantResponse } from "./types";
import { accounts, kpis, feedbackThemes, tickets } from "@/lib/mock/data";
import { fmtMoney } from "@/lib/utils";

const atRisk = [...accounts].sort((a, b) => b.churnRisk - a.churnRisk).slice(0, 3);
const expansion = accounts.filter((a) => a.expansion).slice(0, 3);

function answer(page: string, q: string): Omit<AssistantResponse, "usage"> {
  const t = q.toLowerCase();
  if (/churn|risk|save/.test(t) || (page === "churn" && !t)) {
    return {
      reply: `Your top churn risks right now are ${atRisk.map((a) => `**${a.name}** (risk ${a.churnRisk}, ${fmtMoney(a.mrr)} MRR)`).join(", ")}. The most common drivers are falling usage and unresolved tickets. Logo churn is ${kpis.logoChurn}% this month.`,
      actions: [{ label: "Open Churn Risk", href: "/dashboard/churn" }, { label: `View ${atRisk[0].name}`, href: `/dashboard/accounts/${atRisk[0].id}` }],
    };
  }
  if (/expan|upsell|upgrade|seat/.test(t)) {
    return {
      reply: `${expansion.length} accounts show expansion signals: ${expansion.map((a) => `**${a.name}** — ${a.expansion}`).join("; ")}.`,
      actions: expansion.slice(0, 2).map((a) => ({ label: `Open ${a.name}`, href: `/dashboard/accounts/${a.id}` })),
    };
  }
  if (/ticket|support|reply/.test(t) || page === "support") {
    const urgent = tickets.filter((x) => x.priority === "Urgent" && x.status !== "Solved");
    return {
      reply: `You have ${kpis.openTickets} open tickets, ${urgent.length} marked urgent. Top issue this week: "${urgent[0]?.subject ?? tickets[0].subject}". Each ticket has a suggested reply with knowledge-base citations ready for review.`,
      actions: [{ label: "Open Support Inbox", href: "/dashboard/support" }],
    };
  }
  if (/feedback|feature|roadmap|theme/.test(t) || page === "feedback") {
    return {
      reply: `Top feedback themes: ${feedbackThemes.slice(0, 3).map((f) => `**${f.theme}** (${f.count} requests, ${f.votes} votes)`).join(", ")}. "AI explanations of metrics" is the fastest-growing theme (+31%).`,
      actions: [{ label: "Open Feedback Hub", href: "/dashboard/feedback" }],
    };
  }
  return {
    reply: `MRR is **${fmtMoney(kpis.mrr)}** (+${kpis.mrrDelta}% MoM), ARR ${fmtMoney(kpis.arr, true)}, NRR ${kpis.nrr}%. Logo churn ${kpis.logoChurn}%, NPS ${kpis.nps}. Ask me about churn risks, expansion opportunities, support or feedback.`,
    actions: [{ label: "Show churn risks", href: "/dashboard/churn" }, { label: "Product analytics", href: "/dashboard/analytics" }],
  };
}

export const mockProvider: AIProvider = {
  name: "mock",
  async assistant({ page, messages }) {
    const last = messages.filter((m) => m.role === "user").at(-1)?.content ?? "";
    const a = answer(page, last);
    return { ...a, usage: { inputTokens: Math.ceil(last.length / 4) + 600, outputTokens: Math.ceil(a.reply.length / 4) } };
  },
};
