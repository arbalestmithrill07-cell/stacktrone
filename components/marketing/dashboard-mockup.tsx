/** Static, server-rendered product screenshot mockup (no JS) for the hero. */
export function DashboardMockup() {
  const bars = [38, 44, 41, 52, 49, 58, 63, 61, 70, 74, 80, 88];
  const kpis = [
    { l: "MRR", v: "$412.8k", d: "+6.8%" },
    { l: "NRR", v: "112.4%", d: "+2.1%" },
    { l: "Logo churn", v: "1.9%", d: "−0.4%" },
    { l: "NPS", v: "47", d: "+4" },
  ];
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[40px] bg-gradient-brand opacity-20 blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
          <span className="ml-3 text-xs text-muted">StackTrone · Growth Overview</span>
        </div>
        <div className="grid grid-cols-12 gap-0">
          <aside className="col-span-2 hidden border-r border-border p-3 sm:block">
            {["Overview", "Accounts", "Churn", "Analytics", "Support", "Feedback"].map((x, i) => (
              <div key={x} className={`mb-1 rounded-md px-2 py-1.5 text-[11px] ${i === 0 ? "bg-primary/15 text-primary-text" : "text-muted"}`}>{x}</div>
            ))}
          </aside>
          <div className="col-span-12 p-4 sm:col-span-10">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.l} className="rounded-lg border border-border bg-surface-2 p-3">
                  <div className="text-[10px] text-muted">{k.l}</div>
                  <div className="num mt-1 text-lg font-bold">{k.v}</div>
                  <div className="num text-[10px] text-accent-text">{k.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-border bg-surface-2 p-3 md:col-span-2">
                <div className="text-[10px] text-muted">MRR movement</div>
                <div className="mt-3 flex h-28 items-end gap-1.5">
                  {bars.map((b, i) => (
                    <div key={i} className="flex flex-1 flex-col justify-end gap-0.5">
                      <div className="rounded-sm bg-accent/80" style={{ height: `${b * 0.35}%` }} />
                      <div className="rounded-sm bg-primary" style={{ height: `${b * 0.65}%` }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-border bg-surface-2 p-3">
                <div className="text-[10px] text-muted">At-risk accounts</div>
                {[["Sable Media", 82], ["Ember AI", 74], ["Ridge Labs", 66], ["Onyx Health", 58]].map(([n, r]) => (
                  <div key={n as string} className="mt-2.5 flex items-center justify-between text-[11px]">
                    <span>{n}</span>
                    <span className="num rounded bg-danger/15 px-1.5 text-danger-text">{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
