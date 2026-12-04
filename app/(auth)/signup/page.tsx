import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { AuthError } from "@/components/stacktrone/auth-error";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Start free trial" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const needsCode = Boolean(process.env.DEMO_ACCESS_CODE);
  return (
    <>
      <h1 className="text-2xl font-extrabold">Start your {brand.trialDays}-day free trial</h1>
      <p className="mt-1 text-sm text-muted">No credit card required. You&apos;ll start with a sample workspace.</p>
      <form action="/api/auth/demo" method="post" className="mt-6 space-y-4">
        <AuthError code={error} />
        <input type="hidden" name="from" value="signup" />
        <div><Label htmlFor="name">Full name</Label><Input id="name" name="name" autoComplete="name" required placeholder="Jane Doe" /></div>
        <div><Label htmlFor="company">Company</Label><Input id="company" name="company" autoComplete="organization" required placeholder="Acme Cloud" /></div>
        <div><Label htmlFor="email">Work email</Label><Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></div>
        {needsCode && <div><Label htmlFor="code">Access code</Label><Input id="code" name="code" autoComplete="off" required /></div>}
        <Button type="submit" className="w-full">Create workspace</Button>
      </form>
      <p className="mt-6 text-sm text-muted">Already have an account? <Link href="/login" className="text-primary-text hover:underline">Log in</Link></p>
    </>
  );
}
