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

  const customers = await prisma.customer.findMany({
    orderBy: { joinedAt: "desc" },
    include: {
      tickets: true,
    },
  })

  const formatted = customers.map((c) => ({
    id: c.id,
    name: c.name,
    email: c.email,
    status: c.status,
    tickets: c.tickets.length,
    joined: c.joinedAt,
  }))

  return NextResponse.json({ customers: formatted })
}
