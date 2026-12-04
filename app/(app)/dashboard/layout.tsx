import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/stacktrone/app-shell";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const metadata = { robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/login");
  return <AppShell user={{ name: session.name, email: session.email, company: session.company }}>{children}</AppShell>;
}
