"use client"
import React, { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { LuChevronDown } from "react-icons/lu"
import SectionTitle from "../SectionTitle"
import { experiences } from "@/data/portfolio"

interface ExperienceProps {
  companyLogos: Record<number, string>
}

const Experience: React.FC<ExperienceProps> = ({ companyLogos }) => {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({})

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="experience" className="flex flex-col scroll-mt-12">
      <SectionTitle
        index="02"
        title="Experiences"
        count={experiences.length}
      />
      <div>
        {experiences.map((exp) => {
          const isExpanded = Boolean(expandedIds[exp.id])
          const logoSrc = companyLogos[exp.id]

          return (
            <div
              key={exp.id}
              className="border-b border-dashed border-black/15 dark:border-white/15"
            >
              <button
                type="button"
                onClick={() => toggleExpand(exp.id)}
                aria-expanded={isExpanded}
                className="w-full text-left py-3.5 px-1 flex items-center justify-between gap-3 hover:bg-zinc-100/70 dark:hover:bg-zinc-900/40 transition-colors duration-100 rounded-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <motion.div
                    whileHover={{ rotateX: 10, rotateY: -10, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    style={{ transformPerspective: 600 }}
                    className="size-11 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 flex items-center justify-center overflow-hidden shrink-0 shadow-sm"
                  >
                    {logoSrc ? (
                      <Image
                        src={logoSrc}
                        alt={`${exp.company} logo`}
                        width={44}
                        height={44}
                        unoptimized
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-xs font-bold tracking-tight text-zinc-700 dark:text-zinc-300 select-none">
                        {exp.initials}
                      </span>
                    )}
                  </motion.div>

                  <div className="flex flex-col min-w-0">
                    <h2 className="text-base md:text-[17px] font-semibold leading-snug truncate">
                      {exp.company}
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                      {exp.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right hidden sm:flex flex-col">
                    <span className="text-xs md:text-sm font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {exp.location}
                      </span>
                    )}
                  </div>
                  <LuChevronDown
                    className={`size-4 text-zinc-500 dark:text-zinc-400 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, rotateX: -6 }}
                    animate={{ opacity: 1, height: "auto", rotateX: 0 }}
                    exit={{ opacity: 0, height: 0, rotateX: -6 }}
                    style={{
                      transformOrigin: "top",
                      transformPerspective: 800,
                    }}
                    transition={{ ease: "easeInOut", duration: 0.24 }}
                    className="overflow-hidden"
                  >
                    <div className="sm:hidden px-2 pb-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {exp.period}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </div>
                    <ul className="pl-16 pr-6 pb-3.5 flex flex-col gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc">
                      {exp.highlights.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Experience
