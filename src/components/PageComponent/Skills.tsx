"use client"
import React, { useMemo, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { LuLayoutGrid, LuOrbit } from "react-icons/lu"
import { stackEntries } from "@/data/portfolio"
import { InfoTip } from "../InfoTip"
import SectionTitle from "../SectionTitle"
import { stackItems } from "../StackIcons"

interface ResolvedStackItem {
  id: string
  name: string
  renderIcon: () => React.ReactNode
}

interface OrbitNodeProps {
  item: ResolvedStackItem
  index: number
  total: number
  radius: number
  counterRotation: MotionValue<number>
  isActive: boolean
  onHoverStart: (item: ResolvedStackItem) => void
  onHoverEnd: () => void
}

const OrbitNode: React.FC<OrbitNodeProps> = ({
  item,
  index,
  total,
  radius,
  counterRotation,
  isActive,
  onHoverStart,
  onHoverEnd,
}) => {
  const angleRad = (index / total) * Math.PI * 2 - Math.PI / 2
  const x = Number((Math.cos(angleRad) * radius).toFixed(2))
  const y = Number((Math.sin(angleRad) * radius).toFixed(2))

  return (
    <div
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      <motion.button
        type="button"
        style={{ rotate: counterRotation }}
        onMouseEnter={() => onHoverStart(item)}
        onMouseLeave={onHoverEnd}
        onFocus={() => onHoverStart(item)}
        onBlur={onHoverEnd}
        whileHover={{ scale: 1.24 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        aria-label={item.name}
        className={`size-10 rounded-xl border flex items-center justify-center transition-colors duration-150 cursor-pointer select-none shadow-sm ${
          isActive
            ? "bg-white border-zinc-900 dark:bg-zinc-900 dark:border-white shadow-md"
            : "bg-white/95 border-zinc-300/90 hover:border-zinc-500 dark:bg-zinc-950/90 dark:border-zinc-800 dark:hover:border-zinc-600"
        }`}
      >
        <div className="scale-[0.72] flex items-center justify-center">
          {item.renderIcon()}
        </div>
      </motion.button>
    </div>
  )
}

const iconLookup = new Map(stackItems.map((item) => [item.id, item.renderIcon]))

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const [viewMode, setViewMode] = useState<"orbit" | "grid">("orbit")
  const [activeItem, setActiveItem] = useState<ResolvedStackItem | null>(null)
  const [isStageHovered, setIsStageHovered] = useState(false)

  const resolvedStack = useMemo<ResolvedStackItem[]>(
    () =>
      stackEntries
        .map((entry) => {
          const renderIcon = iconLookup.get(entry.id)
          return renderIcon
            ? { id: entry.id, name: entry.name, renderIcon }
            : null
        })
        .filter((item): item is ResolvedStackItem => item !== null),
    []
  )

  const innerRing = useMemo(() => resolvedStack.slice(0, 8), [resolvedStack])
  const outerRing = useMemo(() => resolvedStack.slice(8), [resolvedStack])

  // Continuous gentle rotation, paused when inspecting an individual icon
  const baseAngle = useMotionValue(0)
  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || viewMode !== "orbit" || activeItem) return
    const speedFactor = isStageHovered ? 0.004 : 0.011
    baseAngle.set(baseAngle.get() + delta * speedFactor)
  })

  // Scroll-driven angular velocity & progression
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const rawScrollAngle = useTransform(scrollYProgress, [0, 1], [-65, 65])
  const scrollAngle = useSpring(rawScrollAngle, {
    stiffness: 90,
    damping: 24,
  })

  // Mouse-driven 3D tilt + horizontal rotation nudge + spotlight coordinates
  const normMouseX = useMotionValue(0)
  const normMouseY = useMotionValue(0)
  const spotX = useMotionValue(210)
  const spotY = useMotionValue(210)

  const smoothMouseX = useSpring(normMouseX, { stiffness: 140, damping: 20 })
  const smoothMouseY = useSpring(normMouseY, { stiffness: 140, damping: 20 })

  const tiltX = useTransform(smoothMouseY, [-0.5, 0.5], [9, -9])
  const tiltY = useTransform(smoothMouseX, [-0.5, 0.5], [-9, 9])
  const mouseSpin = useTransform(smoothMouseX, [-0.5, 0.5], [-18, 18])

  const outerRotation = useTransform(
    [baseAngle, scrollAngle, mouseSpin],
    (values: number[]) => {
      const [b, s, m] = values
      return prefersReducedMotion ? 0 : b + s + m
    }
  )
  const innerRotation = useTransform(
    [baseAngle, scrollAngle, mouseSpin],
    (values: number[]) => {
      const [b, s, m] = values
      return prefersReducedMotion ? 0 : -(b * 1.25 + s * 1.15 + m * 1.35)
    }
  )

  const counterOuter = useTransform(outerRotation, (deg) => -deg)
  const counterInner = useTransform(innerRotation, (deg) => -deg)

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(16, 185, 129, 0.09), transparent 75%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    spotX.set(relX)
    spotY.set(relY)
    normMouseX.set(relX / rect.width - 0.5)
    normMouseY.set(relY / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setIsStageHovered(false)
    setActiveItem(null)
    normMouseX.set(0)
    normMouseY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="flex flex-col gap-4 scroll-mt-12"
    >
      <SectionTitle
        index="03"
        title="Stack"
        count={resolvedStack.length}
        rightSlot={
          <div className="inline-flex items-center rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 p-0.5 text-xs font-mono select-none">
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              className={`px-2 py-1 rounded inline-flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === "orbit"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
              aria-pressed={viewMode === "orbit"}
            >
              <LuOrbit className="size-3.5" />
              <span>Orbit</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`px-2 py-1 rounded inline-flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
              aria-pressed={viewMode === "grid"}
            >
              <LuLayoutGrid className="size-3.5" />
              <span>Grid</span>
            </button>
          </div>
        }
      />

      {viewMode === "orbit" ? (
        <div
          ref={stageRef}
          onMouseEnter={() => setIsStageHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[330px] sm:h-[410px] rounded-xl border border-dashed border-black/15 dark:border-white/15 bg-zinc-50/60 dark:bg-zinc-950/40 flex items-center justify-center overflow-hidden"
        >
          {/* Cursor-following subtle glow */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          {/* 3D Tilting Orbital Stage */}
          <motion.div
            style={{
              transformPerspective: 900,
              rotateX: prefersReducedMotion ? 0 : tiltX,
              rotateY: prefersReducedMotion ? 0 : tiltY,
            }}
            className="relative size-[380px] scale-[0.68] min-[400px]:scale-[0.78] sm:scale-100 flex items-center justify-center shrink-0"
          >
            {/* Outer Dashed Ring + 17 Icons */}
            <motion.div
              style={{ rotate: outerRotation }}
              className="absolute size-[336px] rounded-full border border-dashed border-black/15 dark:border-white/15"
            >
              {outerRing.map((item, idx) => (
                <OrbitNode
                  key={item.id}
                  item={item}
                  index={idx}
                  total={outerRing.length}
                  radius={168}
                  counterRotation={counterOuter}
                  isActive={activeItem?.id === item.id}
                  onHoverStart={setActiveItem}
                  onHoverEnd={() => setActiveItem(null)}
                />
              ))}
            </motion.div>

            {/* Inner Dashed Ring + 8 Icons */}
            <motion.div
              style={{ rotate: innerRotation }}
              className="absolute size-[196px] rounded-full border border-dashed border-black/15 dark:border-white/15"
            >
              {innerRing.map((item, idx) => (
                <OrbitNode
                  key={item.id}
                  item={item}
                  index={idx}
                  total={innerRing.length}
                  radius={98}
                  counterRotation={counterInner}
                  isActive={activeItem?.id === item.id}
                  onHoverStart={setActiveItem}
                  onHoverEnd={() => setActiveItem(null)}
                />
              ))}
            </motion.div>

            {/* Center Core Readout */}
            <div className="relative z-10 size-[86px] rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 bg-white/95 dark:bg-mainBlack/95 shadow-sm flex flex-col items-center justify-center text-center px-2 select-none">
              <AnimatePresence mode="wait">
                {activeItem ? (
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.15 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="scale-[0.75] flex items-center justify-center">
                      {activeItem.renderIcon()}
                    </div>
                    <span className="text-[10px] font-mono font-medium text-zinc-800 dark:text-zinc-200 leading-tight line-clamp-1">
                      {activeItem.name}
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-core"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-base font-bold font-mono text-zinc-900 dark:text-white leading-none">
                      {resolvedStack.length}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
                      Tools
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <span className="pointer-events-none absolute bottom-2.5 right-3 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 select-none">
            Scroll or move cursor · Hover icon
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-y-5 gap-x-4 pt-1 items-center justify-items-start">
          {resolvedStack.map((item, idx) => (
            <InfoTip key={item.id} text={item.name}>
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.85, rotate: -14 }
                }
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.02, 0.4),
                  ease: "easeOut",
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.18, rotate: 10 }
                }
                className="flex items-center justify-center cursor-default"
                aria-label={item.name}
              >
                {item.renderIcon()}
              </motion.div>
            </InfoTip>
          ))}
        </div>
      )}
    </section>
  )
}

export default Skills
