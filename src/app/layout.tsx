import type { Metadata } from "next"
import localFont from "next/font/local"
import "../styles/globals.css"
import { Toaster } from "react-hot-toast"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
})

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Souvick Sarkar - Portfolio",
    template: "%s | Souvick Sarkar",
  },
  description:
    "Portfolio of Souvick Sarkar - Full-Stack & Backend Developer specializing in Python, Go, TypeScript, Next.js, distributed systems, and cloud infrastructure.",
  keywords: [
    "Souvick Sarkar",
    "Portfolio",
    "Full Stack Developer",
    "Backend Developer",
    "Cloud Engineer",
    "Python",
    "Go",
    "TypeScript",
    "Next.js",
  ],
  authors: [{ name: "Souvick Sarkar" }],
  creator: "Souvick Sarkar",
  openGraph: {
    title: "Souvick Sarkar - Portfolio",
    description:
      "Portfolio of Souvick Sarkar - Full-Stack & Backend Developer building scalable backend systems, AI agents, and cloud-native web apps.",
    url: siteUrl,
    siteName: "Souvick Sarkar",
    locale: "en-IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Souvick Sarkar - Portfolio",
    description:
      "Full-Stack & Backend Developer building scalable backend systems, AI agents, and cloud infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Toaster
          toastOptions={{
            className:
              "!bg-white !text-zinc-900 !border !border-zinc-300 dark:!bg-zinc-900 dark:!text-mainWhite dark:!border-zinc-700",
          }}
        />
        {children}
      </body>
    </html>
  )
}
