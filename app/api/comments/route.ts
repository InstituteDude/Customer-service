import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { verifyUserToken } from "@/lib/auth"

export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get("sawala_token")?.value
  const payload = token ? verifyUserToken(token) : null
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json({ comments })
}
