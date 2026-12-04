import { Check } from "lucide-react";
import { brand } from "@/config/brand";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingTable() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {brand.pricing.map((p) => {
        const popular = "popular" in p && p.popular;
        return (
          <div key={p.name} className={cn("relative rounded-2xl border bg-surface p-7", popular ? "border-primary shadow-[0_0_40px_-12px_var(--brand-primary)]" : "border-border")}>
            {popular && <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-on-primary">Most popular</span>}
            <h3 className="text-lg font-bold">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.users}</p>
            <p className="mt-5"><span className="num text-4xl font-bold">${p.price}</span><span className="text-sm text-muted">/mo</span></p>
            <ButtonLink href="/signup" variant={popular ? "primary" : "outline"} className="mt-6 w-full">Start {brand.trialDays}-day free trial</ButtonLink>
            <ul className="mt-6 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />{f}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
