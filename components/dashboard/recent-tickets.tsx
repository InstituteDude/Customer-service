"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

type Comment = {
  id: number
  author: string
  content: string
  responded: boolean
  createdAt: string
}

const statusColors = {
  open: "bg-chart-3 text-white",
  "in-progress": "bg-chart-2 text-black",
  closed: "bg-chart-1 text-white",
}

export default function RecentTickets() {
  const [items, setItems] = useState<
    Array<{
      id: string
      name: string
      subject: string
      status: "open" | "in-progress" | "closed"
      time: string
    }>
  >([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/comments", { credentials: "include" })
        const data = await res.json()
        if (!res.ok) return
        const comments: Comment[] = data.comments || []
        const mapped = comments
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5)
          .map((c, idx) => ({
            id: `KM${String(c.id).padStart(3, "0")}`,
            name: c.author,
            subject: c.content,
            status: c.responded ? ("closed" as const) : ("open" as const),
            time: new Date(c.createdAt).toLocaleString("id-ID", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short", year: "numeric" }),
          }))
        setItems(mapped)
      } catch (err) {
        setItems([])
      }
    }
    load()
  }, [])

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Komentar Terbaru</CardTitle>
          <ArrowRight size={18} className="text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((comment) => (
          <div
            key={comment.id}
            className="flex items-start justify-between gap-2 p-3 border rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-foreground truncate">{comment.id}</p>
              <p className="text-xs text-muted-foreground truncate">{comment.name}</p>
              <p className="text-xs text-foreground mt-1 truncate">{comment.subject}</p>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <Badge
                className={`whitespace-nowrap text-xs ${statusColors[comment.status as keyof typeof statusColors]}`}
              >
                {comment.status}
              </Badge>
              <p className="text-xs text-muted-foreground">{comment.time}</p>
            </div>
          </div>
        ))}
        {!items.length && <p className="text-sm text-muted-foreground">Belum ada komentar.</p>}
      </CardContent>
    </Card>
  )
}
