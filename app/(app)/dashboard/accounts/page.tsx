import { AccountsTable } from "@/components/stacktrone/accounts-table";
import { PageHeader } from "@/components/stacktrone/widgets";
import { accounts } from "@/lib/mock/data";

export const metadata = { title: "Accounts" };

export default function AccountsPage() {
  return (
    <>
      <PageHeader title="Accounts" description={`${accounts.length} paying accounts · health, plan, MRR and usage`} />
      <AccountsTable data={accounts} />
    </>
  );
}
