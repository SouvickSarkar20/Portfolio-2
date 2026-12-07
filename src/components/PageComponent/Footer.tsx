import { profile, socialLinks } from "@/data/portfolio"

const Footer = () => {
  return (
    <footer className="pb-16 md:pb-14">
      <div className="flex flex-col gap-2.5 items-center">
        <div className="flex flex-wrap gap-4 items-center md:text-base text-sm">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              className="select-none md:text-base text-xl hover:opacity-75 flex gap-1.5 items-center transition duration-100"
              target={link.link.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.link.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              href={link.link}
            >
              <link.icon />
              <span className="hidden md:block">{link.name}</span>
            </a>
          ))}
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
