import { ImageResponse } from "next/og";

export const alt = "Najeeb Yusuf, AI Engineer and Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0C",
          color: "#F5F1E8",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "68px 78px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            color: "#C9A66B",
            display: "flex",
            fontSize: 24,
            letterSpacing: "0.18em",
          }}
        >
          NY / 2026
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              color: "#F5F1E8",
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: "-0.06em",
              lineHeight: 1,
            }}
          >
            Najeeb Yusuf
          </div>
          <div
            style={{
              color: "#1BB6C9",
              display: "flex",
              fontSize: 30,
              letterSpacing: "0.02em",
            }}
          >
            AI Engineer · Full-Stack Developer
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid #C9A66B",
            color: "#B9BEC7",
            display: "flex",
            fontSize: 24,
            paddingTop: 22,
          }}
        >
          Serious software for real-world problems.
        </div>
        <div
          style={{
            border: "1px solid #1BB6C9",
            borderRadius: "999px",
            bottom: 68,
            height: 150,
            opacity: 0.18,
            position: "absolute",
            right: 78,
            transform: "rotate(-18deg)",
            width: 260,
          }}
        />
      </div>
    ),
    size,
  );
}
