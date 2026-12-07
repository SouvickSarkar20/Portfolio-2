"use client"
import React, { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import type { IconType } from "react-icons"
import {
  GoBriefcase,
  GoFileDirectory,
  GoHome,
  GoMail,
  GoMortarBoard,
  GoPerson,
  GoProject,
  GoTools,
  GoTrophy,
} from "react-icons/go"
import { FaFilePdf } from "react-icons/fa6"
import { LuCornerDownLeft, LuSearch } from "react-icons/lu"
import {
  achievements,
  codingProfiles,
  experiences,
  projects,
  socialLinks,
} from "@/data/portfolio"
import { useBodyScrollLock } from "@/utils/useBodyScrollLock"

interface SearchEntry {
  id: string
  group:
    | "Sections"
    | "Projects"
    | "Experience"
    | "Achievements"
    | "Coding Profiles"
    | "Socials"
  label: string
  meta?: string
  href: string
  external?: boolean
  icon: IconType
  keywords: string
}

interface SearchCommandProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

const SearchCommand: React.FC<SearchCommandProps> = ({
  isOpen,
  onOpenChange,
}) => {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useBodyScrollLock(isOpen)

  const entries = useMemo<SearchEntry[]>(() => {
    const sections: SearchEntry[] = [
      {
        id: "sec-home",
        group: "Sections",
        label: "Home",
        meta: "Top",
        href: "#top",
        icon: GoHome,
        keywords: "home top start hero",
      },
      {
        id: "sec-about",
        group: "Sections",
        label: "About Me",
        href: "#about",
        icon: GoPerson,
        keywords: "about bio intro background",
      },
      {
        id: "sec-experience",
        group: "Sections",
        label: "Experience",
        href: "#experience",
        icon: GoBriefcase,
        keywords: "work experience jobs internships",
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Stack",
        href: "#skills",
        icon: GoTools,
        keywords: "skills stack tools languages frameworks",
      },
      {
        id: "sec-projects",
        group: "Sections",
        label: "Projects",
        href: "#projects",
        icon: GoProject,
        keywords: "projects apps builds work",
      },
      {
        id: "sec-achievements",
        group: "Sections",
        label: "Achievements",
        href: "#achievements",
        icon: GoTrophy,
        keywords: "achievements hackathons awards sih",
      },
      {
        id: "sec-education",
        group: "Sections",
        label: "Education",
        href: "#education",
        icon: GoMortarBoard,
        keywords: "education college university school bca",
      },
      {
        id: "sec-resume",
        group: "Sections",
        label: "Resume",
        meta: "PDF",
        href: "#resume",
        icon: FaFilePdf,
        keywords: "resume cv pdf view download",
      },
      {
        id: "sec-connect",
        group: "Sections",
        label: "Connect",
        meta: "Email",
        href: "#connect",
        icon: GoMail,
        keywords: "connect contact email hire reach out",
      },
    ]

    const projectEntries: SearchEntry[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: project.title,
      meta: project.subtitle,
      href: "#projects",
      icon: GoFileDirectory,
      keywords: `${project.title} ${project.subtitle} ${project.skill.join(" ")}`,
    }))

    const experienceEntries: SearchEntry[] = experiences.map((exp) => ({
      id: `exp-${exp.id}`,
      group: "Experience",
      label: exp.company,
      meta: exp.role,
      href: "#experience",
      icon: GoBriefcase,
      keywords: `${exp.company} ${exp.role} ${exp.period}`,
    }))

    const achievementEntries: SearchEntry[] = achievements.map((item) => ({
      id: `ach-${item.id}`,
      group: "Achievements",
      label: item.title,
      meta: item.subtitle,
      href: "#achievements",
      icon: GoTrophy,
      keywords: `${item.title} ${item.subtitle} ${item.year ?? ""} ${item.description}`,
    }))

    const codingProfileEntries: SearchEntry[] = codingProfiles.map((cp) => ({
      id: `cp-${cp.id}`,
      group: "Coding Profiles",
      label: cp.name,
      meta: cp.stats,
      href: cp.url || "#about",
      external: Boolean(cp.url),
      icon: cp.icon,
      keywords: `${cp.name} ${cp.stats} coding profile dsa`,
    }))

    const socialEntries: SearchEntry[] = socialLinks.map((social) => ({
      id: `soc-${social.id}`,
      group: "Socials",
      label: social.name,
      href: social.link,
      external: !social.link.startsWith("mailto:"),
      icon: social.icon,
      keywords: `${social.name} social link`,
    }))

    return [
      ...sections,
      ...projectEntries,
      ...experienceEntries,
      ...achievementEntries,
      ...codingProfileEntries,
      ...socialEntries,
    ]
  }, [])

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return entries
    return entries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(trimmed) ||
        (entry.meta && entry.meta.toLowerCase().includes(trimmed)) ||
        entry.keywords.toLowerCase().includes(trimmed)
    )
  }, [entries, query])

  const grouped = useMemo(() => {
    const groups: {
      title: SearchEntry["group"]
      items: { entry: SearchEntry; index: number }[]
    }[] = []
    const order: SearchEntry["group"][] = [
      "Sections",
      "Projects",
      "Experience",
      "Achievements",
      "Coding Profiles",
      "Socials",
    ]
    for (const groupName of order) {
      const items = filtered
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => entry.group === groupName)
      if (items.length > 0) {
        groups.push({ title: groupName, items })
      }
    }
    return groups
  }, [filtered])

  const handleSelect = (entry: SearchEntry) => {
    onOpenChange(false)
    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer")
      return
    }
    if (entry.href.startsWith("mailto:")) {
      window.location.href = entry.href
      return
    }
    if (entry.href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const targetId = entry.href.replace(/^#/, "")
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onOpenChange(!isOpen)
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault()
        onOpenChange(false)
      }
    }
    window.addEventListener("keydown", onGlobalKeyDown)
    return () => window.removeEventListener("keydown", onGlobalKeyDown)
  }, [isOpen, onOpenChange])

  useEffect(() => {
    if (isOpen) {
      setQuery("")
      setActiveIndex(0)
      const timer = setTimeout(() => inputRef.current?.focus(), 20)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return

    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filtered.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      const selected = filtered[activeIndex]
      if (selected) handleSelect(selected)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search portfolio"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="w-full max-w-[580px] bg-white border border-zinc-300 dark:bg-[#121212] dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
              <LuSearch className="text-zinc-400 text-base shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search sections, projects, achievements, profiles..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 dark:text-mainWhite dark:placeholder:text-zinc-500 focus:outline-none"
                aria-label="Search portfolio"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-[11px] font-mono text-zinc-500 border border-zinc-300 bg-zinc-100 hover:bg-zinc-200 dark:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 px-1.5 py-0.5 rounded transition-colors duration-100 shrink-0"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2 flex flex-col gap-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-zinc-500">
                  No matching sections or items found.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.title} className="flex flex-col gap-0.5">
                    <div className="px-2.5 py-1 text-xs font-medium text-zinc-500">
                      {group.title}
                    </div>
                    {group.items.map(({ entry, index }) => {
                      const isActive = index === activeIndex
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => handleSelect(entry)}
                          className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-md text-left transition-colors duration-75 ${
                            isActive
                              ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800/80 dark:text-white"
                              : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/40"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <entry.icon className="text-zinc-500 dark:text-zinc-400 text-base shrink-0" />
                            <span className="text-sm font-medium truncate">
                              {entry.label}
                            </span>
                          </div>
                          {entry.meta && (
                            <span className="text-xs text-zinc-500 truncate shrink-0">
                              {entry.meta}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#0e0e0e] text-[11px] text-zinc-500 select-none">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-zinc-300 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 font-mono">
                    ↑
                  </kbd>
                  <kbd className="px-1.5 py-0.5 rounded border border-zinc-300 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 font-mono">
                    ↓
                  </kbd>
                  <span className="ml-0.5">navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-zinc-300 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 font-mono flex items-center">
                    <LuCornerDownLeft className="size-3" />
                  </kbd>
                  <span className="ml-0.5">open</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded border border-zinc-300 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 font-mono">
                  Ctrl
                </kbd>
                <kbd className="px-1.5 py-0.5 rounded border border-zinc-300 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 font-mono">
                  K
                </kbd>
                <span className="ml-0.5">toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SearchCommand
