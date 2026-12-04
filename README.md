# StackTrone — Delight users. Drive growth.
An Evotrone product. Phase 1 UI prototype (Next.js 15, Tailwind v4, mock data, demo login).

## Run locally
```
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm lint && pnpm typecheck && pnpm test
```

## Share a link with a customer (no custom domain needed)
1. Push this repo to GitHub (private is fine).
2. Go to vercel.com → Add New Project → import the repo → Deploy (framework auto-detected).
3. Settings → Environment Variables: set `SESSION_SECRET` (long random string) and optionally `DEMO_ACCESS_CODE`
   (customer must enter it to log in). Redeploy.
4. Share `https://<project>.vercel.app` — the customer clicks "Try the live demo" / Log in.

## Add a custom domain later
Vercel → Project → Settings → Domains → add your domain (e.g. `stacktrone.com`, `app.stacktrone.com` or a client's domain),
add the DNS records Vercel shows, set `NEXT_PUBLIC_SITE_URL=https://yourdomain`, redeploy. No code changes; the
`.vercel.app` link keeps working. See `PLAN.md`.
