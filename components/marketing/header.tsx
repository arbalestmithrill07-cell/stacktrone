import Link from "next/link";
import { Logo } from "@/components/stacktrone/logo";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/stacktrone/theme-toggle";

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="StackTrone home"><Logo /></Link>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          <Link href="/features" className="hover:text-foreground">Features</Link>
          <Link href="/#how" className="hover:text-foreground">How it works</Link>
          <Link href="/#ai" className="hover:text-foreground">AI</Link>
          <Link href="/pricing" className="hover:text-foreground">Pricing</Link>
          <Link href="/#faq" className="hover:text-foreground">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">Log in</ButtonLink>
          <ButtonLink href="/signup" size="sm">Start free trial</ButtonLink>
        </div>
      </div>
    </header>
  );
}
