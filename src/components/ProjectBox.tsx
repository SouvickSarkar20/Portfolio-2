"use client"
import React, { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { FiGithub } from "react-icons/fi"
import { LuArrowUpRight, LuChevronDown, LuLayers } from "react-icons/lu"
import type { ProjectMetric } from "@/data/portfolio"

interface ProjectBoxProps {
  title: string
  roleMeta: string
  year: string
  statusLabel?: string
  content: string
  metrics: ProjectMetric[]
  highlights: string[]
  skill: string[]
  img?: string
  url?: string
  github?: string
}

function getProjectInitials(title: string): string {
  const words = title.trim().split(/\s+/)
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }
  return title.slice(0, 2).toUpperCase()
}

const ProjectBox: React.FC<ProjectBoxProps> = ({
  title,
  roleMeta,
  year,
  statusLabel,
  content,
  metrics,
  highlights,
  skill,
  img,
  url,
  github,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const primaryLink = url || github
  const showImage = Boolean(img) && !imgError
  const initials = getProjectInitials(title)

  return (
    <article className="group border-b border-dashed border-black/15 dark:border-white/15 border-l-[3px] border-l-transparent hover:border-l-zinc-900 dark:hover:border-l-white hover:bg-zinc-100/50 dark:hover:bg-white/[0.02] py-5 px-3 transition-all duration-150 flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <motion.div
            whileHover={{ rotateX: 10, rotateY: -10, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            style={{ transformPerspective: 600 }}
            className="size-11 rounded-lg border border-zinc-300 dark:border-zinc-700/80 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center overflow-hidden shrink-0 shadow-sm"
            title={showImage ? `${title} logo` : `${title} logo placeholder`}
          >
            {showImage && img ? (
              <Image
                src={img}
                alt={`${title} logo`}
                width={44}
                height={44}
                unoptimized
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs font-mono font-bold tracking-tight text-zinc-600 dark:text-zinc-400 select-none">
                {initials}
              </span>
            )}
          </motion.div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {primaryLink ? (
                <a
                  href={primaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 w-fit group/link"
                >
                  <h2 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 dark:text-mainWhite group-hover/link:underline underline-offset-4">
                    {title}
                  </h2>
                  <LuArrowUpRight className="size-4 text-zinc-500 dark:text-zinc-400 group-hover/link:text-zinc-900 dark:group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-150" />
                </a>
              ) : (
                <h2 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 dark:text-mainWhite">
                  {title}
                </h2>
              )}

              {statusLabel && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-400 bg-white/70 dark:bg-zinc-900/70 select-none">
                  {statusLabel}
                </span>
              )}
            </div>

            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
              {roleMeta}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 pt-0.5">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white inline-flex items-center gap-0.5 transition-colors"
              aria-label={`${title} live link`}
            >
              <span>Live</span>
              <LuArrowUpRight className="size-3.5" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors p-0.5"
              aria-label={`${title} GitHub repository`}
            >
              <FiGithub className="size-4" />
            </a>
          )}
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {year}
          </span>
        </div>
      </div>

      <p className="text-sm md:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {content}
      </p>

      <div className="pt-1 flex flex-wrap gap-x-10 gap-y-3">
        {metrics.map((metric, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex flex-col cursor-default"
          >
            <span className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 dark:text-mainWhite">
              {metric.value}
            </span>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {metric.label}
            </span>
          </motion.div>
        ))}
      </div>

      {(highlights.length > 0 || skill.length > 0) && (
        <div className="pt-1 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="w-fit inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-mainWhite transition-colors duration-100 select-none"
          >
            <LuLayers className="size-3.5" />
            <span>Architecture &amp; Stack</span>
            <LuChevronDown
              className={`size-3.5 transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0, rotateX: -6 }}
                animate={{ opacity: 1, height: "auto", rotateX: 0 }}
                exit={{ opacity: 0, height: 0, rotateX: -6 }}
                style={{ transformOrigin: "top", transformPerspective: 800 }}
                transition={{ ease: "easeInOut", duration: 0.24 }}
                className="overflow-hidden"
              >
                <div className="pt-2 border-t border-dashed border-black/15 dark:border-white/15 flex flex-col gap-3">
                  {highlights.length > 0 && (
                    <ul className="pl-4 flex flex-col gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc leading-relaxed">
                      {highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {skill.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 select-none">
                      {skill.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-mono px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700/80 bg-white dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </article>
  )
}

export default ProjectBox
