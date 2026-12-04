import { ImageResponse } from "next/og";

export const alt = "StackTrone — Delight users. Drive growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#050A14", color: "#E6EDF7" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 800 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#0F1A2E", border: "2px solid #1F2D47", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 34, height: 22, borderRadius: 12, border: "4px solid #06B6D4" }} />
          </div>
          <div style={{ display: "flex" }}>Stack<span style={{ color: "#06B6D4" }}>Trone</span></div>
        </div>
        <div style={{ marginTop: 40, fontSize: 84, fontWeight: 800, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
          <span style={{ color: "#06B6D4" }}>Delight users.</span>
          <span style={{ color: "#A3E635" }}>Drive growth.</span>
        </div>
        <div style={{ marginTop: 36, fontSize: 28, color: "#94A3B8" }}>AI automation for SaaS companies · Powered by Evotrone</div>
      </div>
    ),
    size,
  );
}
