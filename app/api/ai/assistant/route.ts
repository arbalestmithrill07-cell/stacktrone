import { NextResponse, type NextRequest } from "next/server";
import { getAIProvider, type ChatMessage } from "@/lib/ai";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function POST(req: NextRequest) {
  if (!(await verifySession(req.cookies.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as { page?: unknown; messages?: unknown } | null;
  const page = typeof body?.page === "string" ? body.page.slice(0, 40) : "overview";
  const messages = Array.isArray(body?.messages)
    ? (body.messages as ChatMessage[])
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
    : [];
  const res = await getAIProvider().assistant({ page, messages });
  return NextResponse.json(res);
}
