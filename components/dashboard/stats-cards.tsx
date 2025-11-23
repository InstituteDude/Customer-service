"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, CheckCircle, Clock, AlertCircle } from "lucide-react"

type Comment = {
  responded: boolean
  createdAt: string
}

export default function StatsCards() {
  const [total, setTotal] = useState(0)
  const [replied, setReplied] = useState(0)
  const [pending, setPending] = useState(0)
  const [failed] = useState(0) // tidak ada field "gagal" saat ini

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/comments", { credentials: "include" })
        const data = await res.json()
        if (!res.ok) return
        const comments: Comment[] = data.comments || []
        const repliedCount = comments.filter((c) => c.responded).length
        const pendingCount = comments.length - repliedCount
        setTotal(comments.length)
        setReplied(repliedCount)
        setPending(pendingCount)
      } catch (err) {
        // keep zeros on error
      }
    }
    load()
  }, [])

  const stats = [
    {
      title: "Total Komentar",
      value: total.toLocaleString("id-ID"),
      icon: MessageSquare,
      trend: `${total > 0 ? "+ data berjalan" : "Belum ada komentar"}`,
      color: "bg-[#008000]",
    },
    {
      title: "Komentar Terbalas",
      value: replied.toLocaleString("id-ID"),
      icon: CheckCircle,
      trend: total ? `${Math.round((replied / total) * 100)}% dari total` : "Menunggu komentar",
      color: "bg-[#FFD700]",
    },
    {
      title: "Belum Dibalas",
      value: pending.toLocaleString("id-ID"),
      icon: Clock,
      trend: total ? `${Math.round((pending / total) * 100)}% belum ditangani` : "Menunggu komentar",
      color: "bg-[#FF0000]",
    },
    {
      title: "Gagal Response",
      value: failed.toLocaleString("id-ID"),
      icon: AlertCircle,
      trend: "Perlu review manual",
      color: "bg-gray-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`${stat.color} p-2 rounded-lg`}>
              <stat.icon size={20} className="text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
