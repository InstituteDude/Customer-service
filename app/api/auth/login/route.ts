import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { verifyPassword, signUserToken } from "@/lib/auth"

export async function POST(request: Request) {
  const { email, password } = await request.json().catch(() => ({}))

  if (!email || !password) {
    return NextResponse.json({ error: "Email dan password wajib diisi" }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: "Kredensial tidak valid" }, { status: 401 })
  }

  const ok = await verifyPassword(password, user.password)
  if (!ok) {
    return NextResponse.json({ error: "Kredensial tidak valid" }, { status: 401 })
  }

  const token = signUserToken({ id: user.id, email: user.email, name: user.name })

  const cookieStore = await cookies()
  cookieStore.set("sawala_token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 1 day
    secure: process.env.NODE_ENV === "production",
    path: "/",
  })

  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } })
}
