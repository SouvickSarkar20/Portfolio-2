"use client"
import React, { useEffect, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"

interface TapPulse {
  id: number
  x: number
  y: number
}

const ORB_SIZE = 440
const HALF_ORB = ORB_SIZE / 2

const CursorGlow: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(false)
  const [taps, setTaps] = useState<TapPulse[]>([])

  const rawX = useMotionValue(-ORB_SIZE)
  const rawY = useMotionValue(-ORB_SIZE)

  const x = useSpring(rawX, { stiffness: 260, damping: 30, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 260, damping: 30, mass: 0.45 })

  useEffect(() => {
    if (prefersReducedMotion) return

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      rawX.set(e.clientX - HALF_ORB)
      rawY.set(e.clientY - HALF_ORB)
      setIsVisible(true)
    }

    const handlePointerDown = (e: PointerEvent) => {
      rawX.set(e.clientX - HALF_ORB)
      rawY.set(e.clientY - HALF_ORB)
      if (e.pointerType !== "touch") {
        setIsVisible(true)
      }

      const id = Date.now() + Math.random()
      setTaps((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => {
        setTaps((prev) => prev.filter((item) => item.id !== id))
      }, 550)
    }

    const handleLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("pointerdown", handlePointerDown, { passive: true })
    document.addEventListener("mouseleave", handleLeave)
    window.addEventListener("blur", handleLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("mouseleave", handleLeave)
      window.removeEventListener("blur", handleLeave)
    }
  }, [prefersReducedMotion, rawX, rawY])

  if (prefersReducedMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {/* Continuous cursor-following ambient light */}
      <motion.div
        style={{ x, y }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="w-[440px] h-[440px] rounded-full will-change-transform"
      >
        <div
          className="w-full h-full rounded-full dark:hidden"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, rgba(56, 189, 248, 0.025) 38%, transparent 70%)",
          }}
        />
        <div
          className="hidden dark:block w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.065) 0%, rgba(56, 189, 248, 0.03) 38%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Tactile click/touch light pulse */}
      <AnimatePresence>
        {taps.map((tap) => (
          <motion.div
            key={tap.id}
            initial={{ opacity: 0.35, scale: 0.25 }}
            animate={{ opacity: 0, scale: 1.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              left: tap.x - 90,
              top: tap.y - 90,
              background:
                "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 70%)",
            }}
            className="fixed w-[180px] h-[180px] rounded-full pointer-events-none"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default CursorGlow
