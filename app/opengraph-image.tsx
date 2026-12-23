import { ImageResponse } from "next/og";

export const alt = "Skoolora: school management software for schools in Pakistan";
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
      <div style={{ fontSize: 108 }}>Skoolora</div>
      <div style={{ fontSize: 48, marginTop: 24, color: "#6ee7b7" }}>
        School management software for schools in Pakistan
      </div>
    </div>,
    size,
  );
}
