"use client"
import React, { useEffect, useState } from "react"
import { profile, resumeSection } from "@/data/portfolio"
import { AnimatePresence, motion } from "motion/react"
import {
  LuArrowRight,
  LuArrowUpRight,
  LuDownload,
  LuFileText,
  LuX,
} from "react-icons/lu"
import SectionTitle from "../SectionTitle"
import TiltSurface from "../TiltSurface"
import toast from "react-hot-toast"
import { useBodyScrollLock } from "@/utils/useBodyScrollLock"

interface ResumeProps {
  resumePath: string | null
  resumeFileName: string
}

const Resume: React.FC<ResumeProps> = ({ resumePath, resumeFileName }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [resolvedPath, setResolvedPath] = useState<string | null>(resumePath)

  useBodyScrollLock(isOpen)

  useEffect(() => {
    setResolvedPath(resumePath)
  }, [resumePath])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  const checkLiveResume = async (): Promise<string | null> => {
    if (resolvedPath) return resolvedPath
    try {
      const res = await fetch("/api/resume", { method: "HEAD" })
      if (res.ok) {
        setResolvedPath("/api/resume")
        return "/api/resume"
      }
    } catch {
      // Ignore network errors and show fallback
    }
    return null
  }

  const handleOpenModal = async () => {
    setIsOpen(true)
    if (!resolvedPath) {
      await checkLiveResume()
    }
  }

  const handleDownloadClick = async (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (resolvedPath) return
    e.preventDefault()
    const live = await checkLiveResume()
    if (live) {
      window.location.href = "/api/resume?download=1"
      return
    }
    toast.error(
      `Add your PDF at public${profile.resumePath} to enable download.`
    )
  }

  const downloadHref =
    resolvedPath === "/api/resume"
      ? "/api/resume?download=1"
      : resolvedPath || "#"

  return (
    <section id="resume" className="flex flex-col scroll-mt-12">
      <SectionTitle index="07" title="Resume" />

      <div className="pt-6 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4 min-w-0">
          <TiltSurface
            maxTilt={12}
            glare
            scaleOnHover={1.06}
            className="rounded-lg shrink-0"
          >
            <div className="size-12 rounded-lg border border-zinc-300 dark:border-zinc-700/80 bg-zinc-100 dark:bg-zinc-900/70 flex items-center justify-center shadow-sm">
              <div className="size-9 rounded border border-zinc-300/80 dark:border-zinc-700/70 flex items-center justify-center">
                <LuFileText className="size-4 text-zinc-600 dark:text-zinc-400" />
              </div>
            </div>
          </TiltSurface>

          <div className="flex flex-col gap-3 min-w-0">
            {resumeSection.summary.map((row) => (
              <div key={row.label} className="flex flex-col gap-0.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {row.label}
                </span>
                <p className="text-sm md:text-[15px] font-medium text-zinc-900 dark:text-mainWhite leading-snug">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-row sm:flex-col gap-2.5 shrink-0 sm:min-w-[170px]">
          <button
            type="button"
            onClick={handleOpenModal}
            className="btn-3d-primary flex-1 sm:flex-none font-mono text-xs md:text-sm font-medium px-4 py-2.5 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-mainBlack dark:hover:bg-zinc-200 inline-flex items-center justify-center gap-2 cursor-pointer select-none"
          >
            <span>View resume</span>
            <LuArrowRight className="size-4" />
          </button>

          <a
            href={downloadHref}
            download={resolvedPath ? resumeFileName : undefined}
            onClick={handleDownloadClick}
            className="btn-3d-outline flex-1 sm:flex-none font-mono text-xs md:text-sm px-4 py-2.5 rounded-md border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:bg-zinc-900 dark:text-zinc-300 inline-flex items-center justify-center gap-2 cursor-pointer select-none"
          >
            <LuDownload className="size-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="select-none fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
              initial={{ scale: 0.94, opacity: 0, rotateX: 4 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.94, opacity: 0, rotateX: 4 }}
              style={{ transformPerspective: 1000 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-4xl bg-white border border-zinc-300 dark:bg-mainBlack dark:border-zinc-700 rounded-md overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
                <span
                  id="resume-modal-title"
                  className="text-sm font-medium text-zinc-900 dark:text-mainWhite truncate"
                >
                  {resumeFileName}
                </span>
                <div className="flex items-center gap-2">
                  {resolvedPath && (
                    <>
                      <a
                        href={resolvedPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn text-xs"
                        aria-label="Open resume in new tab"
                      >
                        <LuArrowUpRight className="size-3.5" />
                        <span className="hidden sm:inline">Open in new tab</span>
                        <span className="sm:hidden">Open</span>
                      </a>
                      <a
                        href={downloadHref}
                        download={resumeFileName}
                        className="btn text-xs"
                      >
                        <LuDownload />
                        Download
                      </a>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-md border border-zinc-300 bg-white hover:bg-zinc-200 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-mainWhite transition-colors duration-100"
                    aria-label="Close resume modal"
                  >
                    <LuX />
                  </button>
                </div>
              </div>

              <div className="w-full h-[78vh] bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
                {resolvedPath ? (
                  <iframe
                    src={`${resolvedPath}#toolbar=0`}
                    title={`${profile.name} Resume`}
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="px-6 text-center flex flex-col gap-2 max-w-md">
                    <p className="text-base font-medium text-zinc-900 dark:text-mainWhite">
                      Resume PDF not added yet
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Place your resume file at{" "}
                      <code className="text-zinc-800 bg-zinc-200 dark:text-zinc-200 dark:bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-700">
                        public{profile.resumePath}
                      </code>{" "}
                      to preview and download it here.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Resume
