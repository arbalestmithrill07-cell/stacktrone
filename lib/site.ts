/**
 * Public base URL of this deployment. Never hard-code a domain elsewhere.
 * Order: NEXT_PUBLIC_SITE_URL (set when you add a custom domain) → Vercel production URL → Vercel deploy URL → localhost.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (prod) return `https://${prod}`;
  const preview = process.env.VERCEL_URL;
  if (preview) return `https://${preview}`;
  return "http://localhost:3000";
}
