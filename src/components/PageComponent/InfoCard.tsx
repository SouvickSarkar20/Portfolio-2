"use client"
import React, { useEffect, useState } from "react"
import { InfoTip } from "../InfoTip"
import { profile } from "@/data/portfolio"
import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import { LuSearch } from "react-icons/lu"
import ThemeToggle from "../ThemeToggle"
import TiltSurface from "../TiltSurface"
import { useBodyScrollLock } from "@/utils/useBodyScrollLock"

interface InfoCardProps {
  profileImage: string | null
  onOpenSearch: () => void
}

const InfoCard: React.FC<InfoCardProps> = ({ profileImage, onOpenSearch }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const hasImage = Boolean(profileImage) && !imgError
  const isModalOpen = Boolean(isOpen && hasImage && profileImage)

  useBodyScrollLock(isModalOpen)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length)
    }, 2600)

    return () => clearInterval(interval)
  }, [])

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

  return (
    <section className="relative">
      {/* Hand-drawn style HIRE ME sign + curved arrow outside top-left on wide screens */}
      <a
        href="#connect"
        aria-label="Hire me - jump to connect section"
        className="hidden lg:flex flex-col items-center group select-none absolute -left-24 -top-12 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400/80 dark:hover:text-mainWhite transition-colors duration-150"
      >
        <span
          className="text-xs tracking-wider font-medium -rotate-12 mb-0.5"
          style={{ fontFamily: "'Segoe Print', 'Comic Sans MS', cursive" }}
        >
          HIRE ME
        </span>
        <svg
          width="46"
          height="42"
          viewBox="0 0 46 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="translate-x-2"
        >
          <path
            d="M42 36C27 34 15 24 13 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 11.5L12.8 5.2L18.5 10.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      {/* Top-right Search & Theme Toggle matching reference layout */}
      <div className="absolute top-0 right-0 flex items-center gap-1.5">
        <InfoTip text="Search (Ctrl+K)">
          <button
            type="button"
            onClick={onOpenSearch}
            className="px-2 py-1 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-mainWhite dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-800 inline-flex items-center gap-1.5 transition-colors duration-100"
            aria-label="Open section search"
          >
            <LuSearch className="size-4" />
            <kbd className="hidden sm:inline-flex items-center text-[10px] font-mono text-zinc-500 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-700/80 bg-zinc-100/80 dark:bg-zinc-900 px-1.5 py-0.5 rounded leading-none">
              Ctrl K
            </kbd>
          </button>
        </InfoTip>
        <ThemeToggle />
      </div>

      <div className="flex gap-3.5 items-center pr-28">
        <TiltSurface
          maxTilt={10}
          glare
          scaleOnHover={1.03}
          className="rounded-md shrink-0"
        >
          <div
            onClick={() => {
              if (hasImage) setIsOpen(true)
            }}
            className={`${
              hasImage
                ? "cursor-pointer hover:brightness-90"
                : "cursor-default"
            } transition duration-200 select-none rounded-md shadow-sm hover:shadow-md`}
          >
            {hasImage && profileImage ? (
              <Image
                src={profileImage}
                alt={profile.name}
                className="pro-pic border border-zinc-300 dark:border-zinc-800"
                width={200}
                height={200}
                unoptimized
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                aria-label={`${profile.name} placeholder avatar`}
                className="pro-pic bg-zinc-100 border border-zinc-300 text-zinc-700 dark:bg-zinc-900 dark:border-zinc-700 flex items-center justify-center text-2xl font-bold dark:text-mainWhite/80"
              >
                {profile.initials}
              </div>
            )}
          </div>
        </TiltSurface>

        <div className="flex flex-col gap-1.5">
          <h1 className="head-name">{profile.name}</h1>
          <div className="h-6 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.roles[roleIndex]}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="text-sm md:text-base text-zinc-600 dark:text-zinc-400"
              >
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && profileImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${profile.name} profile photo`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="select-none fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
            onClick={() => setIsOpen(false)}
          >
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 p-2"
              aria-label="Close profile picture modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-[600px] max-w-[90vw] md:max-w-[25vw] rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={profileImage}
                alt={profile.name}
                className="rounded-lg w-full h-full object-contain"
                width={400}
                height={400}
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default InfoCard
