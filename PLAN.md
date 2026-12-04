# StackTrone — Plan

> "Delight users. Drive growth." · An Evotrone product

## Hosting & domains (no custom domain yet)
- **One Next.js deployment on Vercel** serves the marketing site (`/`) and the app (`/dashboard`).
- Until a domain is bought, the shareable link is the free Vercel URL, e.g. `https://stacktrone.vercel.app`.
- **Nothing hard-codes a domain.** The public URL comes from `NEXT_PUBLIC_SITE_URL`, falling back to Vercel's
  `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` (see `lib/site.ts`). All in-app links are relative.
- Adding a domain later: Vercel → Project → Settings → Domains → add `stacktrone.com` (and `app.stacktrone.com`),
  set the DNS records Vercel shows, set `NEXT_PUBLIC_SITE_URL`, redeploy. The old `*.vercel.app` link keeps working.
- White-label for a client: the same steps with the client's domain; branding upload comes in Settings → Branding.

## Architecture
- Next.js 15 App Router, React 19, TypeScript strict, Tailwind v4 with design tokens in `app/globals.css`.
- `config/brand.ts` — name, tagline, palette, fonts. Components read colors only from CSS tokens.
- `lib/mock/*` — deterministic demo data (Phase 1). Replaced by Supabase queries in Phase 2.
- `lib/ai` — provider interface (`AIProvider`) with a mock provider; Anthropic provider in Phase 3.
- Auth (Phase 1): signed demo-session cookie + `middleware.ts` guarding `/dashboard`. Optional `DEMO_ACCESS_CODE`.
  Phase 2 swaps this for Supabase Auth (email, magic link, Google).

## Route map
| Route | Purpose |
|---|---|
| `/` `/features` `/pricing` | Marketing |
| `/login` `/signup` `/reset` | Auth |
| `/dashboard` | Growth Overview (KPIs, MRR movement, trial→paid funnel) |
| `/dashboard/accounts`, `/dashboard/accounts/[id]` | Accounts list + 360 view |
| `/dashboard/churn` | Churn Risk |
| `/dashboard/analytics` | Product Analytics (heatmap, cohorts, activation) |
| `/dashboard/support` | Support Inbox + AI suggested replies |
| `/dashboard/feedback` | Feedback Hub + themes + roadmap |
| `/dashboard/onboarding` | Checklist + sequence performance |
| `/dashboard/automations` | Automation builder + run history |
| `/dashboard/settings` | Profile, team, billing, integrations, notifications, branding, API keys |
| `/api/auth/demo`, `/api/auth/logout`, `/api/ai/assistant` | Route handlers |

## Schema overview (Phase 2, Supabase)
organizations, users (membership + role), accounts(plan, mrr, health_score, churn_risk), end_users,
subscriptions(status, mrr), subscription_events, events(name, properties jsonb, ts), tickets, kb_articles,
feedback(theme, votes), roadmap_items, sequences, nps_responses, automations, automation_runs, audit_logs.
`organization_id` on every tenant table; RLS: members read their org; writes gated by role.

## Phase checklist
### Phase 1 — UI prototype
- [x] Brand tokens (dark default + light), logo SVG, fonts, Powered by Evotrone badge
- [x] Marketing site: hero + dashboard mockup, features, how it works, AI showcase, pricing, placeholder testimonials, FAQ, CTA, SEO + OG image
- [x] App shell: sidebar, top bar, ⌘K command palette, theme toggle, AI Assistant slide-over
- [x] All dashboards with mock data, responsive
- [x] Demo login so a customer can try it from a link
- [ ] Deploy to Vercel (needs your Vercel login)

### Phase 2 — Working MVP
- [ ] Supabase schema, RLS, migrations, seed (30–90 days)
- [ ] Supabase Auth, orgs, invites, roles, CRUD for core entities
- [ ] AI features in mock mode behind Zod-validated interfaces
- [ ] Onboarding wizard

### Phase 3 — Production-ready
- [ ] Live Claude API, automation engine + jobs, Stripe billing + limits, integration adapters
- [ ] Notifications, audit logs, rate limiting, error monitoring, tests, CI, README deploy guide
