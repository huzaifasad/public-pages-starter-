// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#0b0b0b",
        color: "white",
      }}
    >
      <div style={{ fontSize: 108 }}>{site.name}</div>
      <div style={{ fontSize: 48, marginTop: 24, color: "#6ee7b7" }}>
        {site.tagline}
      </div>
    </div>,
    size,
  );
}
