import { ImageResponse } from "next/og";
import { name, getPersonal } from "@/config/personal";
import { hasLocale, defaultLocale } from "@/i18n/config";
import { siteMetadata } from "@/config/site";

export const alt = name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { title } = getPersonal(hasLocale(lang) ? lang : defaultLocale);
  const [firstName, ...rest] = name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#f6f7f9",
          color: "#16181d",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 148,
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
          }}
        >
          <span>{firstName}</span>
          <span>{rest.join(" ")}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #16181d",
            paddingTop: 24,
            fontSize: 28,
          }}
        >
          <span style={{ fontWeight: 600 }}>{title}</span>
          <span style={{ color: "#4a4f5a" }}>{siteMetadata.url}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
