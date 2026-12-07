import React from "react"

interface SectionTitleProps {
  index: string
  title: string
  count?: number
  rightSlot?: React.ReactNode
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  index,
  title,
  count,
  rightSlot,
}) => {
  return (
    <div className="border-b border-dashed border-black/15 dark:border-white/15 pb-2.5 flex items-center justify-between gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 select-none">
          {index}
        </span>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 dark:text-mainWhite">
          {title}
        </h1>
        {typeof count === "number" && (
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            ({count})
          </span>
        )}
      </div>
      {rightSlot}
    </div>
  )
}

export default SectionTitle
