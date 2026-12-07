import { ImageResponse } from "next/og"

export const size = {
  width: 32,
  height: 32,
}
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0e0e0e",
          border: "1.5px solid #3f3f46",
          borderRadius: 7,
          color: "#e1e3e5",
          fontSize: 15,
          fontWeight: 700,
          fontFamily: "monospace",
          letterSpacing: "-0.04em",
        }}
      >
        SS
      </div>
    ),
    {
      ...size,
    }
  )
}
