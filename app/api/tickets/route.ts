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

  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      customer: true,
    },
  })

  const formatted = tickets.map((t) => ({
    id: t.id,
    code: t.code,
    subject: t.subject,
    category: t.category,
    status: t.status,
    priority: t.priority,
    created: t.createdAt,
    updated: t.updatedAt,
    customer: {
      name: t.customer.name,
      email: t.customer.email,
    },
  }))

  return NextResponse.json({ tickets: formatted })
}

export async function POST(request: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get("sawala_token")?.value
  const payload = token ? verifyUserToken(token) : null
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const { customerName, customerEmail, subject, description, category, priority } = body

  if (!customerName || !customerEmail || !subject || !category || !priority) {
    return NextResponse.json({ error: "Field wajib diisi" }, { status: 400 })
  }

  const customer = await prisma.customer.upsert({
    where: { email_userId: { email: customerEmail, userId: payload.sub } },
    update: { name: customerName, status: "active" },
    create: { name: customerName, email: customerEmail, status: "active", userId: payload.sub },
  })

  const code = `TK${Math.floor(10000 + Math.random() * 90000)}`

  const ticket = await prisma.ticket.create({
    data: {
      code,
      subject,
      category,
      priority,
      status: "open",
      customerId: customer.id,
      userId: payload.sub,
    },
    include: { customer: true },
  })

  // Simpan juga ke tabel komentar supaya widget komentar sinkron
  await prisma.comment.create({
    data: {
      platform: "Ticket",
      author: customerName,
      platformHandle: customerEmail,
      content: description || subject,
      responded: false,
      createdAt: new Date(),
      userId: payload.sub,
    },
  })

  const result = {
    id: ticket.id,
    code: ticket.code,
    subject: ticket.subject,
    category: ticket.category,
    status: ticket.status,
    priority: ticket.priority,
    created: ticket.createdAt,
    updated: ticket.updatedAt,
    customer: {
      name: ticket.customer.name,
      email: ticket.customer.email,
    },
  }

  return NextResponse.json({ ticket: result })
}
