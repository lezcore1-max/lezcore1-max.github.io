import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${PROFILE.name} — ML engineer building evaluated, production-minded AI systems`;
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
          backgroundColor: "#000000",
          padding: "32px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#050505",
            border: "1.5px solid rgba(255,255,255,0.85)",
            borderRadius: "24px",
            padding: "44px 52px",
            color: "#FFFFFF",
            fontFamily: "serif",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.14)",
              paddingBottom: "20px",
              fontFamily: "monospace",
              fontSize: "18px",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            <div style={{ display: "flex" }}>{`${PROFILE.name} — Plate 01`}</div>
            <div style={{ display: "flex" }}>B.Tech · IIT Roorkee · 5 Projects</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                fontSize: "96px",
                lineHeight: 0.92,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              {PROFILE.name}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "sans-serif",
                fontSize: "28px",
                color: "rgba(255,255,255,0.82)",
                maxWidth: "900px",
              }}
            >
              {PROFILE.headline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "16px",
              borderTop: "1px solid rgba(255,255,255,0.14)",
              paddingTop: "24px",
              fontFamily: "monospace",
            }}
          >
            {[
              { v: "92.0%", l: "Exact match (QLoRA)" },
              { v: "36/36", l: "Golden-case CI gate" },
              { v: "94.4%", l: "RAG citation acc." },
              { v: "42x", l: "Lower inference cost" },
            ].map((m) => (
              <div
                key={m.l}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  backgroundColor: "#0A0A0A",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "14px",
                  padding: "14px 16px",
                }}
              >
                <div style={{ display: "flex", fontFamily: "serif", fontSize: "38px", color: "#FFFFFF" }}>
                  {m.v}
                </div>
                <div style={{ display: "flex", fontSize: "13px", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                  {m.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
