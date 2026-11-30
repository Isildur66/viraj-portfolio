import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const cells = Array.from({ length: 64 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0e14", color: "#e6edf3", position: "relative" }}>
        <div style={{ position: "absolute", right: -80, top: -60, width: 640, height: 640, display: "flex", flexWrap: "wrap", opacity: 0.12 }}>
          {cells.map((i) => (
            <div key={i} style={{ width: 80, height: 80, background: ((i % 8) + Math.floor(i / 8)) % 2 === 1 ? "#94a3b5" : "transparent" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", width: 96, height: 96, flexWrap: "wrap", border: "2px solid #2c3a4d" }}>
            <div style={{ width: 46, height: 46, background: "#2dd4bf" }} />
            <div style={{ width: 46, height: 46, background: "#161f2c" }} />
            <div style={{ width: 46, height: 46, background: "#161f2c" }} />
            <div style={{ width: 46, height: 46, background: "#2dd4bf" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 132, lineHeight: 1, letterSpacing: -3, display: "flex" }}>
              {site.firstName}&nbsp;<span style={{ color: "#2dd4bf" }}>{site.lastName}</span>
            </div>
            <div style={{ fontSize: 40, marginTop: 24, color: "#94a3b5" }}>{site.hero.eyebrow}</div>
            <div style={{ fontSize: 26, marginTop: 28, color: "#5eead4", fontFamily: "monospace" }}>
              {site.seo.ogLine}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
