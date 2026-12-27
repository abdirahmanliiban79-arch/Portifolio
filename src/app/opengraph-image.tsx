import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}`;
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
          padding: "72px 80px",
          background: "#0e0c09",
          color: "#ecc06a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#f6f0e4" }}>{site.role}</div>
        <div style={{ fontSize: 150, lineHeight: 0.98, letterSpacing: -6, maxWidth: 960 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 30, color: "#d6cdbc" }}>Web and mobile apps, APIs and databases</div>
      </div>
    ),
    size,
  );
}
