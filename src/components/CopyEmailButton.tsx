"use client"
import React, { useState } from "react"
import { LuCheck, LuCopy } from "react-icons/lu"
import toast from "react-hot-toast"
import { profile } from "@/data/portfolio"

interface CopyEmailButtonProps {
  className?: string
  label?: string
}

const CopyEmailButton: React.FC<CopyEmailButtonProps> = ({
  className = "",
  label = "Copy email",
}) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      toast.success("Email copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Unable to copy email")
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${profile.email}`}
      className={
        className ||
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-950/60 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-300 transition-colors duration-100 cursor-pointer select-none"
      }
    >
      {copied ? (
        <>
          <LuCheck className="size-3.5 text-emerald-500" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <LuCopy className="size-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}

export default CopyEmailButton
