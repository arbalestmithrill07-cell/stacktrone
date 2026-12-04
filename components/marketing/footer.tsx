import Link from "next/link";
import { Logo, PoweredByEvotrone } from "@/components/stacktrone/logo";
import { brand } from "@/config/brand";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{brand.description}</p>
          <PoweredByEvotrone className="mt-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
            <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
            <li><Link href="/login" className="hover:text-foreground">Live demo</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/#faq" className="hover:text-foreground">FAQ</Link></li>
            <li><a href="mailto:hello@stacktrone.com" className="hover:text-foreground">Contact</a></li>
            <li><span>Security & GDPR</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
