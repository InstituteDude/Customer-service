import bcrypt from "bcryptjs"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash("password", 10)

  const admin = await prisma.user.upsert({
    where: { email: "admin@sawala.id" },
    update: {},
    create: {
      email: "admin@sawala.id",
      name: "Admin Sawala",
      password,
    },
  })

  console.log("Seeded user:", admin.email)

  const customers = await prisma.customer.createMany({
    data: [
      { name: "Ahmad Rizki", email: "ahmad@email.com", status: "active", userId: admin.id },
      { name: "Siti Nurhaliza", email: "siti@email.com", status: "active", userId: admin.id },
      { name: "Budi Santoso", email: "budi@email.com", status: "inactive", userId: admin.id },
      { name: "Dewi Lestari", email: "dewi@email.com", status: "active", userId: admin.id },
      { name: "Rini Wijaya", email: "rini@email.com", status: "active", userId: admin.id },
    ],
    skipDuplicates: true,
  })

  console.log(`Seeded customers: ${customers.count}`)

  const customerRecords = await prisma.customer.findMany()
  const byEmail = Object.fromEntries(customerRecords.map((c) => [c.email, c.id]))

  const ticketsData = [
    {
      code: "TK001",
      subject: "Account Access Issue",
      category: "Technical",
      status: "open",
      priority: "high",
      customerId: byEmail["ahmad@email.com"],
      userId: admin.id,
    },
    {
      code: "TK002",
      subject: "Payment Verification",
      category: "Billing",
      status: "in-progress",
      priority: "medium",
      customerId: byEmail["siti@email.com"],
      userId: admin.id,
    },
    {
      code: "TK003",
      subject: "Documentation Request",
      category: "General",
      status: "closed",
      priority: "low",
      customerId: byEmail["budi@email.com"],
      userId: admin.id,
    },
    {
      code: "TK004",
      subject: "Technical Support",
      category: "Technical",
      status: "open",
      priority: "high",
      customerId: byEmail["dewi@email.com"],
      userId: admin.id,
    },
    {
      code: "TK005",
      subject: "General Inquiry",
      category: "General",
      status: "in-progress",
      priority: "low",
      customerId: byEmail["rini@email.com"],
      userId: admin.id,
    },
  ].filter((t) => t.customerId)

  for (const ticket of ticketsData) {
    await prisma.ticket.upsert({
      where: { code: ticket.code },
      update: ticket,
      create: ticket,
    })
  }
  console.log("Seeded tickets:", ticketsData.length)

  const commentsData = [
    {
      platform: "Instagram",
      author: "Budi Santoso",
      platformHandle: "@budisantoso",
      content: "Produk ini sangat bagus! Kapan akan ada promo lagi?",
      responded: false,
      userId: admin.id,
    },
    {
      platform: "TikTok",
      author: "Siti Nurhaliza",
      platformHandle: "@sitinh",
      content: "Bagaimana cara order ke Bandung? Ada biaya kirim tambahan?",
      responded: false,
      userId: admin.id,
    },
    {
      platform: "YouTube",
      author: "Ahmad Wijaya",
      platformHandle: "@ahmadwijaya",
      content: "Video ini membantu sekali, terima kasih tutorialnya",
      responded: true,
      userId: admin.id,
    },
    {
      platform: "Instagram",
      author: "Dewi Lestari",
      platformHandle: "@dewilesss",
      content: "Apakah produk bisa dikembalikan jika tidak sesuai?",
      responded: false,
      userId: admin.id,
    },
    {
      platform: "TikTok",
      author: "Rizki Pratama",
      platformHandle: "@rizkip",
      content: "Kualitas packaging sangat rapi dan aman sampai",
      responded: true,
      userId: admin.id,
    },
    {
      platform: "YouTube",
      author: "Eka Putri",
      platformHandle: "@ekaputri",
      content: "Berapa lama proses validasi untuk seller baru?",
      responded: false,
      userId: admin.id,
    },
  ]

  for (const comment of commentsData) {
    await prisma.comment.create({ data: comment })
  }
  console.log("Seeded comments:", commentsData.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
