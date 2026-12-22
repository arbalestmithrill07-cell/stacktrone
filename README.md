# StackTrone — Delight users. Drive growth.
An Evotrone product. Phase 1 UI prototype (Next.js 15, Tailwind v4, sample data, demo login).

- **Live demo:** https://stacktrone.vercel.app (click "Try the live demo", sign in with any email)
- **Code:** https://github.com/arbalestmithrill07-cell/stacktrone

## How it's hosted
- The code lives here on **GitHub**. The app runs on **Vercel**, which is connected to this repo.
- Every push to `main` redeploys the live site automatically.
- GitHub Pages can't host this app (it needs a server for login and the AI assistant), so the domain is
  connected in Vercel, not in GitHub.

## Add a custom domain later (no code changes)
1. Buy a domain from any registrar (Namecheap, GoDaddy, Cloudflare…).
2. Vercel → project **stacktrone** → Settings → Domains → add it (e.g. `stacktrone.com` and/or `app.stacktrone.com`,
   or a client's own domain).
3. At your registrar, add the DNS records Vercel shows (usually an `A` record and/or a `CNAME`). HTTPS is automatic.
4. Vercel → Settings → Environment Variables → set `NEXT_PUBLIC_SITE_URL=https://yourdomain` → redeploy.

The `stacktrone.vercel.app` link keeps working after that.

## Environment variables
See `.env.example`. On Vercel, `SESSION_SECRET` is set. Optionally set `DEMO_ACCESS_CODE` to require a code at login.

## Run locally
```
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm lint && pnpm typecheck && pnpm test
```

See `PLAN.md` for the architecture and the Phase 2–3 roadmap.
