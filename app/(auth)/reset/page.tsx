import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPage() {
  return (
    <>
      <h1 className="text-2xl font-extrabold">Reset your password</h1>
      <p className="mt-1 text-sm text-muted">We&apos;ll email you a magic link to sign back in.</p>
      <form className="mt-6">
        <Label htmlFor="email">Work email</Label>
        <Input id="email" type="email" required placeholder="you@company.com" />
        <Button type="button" className="mt-6 w-full" disabled title="Email delivery arrives in Phase 2">Send magic link</Button>
        <p className="mt-3 text-xs text-muted">Password reset emails are enabled once Supabase Auth is connected (Phase 2). In the demo, just log in with your email.</p>
      </form>
      <p className="mt-6 text-sm"><Link href="/login" className="text-primary-text hover:underline">Back to log in</Link></p>
    </>
  );
}
