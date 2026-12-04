import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, signSession } from "@/lib/session";

const clean = (v: FormDataEntryValue | null, max = 120) => String(v ?? "").replace(/[<>"'`]/g, "").trim().slice(0, max);

// Simple in-memory rate limit per IP (best effort on serverless; real limiter in Phase 3).
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n++;
  return h.n > 10;
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const from = clean(form.get("from"), 10) === "signup" ? "/signup" : "/login";
  const back = (error: string) => NextResponse.redirect(new URL(`${from}?error=${error}`, req.url), 303);

  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return back("rate");

  const email = clean(form.get("email"));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return back("email");

  const required = process.env.DEMO_ACCESS_CODE;
  if (required && clean(form.get("code")) !== required) return back("code");

  const name = clean(form.get("name")) || email.split("@")[0];
  const company = clean(form.get("company")) || "Acme Cloud (demo)";
  const nextPath = clean(form.get("next"), 200);
  const dest = nextPath.startsWith("/dashboard") ? nextPath : "/dashboard";

  const res = NextResponse.redirect(new URL(dest, req.url), 303);
  res.cookies.set(SESSION_COOKIE, await signSession({ email, name, company }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 86400,
  });
  return res;
}
