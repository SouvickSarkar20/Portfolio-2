import type { IconType } from "react-icons"
import { FaFilePdf, FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { GoBriefcase, GoHome, GoMail, GoProject } from "react-icons/go"
import { MdOutlineEmail } from "react-icons/md"
import { SiGeeksforgeeks, SiLeetcode } from "react-icons/si"
import portfolioJson from "./portfolio.json"

export interface SocialLinkItem {
  id: number
  name: string
  link: string
  icon: IconType
}

export interface CodingProfileItem {
  id: number
  name: string
  stats: string
  url: string
  icon: IconType
}

export interface ExperienceItem {
  id: number
  company: string
  initials: string
  logoBase: string
  role: string
  period: string
  location?: string
  current: boolean
  highlights: string[]
}

export interface StackEntry {
  id: string
  name: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectItem {
  id: number
  img?: string
  title: string
  subtitle: string
  roleMeta: string
  year: string
  status: boolean
  statusLabel?: string
  content: string
  metrics: ProjectMetric[]
  highlights: string[]
  url?: string
  github?: string
  skill: string[]
}

export interface EducationItem {
  id: number
  institution: string
  degree: string
  score: string
  location: string
  period: string
}

export interface AchievementItem {
  id: number
  title: string
  subtitle: string
  year?: string
  description: string
}

export interface NavItem {
  id: number
  name: string
  link: string
  icon: IconType
  external?: boolean
}

const iconMap: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: MdOutlineEmail,
  leetcode: SiLeetcode,
  gfg: SiGeeksforgeeks,
  home: GoHome,
  briefcase: GoBriefcase,
  project: GoProject,
  pdf: FaFilePdf,
  mail: GoMail,
}

export const profile = portfolioJson.profile

export const socialLinks: SocialLinkItem[] = portfolioJson.socialLinks.map(
  (item) => ({
    id: item.id,
    name: item.name,
    link: item.link,
    icon: iconMap[item.iconKey] ?? MdOutlineEmail,
  })
)

export const codingProfiles: CodingProfileItem[] =
  portfolioJson.codingProfiles.map((item) => ({
    id: item.id,
    name: item.name,
    stats: item.stats,
    url: item.url,
    icon: iconMap[item.iconKey] ?? SiLeetcode,
  }))

export const experiences: ExperienceItem[] = portfolioJson.experiences

export const stackEntries: StackEntry[] = portfolioJson.stack

export const projects: ProjectItem[] = portfolioJson.projects

export const education: EducationItem[] = portfolioJson.education

export const achievements: AchievementItem[] = portfolioJson.achievements

export const resumeSection = portfolioJson.resumeSection

export const connectSection = portfolioJson.connectSection

export const navLinks: NavItem[] = portfolioJson.navLinks.map((item) => ({
  id: item.id,
  name: item.name,
  link: item.link,
  icon: iconMap[item.iconKey] ?? GoHome,
  external: item.external,
}))
