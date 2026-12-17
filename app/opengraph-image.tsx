import { ImageResponse } from "next/og";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101114",
          color: "#F5F3EE",
          padding: "64px",
          border: "1px solid rgba(245, 243, 238, 0.14)",
          fontFamily: "sans-serif",
        }}
      >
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
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "#191B1F",
                border: "1px solid rgba(145, 200, 169, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#91C8A9",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              SS
            </div>
            <span style={{ fontSize: "20px", color: "#979BA3" }}>
              shriramsura@gmail.com · Hyderabad, India
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#91C8A9" }}>
            Aspiring Software Engineer | AI &amp; Full-Stack
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Shriram Sura
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#979BA3",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Building intelligent software that solves meaningful real-world problems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "36px",
            borderTop: "1px solid rgba(245, 243, 238, 0.12)",
            paddingTop: "28px",
            fontSize: "18px",
            color: "#979BA3",
          }}
        >
          <span>01 Yield — Cost-aware LLM Routing</span>
          <span>02 RetainIQ — Churn Analytics</span>
          <span>03 Smart Canteen — Campus Ordering</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
