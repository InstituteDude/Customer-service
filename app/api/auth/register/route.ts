import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import { hashPassword, signUserToken } from "@/lib/auth"

export async function POST(request: Request) {
  const { email, password, name } = await request.json().catch(() => ({}))

  if (!email || !password || !name) {
    return NextResponse.json({ error: "Name, email, dan password wajib diisi" }, { status: 400 })
  }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 })
  }

  const hashed = await hashPassword(password)
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashed,
    },
  })

  const token = signUserToken({ id: user.id, email: user.email, name: user.name })
  const cookieStore = await cookies()
  cookieStore.set("sawala_token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  })

  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } })
}
