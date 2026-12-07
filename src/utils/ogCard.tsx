import { ImageResponse } from "next/og"
import { profile } from "@/data/portfolio"

export function renderOgImage() {
  const dotsX = 48
  const dotsY = 6
  const dots: { x: number; y: number }[] = []
  for (let row = 0; row < dotsY; row++) {
    for (let col = 0; col < dotsX; col++) {
      dots.push({ x: 14 + col * 21, y: 14 + row * 21 })
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0e0e0e",
          color: "#e1e3e5",
          paddingLeft: 80,
          paddingRight: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderLeft: "1px dashed rgba(255, 255, 255, 0.18)",
            borderRight: "1px dashed rgba(255, 255, 255, 0.18)",
          }}
        >
          {/* Top dot-matrix band */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 20,
              borderBottom: "1px dashed rgba(255, 255, 255, 0.18)",
              height: 185,
            }}
          >
            <svg
              width="1000"
              height="135"
              viewBox="0 0 1000 135"
              style={{ display: "flex" }}
            >
              {dots.map((dot, idx) => (
                <circle
                  key={idx}
                  cx={dot.x}
                  cy={dot.y}
                  r="1.5"
                  fill="rgba(255, 255, 255, 0.24)"
                />
              ))}
            </svg>
          </div>

          {/* Center identity band */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              paddingLeft: 44,
              paddingRight: 44,
              borderBottom: "1px dashed rgba(255, 255, 255, 0.18)",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 12,
                  backgroundColor: "#18181b",
                  border: "1px solid #3f3f46",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 34,
                  fontWeight: 700,
                  fontFamily: "monospace",
                  color: "#e1e3e5",
                }}
              >
                {profile.initials}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    fontSize: 54,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: "#ffffff",
                    lineHeight: 1.05,
                  }}
                >
                  {profile.name}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    color: "#a1a1aa",
                    fontFamily: "monospace",
                  }}
                >
                  {profile.roles.join(" · ")}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom metadata bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingLeft: 44,
              paddingRight: 44,
              height: 82,
              fontSize: 18,
              fontFamily: "monospace",
              color: "#71717a",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "#10b981",
                }}
              />
              <span style={{ color: "#d4d4d8" }}>
                ApplyOps · INGRES Agent · Swaraksha
              </span>
            </div>
            <span>github.com/SouvickSarkar20</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
