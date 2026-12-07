import { NextRequest, NextResponse } from "next/server"
import { profile } from "@/data/portfolio"

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_MAX_KEYS = 500
const rateLimitStore = new Map<string, number[]>()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim()
  }
  return request.headers.get("x-real-ip")?.trim() || "local"
}

function pruneRateLimitStore(cutoff: number): void {
  for (const [key, entries] of rateLimitStore.entries()) {
    const active = entries.filter((ts) => ts > cutoff)
    if (active.length === 0) {
      rateLimitStore.delete(key)
    } else if (active.length !== entries.length) {
      rateLimitStore.set(key, active)
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const cutoff = now - RATE_LIMIT_WINDOW_MS

  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    pruneRateLimitStore(cutoff)
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > cutoff)

  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps)
    return true
  }

  timestamps.push(now)
  rateLimitStore.set(ip, timestamps)
  return false
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    )
  }

  const website =
    typeof body.website === "string" ? body.website.trim() : ""
  if (website.length > 0) {
    // Honeypot triggered: silently accept without dispatching email
    return NextResponse.json({ ok: true })
  }

  const name = typeof body.name === "string" ? body.name.trim() : ""
  const email = typeof body.email === "string" ? body.email.trim() : ""
  const message = typeof body.message === "string" ? body.message.trim() : ""

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter a name between 2 and 100 characters." },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    )
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a message between 10 and 3000 characters.",
      },
      { status: 400 }
    )
  }

  const ip = getClientIp(request)
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent. Please wait 15 minutes or email directly.",
      },
      { status: 429 }
    )
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      configured: false,
      fallback: "mailto",
    })
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>"

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; line-height: 1.6; color: #18181b;">
            <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    })

    const resendData = (await resendResponse.json()) as {
      id?: string
      message?: string
    }

    if (!resendResponse.ok) {
      console.error("Resend API error:", resendResponse.status, resendData)
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver message right now. Please email me directly below.",
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true, id: resendData.id })
  } catch (err) {
    console.error("Contact route error:", err)
    return NextResponse.json(
      {
        ok: false,
        error: "Network error sending message. Please email me directly below.",
      },
      { status: 502 }
    )
  }
}
