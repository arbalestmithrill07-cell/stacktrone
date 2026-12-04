import Link from "next/link";
import { Logo, PoweredByEvotrone } from "@/components/stacktrone/logo";
import { brand } from "@/config/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" aria-label="StackTrone home"><Logo /></Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">{children}</div>
        <PoweredByEvotrone className="self-start" />
      </div>
      <div className="relative hidden overflow-hidden border-l border-border bg-surface lg:flex lg:flex-col lg:justify-center lg:p-16">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
        <div className="relative">
          <h2 className="text-4xl font-extrabold leading-tight"><span className="text-gradient">{brand.tagline}</span></h2>
          <p className="mt-4 max-w-md text-muted">{brand.description}</p>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[["112%", "NRR"], ["−38%", "Churn"], ["4.2×", "Faster replies"]].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-border bg-surface-2 p-4">
                <div className="num text-xl font-bold text-accent-text">{v}</div>
                <div className="text-xs text-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
