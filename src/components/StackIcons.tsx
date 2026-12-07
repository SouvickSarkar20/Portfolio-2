import React from "react"

export interface StackItem {
  id: string
  name: string
  renderIcon: () => React.ReactNode
}

export const stackItems: StackItem[] = [
  {
    id: "python",
    name: "Python",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M15.88 3C10.9 3 11.2 5.15 11.2 5.15l.01 2.23h4.76v.67H9.32S6 7.67 6 12.66c0 4.98 2.9 4.8 2.9 4.8h1.73v-2.31s-.09-2.9 2.85-2.9h4.91s2.76.04 2.76-2.67V5.8S21.57 3 15.88 3Zm-2.73 1.61a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
        />
        <path
          fill="#FFD43B"
          d="M16.12 29c4.98 0 4.68-2.15 4.68-2.15l-.01-2.23h-4.76v-.67h6.65S26 24.33 26 19.34c0-4.98-2.9-4.8-2.9-4.8h-1.73v2.31s.09 2.9-2.85 2.9h-4.91s-2.76-.04-2.76 2.67v3.78S10.43 29 16.12 29Zm2.73-1.61a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
        />
      </svg>
    ),
  },
  {
    id: "go",
    name: "Go",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <ellipse cx="11" cy="8.5" rx="2.8" ry="2.4" fill="#4DD0E1" />
        <ellipse cx="21" cy="8.5" rx="2.8" ry="2.4" fill="#4DD0E1" />
        <ellipse cx="11" cy="8.5" rx="1.4" ry="1.2" fill="#1E293B" />
        <ellipse cx="21" cy="8.5" rx="1.4" ry="1.2" fill="#1E293B" />
        <path
          fill="#4DD0E1"
          d="M8.5 15.5c0-4.8 3.3-8 7.5-8s7.5 3.2 7.5 8v8.2c0 2.5-2.2 4.3-7.5 4.3s-7.5-1.8-7.5-4.3v-8.2Z"
        />
        <circle cx="13" cy="13" r="2.7" fill="#FFFFFF" />
        <circle cx="19" cy="13" r="2.7" fill="#FFFFFF" />
        <circle cx="13.5" cy="13" r="1.2" fill="#0F172A" />
        <circle cx="18.5" cy="13" r="1.2" fill="#0F172A" />
        <ellipse cx="16" cy="16.2" rx="2" ry="1.3" fill="#E0C3A4" />
        <ellipse cx="16" cy="15.5" rx="1.1" ry=".75" fill="#1E293B" />
        <rect x="14.7" y="16.8" width="1.2" height="1.8" rx=".4" fill="#FFFFFF" />
        <rect x="16.1" y="16.8" width="1.2" height="1.8" rx=".4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="3" fill="#3178C6" />
        <path
          fill="#FFFFFF"
          d="M17.2 15.6h-3.1v10.2h-2.5V15.6H8.5v-2.1h8.7v2.1Zm2.3 9.7v-2.4c.7.4 1.6.7 2.5.7 1.1 0 1.6-.4 1.6-1.1 0-.6-.5-1-1.8-1.5-1.8-.7-2.7-1.6-2.7-3.2 0-1.9 1.4-3.1 3.7-3.1 1 0 1.9.2 2.6.5v2.3c-.6-.3-1.4-.5-2.3-.5-1 0-1.5.4-1.5 1s.4.9 1.6 1.4c1.9.8 2.9 1.6 2.9 3.3 0 2-1.4 3.3-3.9 3.3-1.1 0-2.1-.2-2.7-.7Z"
        />
      </svg>
    ),
  },
  {
    id: "javascript",
    name: "JavaScript",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="3" fill="#F7DF1E" />
        <path
          fill="#111111"
          d="M17.5 22.8c0 2.3-1.3 3.5-3.4 3.5-1.4 0-2.4-.6-3-1.5l1.8-1.1c.3.6.7.9 1.2.9.6 0 1-.3 1-1.3v-6.9h2.4v6.4Zm2.2.8 1.9-1.1c.5.8 1.2 1.4 2.4 1.4 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.8 1.4-3.2 3.6-3.2 1.6 0 2.7.5 3.5 1.9l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.5-1.2 1 0 .7.5 1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.5-4.1 3.5-2.3 0-3.8-1.1-4.4-2.6Z"
        />
      </svg>
    ),
  },
  {
    id: "cpp",
    name: "C++",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#00599C"
          d="m16 2.5 11.7 6.75v13.5L16 29.5 4.3 22.75V9.25L16 2.5Z"
        />
        <path
          fill="#004482"
          d="M27.7 22.75V9.25L16 16l11.7 6.75Zm-11.7 6.75 11.7-6.75L16 16v13.5Z"
        />
        <path
          fill="#659AD2"
          d="M4.3 22.75 16 16 4.3 9.25v13.5Zm11.7-20.25L4.3 9.25 16 16V2.5Z"
        />
        <circle cx="14.5" cy="16" r="6.2" fill="#FFFFFF" />
        <circle cx="14.5" cy="16" r="3.4" fill="#00599C" />
        <path fill="#004482" d="M15.8 14.3h5v3.4h-5z" />
        <path
          fill="#FFFFFF"
          d="M19.5 14.3h1.1v1.2h1.2v1h-1.2v1.2h-1.1v-1.2h-1.2v-1h1.2v-1.2Zm3.8 0h1.1v1.2h1.2v1h-1.2v1.2h-1.1v-1.2h-1.2v-1h1.2v-1.2Z"
        />
      </svg>
    ),
  },
  {
    id: "bash",
    name: "Bash",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#293138"
          stroke="#4B5563"
          strokeWidth="1"
          d="m16 3 11 6.3v13.4L16 29 5 22.7V9.3L16 3Z"
        />
        <path
          fill="#4EAA25"
          d="M17.7 15.8c.7 0 1.2.3 1.5.7l-.7.5c-.2-.2-.5-.4-.9-.4-.4 0-.7.2-.7.4 0 .3.3.4.9.6.9.2 1.5.6 1.5 1.4 0 .8-.6 1.3-1.4 1.5v.8h-.8v-.8c-.8-.1-1.4-.4-1.8-.9l.7-.6c.3.4.7.6 1.2.6.5 0 .8-.2.8-.5s-.3-.4-1-.6c-.8-.2-1.4-.6-1.4-1.4 0-.7.5-1.2 1.3-1.3v-.8h.8v.8Zm2.8 4.4h3v.8h-3v-.8Z"
        />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#539E43"
          d="m16 3 11.2 6.5v13L16 29 4.8 22.5v-13L16 3Z"
        />
        <path
          fill="#6CC04A"
          d="M16 3v26l11.2-6.5v-13L16 3Z"
          opacity="0.35"
        />
      </svg>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <circle
          cx="16"
          cy="16"
          r="13"
          className="fill-zinc-900 dark:fill-white"
        />
        <path
          className="fill-white dark:fill-[#0e0e0e]"
          d="M11.6 10.5h1.9l9.7 13.7a12.8 12.8 0 0 1-1.9 1.2L13.5 14v7.5h-1.9v-11Zm7.5 0H21v7.6l-1.9-2.6v-5Z"
        />
      </svg>
    ),
  },
  {
    id: "fastapi",
    name: "FastAPI",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#009688" />
        <path
          fill="#FFFFFF"
          d="M16.9 7.8 9.8 17.5h5.4l-.9 6.7 7.9-9.9h-5.4l.1-6.5Z"
        />
      </svg>
    ),
  },
  {
    id: "blockchain",
    name: "Blockchain",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#4682B4" />
        <g fill="none" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round">
          <path d="m16 7.5 3.6 2v4l-3.6 2-3.6-2v-4l3.6-2Z" />
          <path d="M12.4 9.5 16 11.5l3.6-2M16 11.5v4" />
          <path d="m10.8 16.7 3.6 2v4l-3.6 2-3.6-2v-4l3.6-2Z" />
          <path d="M7.2 18.7 10.8 20.7l3.6-2M10.8 20.7v4" />
          <path d="m21.2 16.7 3.6 2v4l-3.6 2-3.6-2v-4l3.6-2Z" />
          <path d="M17.6 18.7 21.2 20.7l3.6-2M21.2 20.7v4" />
        </g>
      </svg>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#336791"
          stroke="#CBD5E1"
          strokeWidth="0.9"
          d="M21.7 7.1c-1.8-1.4-4-1.7-5.7-.9-1.7-.8-3.9-.5-5.7.9-2.7 2.1-3.4 6.2-1.8 9.6 1 2.2 2.7 3.4 3.6 3.8v4.6c0 1.4 1 2.4 2.3 2.4 1.1 0 1.9-.6 2.1-1.6l.4-2.3c.7.1 1.4 0 2-.3l.5 2.7c.2 1 .9 1.6 1.9 1.6 1.1 0 1.9-.9 1.9-2.1v-5.7c1.4-1.4 2.4-3.7 2.4-6.1 0-3-1.4-5.4-3.9-6.6Z"
        />
        <circle cx="13.4" cy="12.2" r="1" fill="#FFFFFF" />
        <circle cx="18.6" cy="12.2" r="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "mongodb",
    name: "MongoDB",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#47A248"
          d="M16 3.2c.4 1.6 5.5 6.4 5.5 13.3 0 5.4-3.1 8.9-4.7 10.2l-.8 2.1-.8-2.1c-1.6-1.3-4.7-4.8-4.7-10.2C10.5 9.6 15.6 4.8 16 3.2Z"
        />
        <path
          fill="#6AC26B"
          d="M16 3.2v23.5c1.6-1.3 4.7-4.8 4.7-10.2C20.7 9.6 16.4 4.8 16 3.2Z"
          opacity="0.45"
        />
      </svg>
    ),
  },
  {
    id: "mysql",
    name: "MySQL",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="none"
          stroke="#00758F"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.5 22.5c2.2-1 4-3.2 4.6-6.2.5-2.6 2.1-5.8 5.2-7.5 1.8-1 4.1-1.2 5.4-.1-1.3.5-2.1 1.4-2.3 2.5 2 .6 3.7 2.2 4.1 4.3-1.4-.7-3-.8-4.3-.2-1.4.7-2.4 2.1-2.5 3.9-.2 2.4-1.5 4.2-3.4 5.3m6.2-10.2h.1"
        />
      </svg>
    ),
  },
  {
    id: "aws",
    name: "AWS",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <text
          x="16"
          y="17"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          className="fill-zinc-900 dark:fill-white"
          fontFamily="sans-serif"
        >
          AWS
        </text>
        <path
          fill="none"
          stroke="#FF9900"
          strokeWidth="2"
          strokeLinecap="round"
          d="M6.5 21.5c5.8 3.6 13.2 3.6 19 0"
        />
        <path
          fill="#FF9900"
          d="m24.6 19.6 2.6.3-.8 2.5-1.8-2.8Z"
        />
      </svg>
    ),
  },
  {
    id: "gcp",
    name: "Google Cloud",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#EA4335"
          d="M19.8 11.1a6.4 6.4 0 0 0-9.6 1.1l2.8 2.8a2.7 2.7 0 0 1 4-.5l2.8-3.4Z"
        />
        <path
          fill="#4285F4"
          d="M23.9 14.5a5.5 5.5 0 0 0-4.1-3.4l-2.8 3.4a2.7 2.7 0 0 1 1.3 2.3v.7h3.2a2.5 2.5 0 0 1 0 5h-5.5v3.8h5.5a6.3 6.3 0 0 0 2.4-11.8Z"
        />
        <path
          fill="#34A853"
          d="M10.8 26.3H16v-3.8h-5.2a2.7 2.7 0 0 1-1.9-.8l-2.8 2.8a6.4 6.4 0 0 0 4.7 1.8Z"
        />
        <path
          fill="#FBBC05"
          d="M10.2 12.2A6.4 6.4 0 0 0 6.1 24.5l2.8-2.8a2.7 2.7 0 0 1 4.1-3.7V15l-2.8-2.8Z"
        />
      </svg>
    ),
  },
  {
    id: "docker",
    name: "Docker",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <g fill="#2496ED">
          <rect x="13" y="7" width="3" height="2.7" rx=".3" />
          <rect x="13" y="10.4" width="3" height="2.7" rx=".3" />
          <rect x="16.7" y="10.4" width="3" height="2.7" rx=".3" />
          <rect x="9.3" y="10.4" width="3" height="2.7" rx=".3" />
          <rect x="5.6" y="14" width="3" height="2.7" rx=".3" />
          <rect x="9.3" y="14" width="3" height="2.7" rx=".3" />
          <rect x="13" y="14" width="3" height="2.7" rx=".3" />
          <rect x="16.7" y="14" width="3" height="2.7" rx=".3" />
          <rect x="20.4" y="14" width="3" height="2.7" rx=".3" />
          <path d="M28.4 16.5c-.7-.5-2.2-.6-3.2-.3-.2-1.1-.9-2.1-1.9-2.7l-.4-.3-.3.4c-.6.8-.8 2.1-.3 3.1.2.4.5.7.8.9-.6.3-1.4.4-2.1.4H4.2l-.1.6c-.2 2.2.3 4.4 1.6 6.1 1.6 2 4 3 7.2 3 6.8 0 11.9-3.1 14.3-8.8.9 0 2.9 0 3.9-1.9l.2-.4-.9-.1Z" />
        </g>
      </svg>
    ),
  },
  {
    id: "nginx",
    name: "Nginx",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <text
          x="16"
          y="18.5"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="800"
          fill="#009639"
          letterSpacing="0.4"
          fontFamily="sans-serif"
        >
          NGINX
        </text>
      </svg>
    ),
  },
  {
    id: "security",
    name: "Security / Auth",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <circle
          cx="16"
          cy="16"
          r="10.5"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="1.5"
        />
        <circle cx="24" cy="9" r="1.8" fill="#0EA5E9" />
        <circle cx="8" cy="23" r="1.8" fill="#0EA5E9" />
        <rect
          x="11.5"
          y="14.5"
          width="9"
          height="7"
          rx="1.5"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="1.5"
        />
        <path
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="1.5"
          d="M13.5 14.5v-2a2.5 2.5 0 0 1 5 0v2"
        />
        <circle cx="16" cy="18" r="1" fill="#0EA5E9" />
      </svg>
    ),
  },
  {
    id: "sentry",
    name: "Sentry",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#6C5FC7"
          d="M17.3 5.5a1.5 1.5 0 0 0-2.6 0L4.8 22.6a1.5 1.5 0 0 0 1.3 2.2h3.5v-2.2H7.2l8.8-15.2 6.8 11.7h-2.2v2.2h4.4a1.5 1.5 0 0 0 1.3-2.2L17.3 5.5Z"
        />
        <path
          fill="#4A3F93"
          d="M13 15.6c2.6 1.5 4.2 4.2 4.3 7.2v2H15v-2c-.1-2.1-1.2-4-3.1-5.1l1.1-2.1Zm-2.5 4.3c1 .7 1.6 1.8 1.6 3v1.9H9.8v-1.9c0-.5-.2-1-.6-1.3l1.3-1.7Z"
        />
      </svg>
    ),
  },
  {
    id: "grafana",
    name: "Grafana",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#F46800"
          d="M27.3 14.2c-.3-1.4-1.3-2.2-1.3-2.2s.3-1.6-.6-2.9c-.9-1.2-2.6-1.2-2.6-1.2s-.6-1.6-2-2.2c-1.4-.6-2.8.3-2.8.3S16.8 4.6 15.3 4.8c-1.5.2-2.3 1.7-2.3 1.7s-1.6-.5-2.8.4c-1.2.9-1.1 2.6-1.1 2.6s-1.6.7-2.1 2.1c-.5 1.4.4 2.8.4 2.8s-1.1 1.3-.8 2.8c.3 1.5 1.8 2.2 1.8 2.2s-.4 1.6.6 2.8c1 1.2 2.7.9 2.7.9s.8 1.6 2.2 2c1.4.4 2.7-.6 2.7-.6s1.4 1.1 2.9.7c1.5-.4 2-2 2-2s1.6.2 2.7-.8c1.1-1 .7-2.7.7-2.7s1.5-.9 1.8-2.4c.3-1.5-.7-2.7-.7-2.7s1.1-1.4.8-2.4Z"
        />
        <circle cx="16" cy="16" r="5.5" fill="#F5B727" />
        <path
          fill="#FFF3D6"
          d="M16 12.2a3.8 3.8 0 1 0 3.6 4.9h-1.8a2 2 0 1 1-1.8-2.9v-2Z"
        />
      </svg>
    ),
  },
  {
    id: "git",
    name: "Git",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#F05032"
          d="M28.2 14.7 17.3 3.8a1.8 1.8 0 0 0-2.6 0l-2.3 2.3 2.9 2.9a2.2 2.2 0 0 1 2.8 2.8l2.8 2.8a2.2 2.2 0 1 1-1.3 1.3l-2.6-2.6v6.8a2.2 2.2 0 1 1-1.8-.1v-6.9a2.2 2.2 0 0 1-1.2-2.9L11.1 7.4l-7.3 7.3a1.8 1.8 0 0 0 0 2.6l10.9 10.9a1.8 1.8 0 0 0 2.6 0l10.9-10.9a1.8 1.8 0 0 0 0-2.6Z"
        />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          className="fill-zinc-900 dark:fill-white"
          d="M16 3.5A12.5 12.5 0 0 0 12 27.9c.6.1.9-.3.9-.6v-2.1c-3.5.8-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.5 1.3a12 12 0 0 1 6.3 0c2.4-1.6 3.5-1.3 3.5-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.9.6A12.5 12.5 0 0 0 16 3.5Z"
        />
      </svg>
    ),
  },
  {
    id: "postman",
    name: "Postman",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#FF6C37" />
        <path
          fill="#FFFFFF"
          d="m21.3 10.6-7.7 7.7 1.7 1.7 7.7-7.7-1.7-1.7Zm-9.4 9.5 1.7 1.7-2.6 1 .9-2.7Zm9.5-10.7a1.3 1.3 0 0 1 1.8 1.8l-.7.7-1.8-1.8.7-.7Z"
        />
      </svg>
    ),
  },
  {
    id: "jira",
    name: "Jira",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#2684FF"
          d="M26.5 6H15.2a4.8 4.8 0 0 0 4.8 4.8h2v1.9a4.8 4.8 0 0 0 4.8 4.8V6.3c0-.2-.1-.3-.3-.3Z"
        />
        <path
          fill="#0052CC"
          d="M21 11.5H9.7a4.8 4.8 0 0 0 4.8 4.8h2v1.9a4.8 4.8 0 0 0 4.8 4.8V11.8c0-.2-.1-.3-.3-.3Z"
        />
        <path
          fill="#2684FF"
          d="M15.5 17H4.2A4.8 4.8 0 0 0 9 21.8h2v1.9a4.8 4.8 0 0 0 4.8 4.8V17.3c0-.2-.1-.3-.3-.3Z"
        />
      </svg>
    ),
  },
  {
    id: "bitbucket",
    name: "Bitbucket",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          fill="#2684FF"
          d="M5.4 6A1 1 0 0 0 4.4 7.2l3.1 18a1.4 1.4 0 0 0 1.4 1.2h14.5a1 1 0 0 0 1-.8l3.2-18.4A1 1 0 0 0 26.6 6H5.4Zm13.1 13.3h-5l-1.3-6.6h7.6l-1.3 6.6Z"
        />
        <path
          fill="#0052CC"
          d="M26.6 12.7h-6.8l-1.3 6.6h-5l-4.2 6.8a1.4 1.4 0 0 0 .9.3h13.2a1 1 0 0 0 1-.8l2.2-12.9Z"
        />
      </svg>
    ),
  },
]
