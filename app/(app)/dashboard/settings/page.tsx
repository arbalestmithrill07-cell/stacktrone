import { cookies } from "next/headers";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { PageHeader } from "@/components/stacktrone/widgets";
import { team } from "@/lib/mock/data";
import { SESSION_COOKIE, verifySession } from "@/lib/session";
import { brand } from "@/config/brand";

export const metadata = { title: "Settings" };

const integrations = [
  { name: "Stripe", desc: "Billing import & MRR", status: "Connected" },
  { name: "Event ingest API", desc: "JS snippet + REST", status: "Connected" },
  { name: "Slack", desc: "Alerts & digests", status: "Connected" },
  { name: "Intercom", desc: "Conversation import", status: "Available" },
  { name: "Zendesk", desc: "Ticket import", status: "Available" },
];

export default async function SettingsPage() {
  const s = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return (
    <>
      <PageHeader title="Settings" description="Workspace, team, billing and integrations" />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Profile" />
          <CardBody className="grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="pn">Name</Label><Input id="pn" defaultValue={s?.name} /></div>
            <div><Label htmlFor="pe">Email</Label><Input id="pe" defaultValue={s?.email} readOnly /></div>
            <div><Label htmlFor="pc">Company</Label><Input id="pc" defaultValue={s?.company} /></div>
            <div className="flex items-end"><Button size="sm" variant="outline">Save changes</Button></div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Billing" description="Managed securely in the Stripe customer portal" action={<Badge tone="accent">Trial · 11 days left</Badge>} />
          <CardBody>
            <div className="grid grid-cols-3 gap-3">
              {brand.pricing.map((p) => (
                <div key={p.name} className={`rounded-lg border p-3 ${p.name === "Growth" ? "border-primary" : "border-border"}`}>
                  <div className="text-sm font-bold">{p.name}</div>
                  <div className="num text-lg">${p.price}<span className="text-xs text-muted">/mo</span></div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-sm"><span className="text-muted">Tracked users this month</span><span className="num font-semibold">18,420 / 25,000</span></div>
            <Button size="sm" className="mt-4">Open billing portal</Button>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Team & roles" action={<Button size="sm" variant="outline">Invite member</Button>} />
          <CardBody>
            <ul className="divide-y divide-border">
              {team.map((m, i) => (
                <li key={m.email} className="flex items-center justify-between py-2.5 text-sm">
                  <div><div className="font-semibold">{i === 0 ? s?.name ?? m.name : m.name}</div><div className="text-xs text-muted">{i === 0 ? s?.email : m.email}</div></div>
                  <Badge tone={m.role === "Admin" ? "primary" : "neutral"}>{m.role}</Badge>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Integrations" />
          <CardBody>
            <ul className="divide-y divide-border">
              {integrations.map((x) => (
                <li key={x.name} className="flex items-center justify-between py-2.5 text-sm">
                  <div><div className="font-semibold">{x.name}</div><div className="text-xs text-muted">{x.desc}</div></div>
                  {x.status === "Connected" ? <Badge tone="success">Connected</Badge> : <Button size="sm" variant="outline">Connect</Button>}
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Notifications" />
          <CardBody className="space-y-3 text-sm">
            {["Churn risk above 70 (in-app + email)", "Urgent ticket created (in-app + SMS)", "Weekly growth digest (email)", "Automation failures (in-app + Slack)"].map((n, i) => (
              <label key={n} className="flex items-center justify-between"><span>{n}</span><input type="checkbox" defaultChecked={i !== 2} className="h-4 w-4 accent-[var(--brand-primary)]" /></label>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Branding & API keys" description="Logo for client-facing pages; keys for the ingest API" />
          <CardBody className="space-y-4">
            <div><Label htmlFor="logo">Logo (PNG/SVG)</Label><Input id="logo" type="file" accept="image/png,image/svg+xml" className="pt-2" /></div>
            <div>
              <Label>Publishable ingest key</Label>
              <div className="num flex items-center justify-between rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs"><span>pk_demo_••••••••••••3f9a</span><Button size="sm" variant="ghost">Rotate</Button></div>
            </div>
            <div className="flex gap-2"><Button size="sm" variant="outline">Export data (GDPR)</Button><Button size="sm" variant="ghost" className="text-danger-text">Delete end-user data</Button></div>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
