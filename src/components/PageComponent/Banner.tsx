"use client"
import React from "react"
import LocalTime from "@/utils/LocalTime"

const Banner: React.FC = () => {
  return (
    <section
      id="top"
      className="md:fixed md:top-4 md:left-6 flex w-full md:w-auto items-center justify-between px-5 pt-3 pb-1 md:p-0 select-none pointer-events-none z-30"
    >
      <div className="pointer-events-auto flex gap-1.5 items-center text-zinc-600 hover:text-zinc-900 dark:text-white/65 dark:hover:text-white/90 transition-all duration-100 font-mono text-xs">
        <span>Bhubaneswar, IN</span>
        <span>·</span>
        <LocalTime />
      </div>
    </section>
  )
}

export default Banner
