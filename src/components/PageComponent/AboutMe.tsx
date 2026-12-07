import SectionTitle from "../SectionTitle"
import CopyEmailButton from "../CopyEmailButton"
import { codingProfiles, profile, socialLinks } from "@/data/portfolio"
import { MdOutlineEmail } from "react-icons/md"
import { LuArrowUpRight } from "react-icons/lu"

const AboutMe = () => {
  return (
    <section id="about" className="flex flex-col gap-3 scroll-mt-12">
      <SectionTitle index="01" title="About Me" />
      <div className="flex flex-col gap-2 opacity-90">
        {profile.about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="pt-1 flex flex-wrap items-center gap-2">
        <a
          href={profile.emailLink}
          className="btn-3d-outline inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-sm font-medium bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-mainWhite"
        >
          <MdOutlineEmail className="text-base" />
          <span>Send an email</span>
        </a>
        <CopyEmailButton className="btn-3d-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-950/60 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-300 cursor-pointer select-none" />
      </div>

      <div className="pt-1 flex flex-col gap-2">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Here are my{" "}
          <span className="font-semibold text-zinc-900 dark:text-mainWhite">
            socials
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.link}
              target={link.link.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.link.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="btn-3d-outline inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-medium bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-800 dark:bg-zinc-900/90 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-zinc-200 select-none"
            >
              <link.icon className="text-sm" />
              <span>{link.name}</span>
            </a>
          ))}

          {codingProfiles.map((cp) =>
            cp.url ? (
              <a
                key={`cp-${cp.id}`}
                href={cp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-outline inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-medium bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-800 dark:bg-zinc-900/90 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-zinc-200 select-none"
              >
                <cp.icon className="text-sm" />
                <span>{cp.name}</span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  · {cp.stats}
                </span>
                <LuArrowUpRight className="size-3.5 text-zinc-500 dark:text-zinc-400" />
              </a>
            ) : (
              <span
                key={`cp-${cp.id}`}
                title="Add your profile URL in src/data/portfolio.json to enable link"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-medium bg-white border border-zinc-300 text-zinc-800 dark:bg-zinc-900/90 dark:border-zinc-800 dark:text-zinc-200 select-none"
              >
                <cp.icon className="text-sm" />
                <span>{cp.name}</span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  · {cp.stats}
                </span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default AboutMe
