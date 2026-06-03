import { ImageResponse } from "next/og";
import { name, title, tagline } from "@/config/personal";
import { siteMetadata } from "@/config/site";

export const alt = `${name} — ${tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #0f0a1a 0%, #1a0f2e 25%, #0f172a 50%, #1a0f2e 75%, #0f0a1a 100%)",
          color: "#f0f0f0",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Decorative accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background:
              "linear-gradient(90deg, #a855f7 0%, #f97316 50%, #a855f7 100%)",
          }}
        />

        {/* Name */}
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            margin: 0,
            background:
              "linear-gradient(135deg, #e9d5ff 0%, #a855f7 50%, #f97316 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {name}
        </h1>

        {/* Role */}
        <p
          style={{
            fontSize: 28,
            fontWeight: 500,
            margin: "12px 0 0",
            color: "#c4b5fd",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </p>

        {/* Tagline */}
        <p
          style={{
            fontSize: 22,
            fontWeight: 400,
            margin: "16px 40px 0",
            color: "#94a3b8",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          {tagline}
        </p>

        {/* URL */}
        <p
          style={{
            fontSize: 16,
            fontWeight: 400,
            margin: "40px 0 0",
            color: "#6b7280",
          }}
        >
          {siteMetadata.url}
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
