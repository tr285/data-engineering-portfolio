import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#080B12",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 22, color: "#38BDF8" }}>
          <span>DATA ENGINEERING PORTFOLIO</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: "-0.03em" }}>{siteConfig.name}</div>
          <div style={{ fontSize: 30, color: "#94A3B8" }}>{siteConfig.headline}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#94A3B8" }}>
          <span>{siteConfig.location}</span>
          <span>github.com/{siteConfig.social.githubUsername}</span>
        </div>
      </div>
    ),
    size
  );
}
