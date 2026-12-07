import React from "react"
import CursorGlow from "@/components/CursorGlow"

interface ScreenProps {
  children: React.ReactNode
}

const MainScreen: React.FC<ScreenProps> = ({ children }) => {
  return (
    <div className="main-screen">
      {/* Subtle blueprint grid restricted to desktop outer margins via masked center column */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden lg:block bg-blueprint-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
      />

      {/* Solid-tinted center reading surface so outer blueprint lines stay strictly in side gutters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[calc(100%-16px)] md:w-[800px] bg-[#fafafa] dark:bg-mainBlack border-x border-dashed border-black/15 dark:border-white/15 z-0"
      />

      {/* Subtle analog grain overlay across canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-noise z-30"
      />

      <CursorGlow />

      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default MainScreen
