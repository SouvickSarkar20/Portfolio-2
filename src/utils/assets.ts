import fs from "fs"
import path from "path"
import { experiences, projects, profile } from "@/data/portfolio"

export interface ResolvedAssets {
  profileImage: string | null
  resumePath: string | null
  resumeFileName: string
  projectImages: Record<number, string>
  companyLogos: Record<number, string>
}

const MEDIA_EXTENSIONS = new Set([".png", ".svg", ".jpg", ".jpeg", ".webp"])

function normalizeName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "")
}

function publicFileExists(publicUrlPath: string): boolean {
  const relativePath = publicUrlPath.replace(/^\/+/, "")
  const fullPath = path.join(process.cwd(), "public", relativePath)
  return fs.existsSync(fullPath)
}

function findMediaInDir(
  publicSubdir: string,
  targetStem: string
): string | null {
  const dirPath = path.join(process.cwd(), "public", publicSubdir)
  if (!fs.existsSync(dirPath)) return null

  const normalizedTarget = normalizeName(targetStem)
  const files = fs.readdirSync(dirPath)

  const matched = files.find((file) => {
    const parsed = path.parse(file)
    return (
      MEDIA_EXTENSIONS.has(parsed.ext.toLowerCase()) &&
      normalizeName(parsed.name) === normalizedTarget
    )
  })

  if (!matched) return null
  return `/${publicSubdir.replace(/\\/g, "/")}/${matched}`
}

export function resolveLocalAssets(): ResolvedAssets {
  const profileImage =
    findMediaInDir("assets/images", "profile") ??
    (publicFileExists(profile.image) ? profile.image : null)

  let resumePath: string | null = publicFileExists(profile.resumePath)
    ? profile.resumePath
    : null
  let resumeFileName = profile.resumeFileName

  if (!resumePath) {
    const resumeDir = path.join(process.cwd(), "public", "assets", "resume")
    if (fs.existsSync(resumeDir)) {
      const pdfFile = fs
        .readdirSync(resumeDir)
        .find((file) => file.toLowerCase().endsWith(".pdf"))
      if (pdfFile) {
        resumePath = `/assets/resume/${pdfFile}`
        resumeFileName = pdfFile
      }
    }
  }

  const projectImages: Record<number, string> = {}
  for (const project of projects) {
    const configuredStem = project.img
      ? path.parse(project.img).name
      : project.title
    const resolved =
      findMediaInDir("assets/images/projects", configuredStem) ??
      findMediaInDir("assets/images/projects", project.title)
    if (resolved) {
      projectImages[project.id] = resolved
    }
  }

  const companyLogos: Record<number, string> = {}
  for (const exp of experiences) {
    const resolved =
      findMediaInDir("assets/images/companies", exp.logoBase) ??
      findMediaInDir("assets/images/companies", exp.company)
    if (resolved) {
      companyLogos[exp.id] = resolved
    }
  }

  return {
    profileImage,
    resumePath,
    resumeFileName,
    projectImages,
    companyLogos,
  }
}
