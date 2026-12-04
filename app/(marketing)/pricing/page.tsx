import type { Metadata } from "next";
import { PricingTable } from "@/components/marketing/pricing-table";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Pricing", description: `StackTrone pricing: Starter, Growth and Scale plans with a ${brand.trialDays}-day free trial.` };

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-center text-4xl font-extrabold sm:text-5xl">Pricing</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">Priced by tracked users. Upgrade, downgrade or cancel anytime.</p>
      <div className="mt-12"><PricingTable /></div>
      <p className="mt-10 text-center text-sm text-muted">Need more than 100k tracked users or a custom contract? <a href="mailto:sales@stacktrone.com" className="text-primary-text underline">Talk to sales</a>.</p>
    </section>
  );
}
