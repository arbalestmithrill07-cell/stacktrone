import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { AuthError } from "@/components/stacktrone/auth-error";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  const needsCode = Boolean(process.env.DEMO_ACCESS_CODE);
  return (
    <>
      <h1 className="text-2xl font-extrabold">Log in to StackTrone</h1>
      <p className="mt-1 text-sm text-muted">Welcome back. Enter your work email to open your workspace.</p>
      <div className="mt-6 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary-text">
        Demo workspace — sign in with any work email{needsCode ? " and the access code you were given" : ""}.
      </div>
      <form action="/api/auth/demo" method="post" className="mt-6">
        <AuthError code={error} />
        <input type="hidden" name="from" value="login" />
        <input type="hidden" name="next" value={next ?? ""} />
        <Label htmlFor="email">Work email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
        {needsCode && (
          <div className="mt-4">
            <Label htmlFor="code">Access code</Label>
            <Input id="code" name="code" type="text" autoComplete="off" required placeholder="Provided by your StackTrone contact" />
          </div>
        )}
        <Button type="submit" className="mt-6 w-full">Log in</Button>
      </form>
      <div className="mt-6 flex justify-between text-sm text-muted">
        <Link href="/reset" className="hover:text-foreground">Forgot password?</Link>
        <Link href="/signup" className="text-primary-text hover:underline">Create an account</Link>
      </div>
    </>
  );
}
