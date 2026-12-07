"use client"
import React, { useState } from "react"
import { connectSection, profile } from "@/data/portfolio"
import { MdOutlineEmail } from "react-icons/md"
import { FaLinkedinIn } from "react-icons/fa6"
import { AiOutlineLoading3Quarters } from "react-icons/ai"
import { LuSend } from "react-icons/lu"
import CopyEmailButton from "../CopyEmailButton"
import toast from "react-hot-toast"

interface ContactApiResponse {
  ok: boolean
  configured?: boolean
  fallback?: string
  error?: string
}

const Connect: React.FC = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const openMailtoFallback = (
    trimmedName: string,
    trimmedEmail: string,
    trimmedMessage: string
  ) => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    )
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    toast.success(`Opening email client to send to ${profile.email}`)
  }

  const resetForm = () => {
    setName("")
    setEmail("")
    setMessage("")
    setWebsite("")
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      toast.error("Please enter a name between 2 and 100 characters.")
      return
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
      trimmedEmail.length > 254
    ) {
      toast.error("Please enter a valid email address.")
      return
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
      toast.error("Please enter a message between 10 and 3000 characters.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      })

      const data = (await response.json()) as ContactApiResponse

      if (data.fallback === "mailto") {
        openMailtoFallback(trimmedName, trimmedEmail, trimmedMessage)
        resetForm()
        return
      }

      if (!response.ok || !data.ok) {
        toast.error(
          data.error || "Unable to send message. Please email me directly."
        )
        return
      }

      toast.success("Message sent! I'll reply by email soon.")
      resetForm()
    } catch {
      openMailtoFallback(trimmedName, trimmedEmail, trimmedMessage)
      resetForm()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="connect"
      className="py-6 flex flex-col items-center gap-7 scroll-mt-12"
    >
      <div className="flex flex-col items-center text-center gap-3 max-w-lg">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{connectSection.eyebrow}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-zinc-900 dark:text-white">
          {connectSection.headlineLines[0]}
          <br />
          {connectSection.headlineLines[1]}
        </h2>

        <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md">
          {connectSection.subtext}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl flex flex-col gap-4"
      >
        {/* Honeypot field to catch automated spam bots */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              disabled={isSubmitting}
              required
              minLength={2}
              maxLength={100}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm font-mono text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-mainWhite dark:placeholder:text-zinc-600 dark:focus:border-zinc-600 disabled:opacity-60 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={isSubmitting}
              required
              maxLength={254}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm font-mono text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-mainWhite dark:placeholder:text-zinc-600 dark:focus:border-zinc-600 disabled:opacity-60 transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What would you like to talk about?"
            disabled={isSubmitting}
            required
            minLength={10}
            maxLength={3000}
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm font-mono text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-mainWhite dark:placeholder:text-zinc-600 dark:focus:border-zinc-600 disabled:opacity-60 transition-colors resize-y"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {connectSection.formNote}
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-3d-primary font-mono text-xs sm:text-sm font-medium px-4 py-2.5 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-mainBlack dark:hover:bg-zinc-200 disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer select-none shrink-0"
          >
            {isSubmitting ? (
              <>
                <AiOutlineLoading3Quarters className="size-3.5 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <LuSend className="size-3.5" />
                <span>Send message</span>
              </>
            )}
          </button>
        </div>
      </form>

      <div className="pt-2 flex flex-col items-center gap-3 w-full">
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {connectSection.directLabel}
        </span>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={profile.emailLink}
            className="btn-3d-primary font-mono text-xs sm:text-sm font-medium px-4 py-2 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-mainBlack dark:hover:bg-zinc-200 inline-flex items-center gap-2 select-none"
          >
            <MdOutlineEmail className="text-base" />
            <span>{profile.email}</span>
          </a>

          <CopyEmailButton
            label="Copy"
            className="btn-3d-outline font-mono text-xs sm:text-sm px-3.5 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:bg-zinc-900 dark:text-zinc-300 inline-flex items-center gap-1.5 select-none cursor-pointer"
          />

          <a
            href={connectSection.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-outline font-mono text-xs sm:text-sm px-4 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:bg-zinc-900 dark:text-zinc-300 inline-flex items-center gap-2 select-none"
          >
            <FaLinkedinIn className="text-sm" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Connect
