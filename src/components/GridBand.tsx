import React from "react"

interface GridBandProps {
  children: React.ReactNode
  showCrosshairs?: boolean
  className?: string
}

const Crosshair = ({ side }: { side: "left" | "right" }) => (
  <svg
    aria-hidden="true"
    width="9"
    height="9"
    viewBox="0 0 9 9"
    className={`pointer-events-none absolute -bottom-[5px] ${
      side === "left" ? "-left-[5px]" : "-right-[5px]"
    } text-zinc-400 dark:text-zinc-600 z-20`}
  >
    <path
      d="M4.5 0V9M0 4.5H9"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
    />
  </svg>
)

const GridBand: React.FC<GridBandProps> = ({
  children,
  showCrosshairs = true,
  className = "",
}) => {
  return (
    <div
      className={`w-full border-b border-dashed border-black/15 dark:border-white/15 ${className}`}
    >
      <div className="relative w-[calc(100%-16px)] md:w-[800px] mx-auto px-4">
        {children}
        {showCrosshairs && (
          <>
            <Crosshair side="left" />
            <Crosshair side="right" />
          </>
        )}
      </div>
    </div>
  )
}

export default GridBand
