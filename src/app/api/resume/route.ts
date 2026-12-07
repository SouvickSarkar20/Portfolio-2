import fs from "fs"
import path from "path"
import { NextRequest, NextResponse } from "next/server"
import { profile } from "@/data/portfolio"

function findResumePdf(): { filePath: string; fileName: string } | null {
  const resumeDir = path.join(process.cwd(), "public", "assets", "resume")
  if (!fs.existsSync(resumeDir)) return null

  const preferred = path.join(resumeDir, profile.resumeFileName)
  if (fs.existsSync(preferred)) {
    return { filePath: preferred, fileName: profile.resumeFileName }
  }

  const fallbackFile = fs
    .readdirSync(resumeDir)
    .find((file) => file.toLowerCase().endsWith(".pdf"))

  if (!fallbackFile) return null
  return { filePath: path.join(resumeDir, fallbackFile), fileName: fallbackFile }
}

export async function HEAD() {
  const found = findResumePdf()
  if (!found) {
    return new NextResponse(null, { status: 404 })
  }
  return new NextResponse(null, {
    status: 200,
    headers: { "Content-Type": "application/pdf" },
  })
}

export async function GET(request: NextRequest) {
  const found = findResumePdf()
  if (!found) {
    return NextResponse.json(
      { ok: false, error: "Resume PDF not found." },
      { status: 404 }
    )
  }

  const isDownload = request.nextUrl.searchParams.get("download") === "1"
  const safeFileName = found.fileName.replace(/[\r\n"\\]/g, "_")
  const buffer = fs.readFileSync(found.filePath)

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${
        isDownload ? "attachment" : "inline"
      }; filename="${safeFileName}"`,
      "Cache-Control": "no-store",
    },
  })
}
