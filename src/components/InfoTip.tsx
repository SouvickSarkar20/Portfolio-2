import React from "react"

interface InfoTipProps {
  text: string
  align?: "center" | "right"
  children: React.ReactNode
}

export const InfoTip: React.FC<InfoTipProps> = ({
  text,
  align = "center",
  children,
}) => {
  const positionClasses =
    align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
  const arrowClasses =
    align === "right" ? "right-2.5" : "left-1/2 -translate-x-1/2"

  return (
    <div className="relative flex items-center select-none">
      <div className="group relative flex">
        {children}
        <span
          className={`pointer-events-none absolute bottom-9 ${positionClasses} transform transition-all mb-2 w-max bg-zinc-900 text-white dark:bg-white dark:text-mainBlack font-medium text-sm rounded-md py-1 px-1.5 scale-0 group-hover:scale-100 duration-100 z-30`}
        >
          {text}
          <span
            className={`absolute top-full ${arrowClasses} transform border-8 border-transparent border-t-zinc-900 dark:border-t-white`}
          />
        </span>
      </div>
    </div>
  )
}
