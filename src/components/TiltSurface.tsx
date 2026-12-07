"use client"
import React, { useRef } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

interface TiltSurfaceProps {
  children: React.ReactNode
  maxTilt?: number
  perspective?: number
  scaleOnHover?: number
  glare?: boolean
  className?: string
}

const TiltSurface: React.FC<TiltSurfaceProps> = ({
  children,
  maxTilt = 8,
  perspective = 900,
  scaleOnHover = 1.02,
  glare = false,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)
  const glareOpacity = useMotionValue(0)

  const smoothX = useSpring(normX, { stiffness: 200, damping: 22 })
  const smoothY = useSpring(normY, { stiffness: 200, damping: 22 })
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 200,
    damping: 25,
  })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt])

  const glareBackground = useMotionTemplate`radial-gradient(180px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16), transparent 72%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    normX.set(px - 0.5)
    normY.set(py - 0.5)
    glareX.set(px * 100)
    glareY.set(py * 100)
    glareOpacity.set(1)
  }

  const handleMouseLeave = () => {
    normX.set(0)
    normY.set(0)
    glareOpacity.set(0)
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: scaleOnHover }}
      style={{
        transformPerspective: perspective,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: smoothGlareOpacity,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
        />
      )}
    </motion.div>
  )
}

export default TiltSurface
