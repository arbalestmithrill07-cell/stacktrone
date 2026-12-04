"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bot, ChevronRight, LogOut, Menu, Search, Send, Sparkles, X } from "lucide-react";
import { Logo, PoweredByEvotrone } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { nav, pageKey } from "./nav";
import { accounts } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

type User = { name: string; email: string; company: string };

export function AppShell({ user, children }: { user: User; children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileNav, setMobileNav] = useState(false);
  const [palette, setPalette] = useState(false);
  const [assistant, setAssistant] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((p) => !p); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") { e.preventDefault(); setAssistant((p) => !p); }
      if (e.key === "Escape") { setPalette(false); setMobileNav(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => setMobileNav(false), [pathname]);

  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5"><Link href="/dashboard"><Logo /></Link></div>
      <div className="mx-3 mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2">
        <div className="truncate text-xs font-semibold">{user.company}</div>
        <div className="text-[11px] text-muted">Growth plan · Trial 11 days left</div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label="Main">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={isActive(n.href) ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
              isActive(n.href) ? "bg-primary/12 font-semibold text-primary-text" : "text-muted hover:bg-surface-2 hover:text-foreground",
            )}
          >
            <n.icon className="h-4 w-4" />{n.label}
          </Link>
        ))}
      </nav>
      <div className="p-3"><PoweredByEvotrone /></div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-surface lg:block">{sidebar}</aside>
      {mobileNav && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileNav(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-border bg-surface">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
          <button className="rounded-lg p-2 text-muted hover:bg-surface-2 lg:hidden" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu className="h-5 w-5" /></button>
          <button
            onClick={() => setPalette(true)}
            className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted hover:text-foreground sm:max-w-md"
          >
            <Search className="h-4 w-4" /><span className="truncate">Search accounts, pages, actions…</span>
            <kbd className="num ml-auto hidden rounded border border-border px-1.5 text-[10px] sm:inline">Ctrl K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setAssistant(true)} className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-on-primary hover:brightness-110">
              <Sparkles className="h-4 w-4" /><span className="hidden sm:inline">Ask AI</span>
            </button>
            <ThemeToggle />
            <div className="hidden items-center gap-2 pl-1 md:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-on-primary">{user.name.slice(0, 1).toUpperCase()}</span>
              <div className="leading-tight"><div className="text-xs font-semibold">{user.name}</div><div className="text-[11px] text-muted">Admin</div></div>
            </div>
            <form action="/api/auth/logout" method="post">
              <button className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-foreground" aria-label="Log out" title="Log out"><LogOut className="h-4 w-4" /></button>
            </form>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] p-4 sm:p-6">{children}</main>
      </div>
      {palette && <CommandPalette onClose={() => setPalette(false)} onAssistant={() => { setPalette(false); setAssistant(true); }} />}
      <AssistantPanel open={assistant} onClose={() => setAssistant(false)} page={pageKey(pathname)} />
    </div>
  );
}

function CommandPalette({ onClose, onAssistant }: { onClose: () => void; onAssistant: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const items = useMemo(() => {
    const pages = nav.map((n) => ({ label: n.label, hint: "Page", run: () => router.push(n.href) }));
    const accs = accounts.map((a) => ({ label: a.name, hint: `${a.plan} · Account`, run: () => router.push(`/dashboard/accounts/${a.id}`) }));
    const actions = [{ label: "Ask the AI assistant", hint: "Action", run: onAssistant }];
    const all = [...actions, ...pages, ...accs];
    const s = q.trim().toLowerCase();
    return (s ? all.filter((x) => x.label.toLowerCase().includes(s)) : all).slice(0, 9);
  }, [q, router, onAssistant]);
  useEffect(() => setI(0), [q]);
  const go = (k: number) => { items[k]?.run(); onClose(); };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-[12vh]" onClick={onClose}>
      <div role="dialog" aria-label="Command palette" className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted" />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, items.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
              if (e.key === "Enter") go(i);
            }}
            placeholder="Type a page, account or action…"
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
          {items.map((it, k) => (
            <li key={it.label + k}>
              <button onMouseEnter={() => setI(k)} onClick={() => go(k)} className={cn("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm", k === i && "bg-surface-2")}>
                <span>{it.label}</span><span className="text-xs text-muted">{it.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type Msg = { role: "user" | "assistant"; content: string; actions?: { label: string; href: string }[] };
const suggestions: Record<string, string[]> = {
  overview: ["Summarize this month's growth", "Where is MRR leaking?"],
  churn: ["Which accounts should I save first?", "Why is churn risk rising?"],
  accounts: ["Which accounts can we upsell?", "Show me the riskiest accounts"],
  support: ["What are the urgent tickets?", "Summarize top support issues"],
  feedback: ["What are the top feedback themes?", "What should we build next?"],
};

function AssistantPanel({ open, onClose, page }: { open: boolean; onClose: () => void; page: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: text.trim() }];
    setMsgs(next); setInput(""); setBusy(true);
    try {
      const r = await fetch("/api/ai/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page, messages: next.map(({ role, content }) => ({ role, content })) }) });
      const data = await r.json();
      setMsgs([...next, { role: "assistant", content: data.reply ?? "Sorry, something went wrong.", actions: data.actions }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't reach the assistant. Please try again." }]);
    } finally { setBusy(false); }
  }, [msgs, page, busy]);

  return (
    <div className={cn("fixed inset-0 z-50 transition", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <div className={cn("absolute inset-0 bg-black/50 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={onClose} />
      <aside className={cn("absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "translate-x-full")} role="dialog" aria-label="AI Assistant">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary-text" /><span className="font-bold">StackTrone AI</span><span className="rounded bg-surface-2 px-1.5 text-[10px] text-muted">context: {page}</span></div>
          <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-surface-2" aria-label="Close assistant"><X className="h-4 w-4" /></button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {msgs.length === 0 && (
            <div>
              <p className="text-sm text-muted">I know what&apos;s on this screen and across your workspace. Ask me anything, or try:</p>
              <div className="mt-4 space-y-2">
                {(suggestions[page] ?? suggestions.overview).concat("Which accounts can we upsell?").slice(0, 3).map((s) => (
                  <button key={s} onClick={() => send(s)} className="flex w-full items-center justify-between rounded-lg border border-border bg-surface-2 px-3 py-2 text-left text-sm hover:border-primary/50">
                    {s}<ChevronRight className="h-4 w-4 text-muted" />
                  </button>
                ))}
              </div>
            </div>
          )}
          {msgs.map((m, k) => (
            <div key={k} className={cn("max-w-[90%] rounded-xl px-3.5 py-2.5 text-sm", m.role === "user" ? "ml-auto bg-primary text-on-primary" : "bg-surface-2")}>
              <RichText text={m.content} />
              {m.actions && m.actions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.actions.map((a) => <Link key={a.href} href={a.href} onClick={onClose} className="rounded-md border border-primary/40 px-2 py-1 text-xs font-semibold text-primary-text hover:bg-primary/10">{a.label} →</Link>)}
                </div>
              )}
            </div>
          ))}
          {busy && <div className="w-16 rounded-xl bg-surface-2 px-3 py-2 text-sm text-muted">…</div>}
          <div ref={endRef} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-border p-4">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your workspace…" className="h-10 flex-1 rounded-lg border border-border bg-surface-2 px-3 text-sm outline-none focus:border-primary" aria-label="Message" />
          <button disabled={busy || !input.trim()} className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-on-primary disabled:opacity-50" aria-label="Send"><Send className="h-4 w-4" /></button>
        </form>
        <p className="px-4 pb-3 text-[10px] text-muted">Demo mode: answers use sample data. Nothing is sent externally without your review.</p>
      </aside>
    </div>
  );
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return <p>{parts.map((p, i) => (p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>))}</p>;
}
