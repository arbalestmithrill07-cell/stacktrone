/** Phase 1 demo session: HMAC-signed cookie (Web Crypto, works in middleware). Replaced by Supabase Auth in Phase 2. */
export const SESSION_COOKIE = "st_session";
export type Session = { email: string; name: string; company: string; exp: number };

const enc = new TextEncoder();
function secret() {
  return process.env.SESSION_SECRET || "stacktrone-dev-secret-change-me";
}
async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export async function signSession(s: Omit<Session, "exp">, days = 7): Promise<string> {
  const payload = b64url(enc.encode(JSON.stringify({ ...s, exp: Date.now() + days * 86400000 })));
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload));
  return `${payload}.${b64url(sig)}`;
}

export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(payload));
    if (!ok) return null;
    const s = JSON.parse(new TextDecoder().decode(fromB64url(payload))) as Session;
    return s.exp > Date.now() ? s : null;
  } catch {
    return null;
  }
}
