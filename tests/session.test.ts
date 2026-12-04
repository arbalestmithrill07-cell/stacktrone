import { describe, expect, it } from "vitest";
import { signSession, verifySession } from "@/lib/session";

describe("demo session", () => {
  it("round-trips a signed session", async () => {
    const token = await signSession({ email: "a@b.co", name: "A", company: "B" });
    expect((await verifySession(token))?.email).toBe("a@b.co");
  });
  it("rejects a tampered token", async () => {
    const token = await signSession({ email: "a@b.co", name: "A", company: "B" });
    const [p, s] = token.split(".");
    expect(await verifySession(`${p}x.${s}`)).toBeNull();
  });
});
