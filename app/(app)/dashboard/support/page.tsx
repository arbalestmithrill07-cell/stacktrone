import { SupportInbox } from "@/components/stacktrone/support-inbox";
import { PageHeader } from "@/components/stacktrone/widgets";
import { accounts, tickets } from "@/lib/mock/data";

export const metadata = { title: "Support Inbox" };

export default function SupportPage() {
  const accMap = Object.fromEntries(accounts.map((a) => [a.id, a]));
  return (
    <>
      <PageHeader title="Support Inbox" description="Tickets with account context and AI-suggested replies (always reviewed before sending)" />
      <SupportInbox tickets={tickets} accounts={accMap} />
    </>
  );
}
