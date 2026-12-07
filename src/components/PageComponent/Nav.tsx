"use client"
import { motion } from "motion/react"
import { navLinks } from "@/data/portfolio"
import { InfoTipNav } from "../InfoTipNav"

const Nav = () => {
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed bottom-6 left-0 right-0 flex justify-center items-center pointer-events-none z-40"
    >
      <div className="pointer-events-auto bg-white/95 backdrop-blur-sm border border-zinc-300 dark:bg-mainBlack/95 dark:border-zinc-700 px-3.5 py-2 rounded-xl flex items-center gap-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        {navLinks.map((nav) => (
          <InfoTipNav key={nav.id} text={nav.name}>
            <motion.a
              href={nav.link}
              target={nav.external ? "_blank" : undefined}
              rel={nav.external ? "noopener noreferrer" : undefined}
              whileHover={{ y: -4, scale: 1.18 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="text-zinc-600 hover:text-zinc-950 dark:text-mainWhite/80 dark:hover:text-white transition-colors duration-100 text-lg flex items-center"
              aria-label={nav.name}
            >
              <nav.icon />
            </motion.a>
          </InfoTipNav>
        ))}
      </div>
    </nav>
  )
}

export default Nav
