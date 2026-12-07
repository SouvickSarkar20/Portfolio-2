import { renderOgImage } from "@/utils/ogCard"

export const alt = "Souvick Sarkar - Full Stack & Backend Developer Portfolio"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return renderOgImage()
}
