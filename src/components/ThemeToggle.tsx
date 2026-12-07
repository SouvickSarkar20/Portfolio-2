"use client"
import React, { useEffect, useState } from "react"
import { LuMoon, LuSun } from "react-icons/lu"
import { InfoTip } from "./InfoTip"

type Theme = "dark" | "light"

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>("dark")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark")
    setTheme(isDark ? "dark" : "light")
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark"
    setTheme(nextTheme)
    document.documentElement.classList.toggle("dark", nextTheme === "dark")
    localStorage.setItem("theme", nextTheme)
  }

  const label = theme === "dark" ? "Light mode" : "Dark mode"

  return (
    <InfoTip text={mounted ? label : "Toggle theme"} align="right">
      <button
        type="button"
        onClick={toggleTheme}
        className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-mainWhite dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-800 transition-colors duration-100"
        aria-label={label}
      >
        {mounted && theme === "light" ? (
          <LuMoon className="size-4" />
        ) : (
          <LuSun className="size-4" />
        )}
      </button>
    </InfoTip>
  )
}

export default ThemeToggle
