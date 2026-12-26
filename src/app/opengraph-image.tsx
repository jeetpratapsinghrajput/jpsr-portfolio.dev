import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — Applied AI Engineer & Systems`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          color: "#f4f4f5",
          padding: "72px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(12,12,14,0.9)",
              fontSize: 22,
              color: "#a1a1aa",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: "#10b981",
              }}
            />
            <span>{siteConfig.domain}</span>
          </div>

          <div
            style={{
              fontSize: 22,
              color: "#71717a",
              letterSpacing: "0.08em",
            }}
          >
            {siteConfig.location.toUpperCase()}
          </div>
        </div>

        {/* Center Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            <span>{siteConfig.name}</span>
            <span style={{ color: "#71717a" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a1a1aa",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Applied AI Engineer Intern · ML · Robotics · Arch Linux · Open Source
          </div>
        </div>

        {/* Bottom Tags */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#71717a",
          }}
        >
          <span>@{siteConfig.github.username}</span>
          <span>Python · PyTorch · vLLM · Robotics · Next.js</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
