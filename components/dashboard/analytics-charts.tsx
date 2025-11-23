"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

type Comment = {
  createdAt: string
  responded: boolean
}

const monthLabel = (date: Date) =>
  date.toLocaleString("id-ID", {
    month: "short",
  })

export default function AnalyticsCharts() {
  const [comments, setComments] = useState<Comment[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/comments", { credentials: "include" })
        const data = await res.json()
        if (res.ok) {
          setComments(
            (data.comments || []).map((c: any) => ({
              createdAt: c.createdAt,
              responded: !!c.responded,
            })),
          )
        }
      } catch (err) {
        // keep empty on error
      }
    }
    load()
  }, [])

  const chartData = useMemo(() => {
    if (!comments.length) return []
    const bucket = new Map<
      string,
      {
        komentar: number
        terbalas: number
        belumbalas: number
      }
    >()

    comments.forEach((c) => {
      const d = new Date(c.createdAt)
      const key = `${monthLabel(d)} ${d.getFullYear()}`
      const entry = bucket.get(key) || { komentar: 0, terbalas: 0, belumbalas: 0 }
      entry.komentar += 1
      if (c.responded) {
        entry.terbalas += 1
      } else {
        entry.belumbalas += 1
      }
      bucket.set(key, entry)
    })

    return Array.from(bucket.entries())
      .map(([month, values]) => ({ month, ...values }))
      .sort((a, b) => {
        const [ma, ya] = a.month.split(" ")
        const [mb, yb] = b.month.split(" ")
        const da = new Date(`${ma} 01, ${ya}`)
        const db = new Date(`${mb} 01, ${yb}`)
        return da.getTime() - db.getTime()
      })
  }, [comments])

  // Placeholder kepuasan (belum ada field kepuasan di DB)
  const satisfactionData = [
    { category: "Sangat Puas", value: 65, fill: "#008000" },
    { category: "Puas", value: 25, fill: "#ffd700" },
    { category: "Netral", value: 7, fill: "#cccccc" },
    { category: "Tidak Puas", value: 3, fill: "#ff0000" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Tren Komentar</CardTitle>
          <CardDescription>Komentar yang masuk dan sudah dibalas seiring waktu</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              komentar: { label: "Total Komentar", color: "hsl(var(--chart-1))" },
              terbalas: { label: "Terbalas", color: "hsl(var(--chart-4))" },
              belumbalas: { label: "Belum Dibalas", color: "hsl(var(--chart-3))" },
            }}
            className="h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="komentar" stroke="hsl(var(--color-chart-1))" name="Total Komentar" />
                <Line type="monotone" dataKey="terbalas" stroke="hsl(var(--color-chart-4))" name="Terbalas" />
                <Line type="monotone" dataKey="belumbalas" stroke="hsl(var(--color-chart-3))" name="Belum Dibalas" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
          {!chartData.length && <p className="text-sm text-muted-foreground mt-3">Belum ada data komentar.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tingkat Kepuasan Masyarakat</CardTitle>
          <CardDescription>Distribusi tingkat kepuasan berdasarkan respons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <ChartContainer
                config={{
                  satisfaction: { label: "Kepuasan", color: "hsl(var(--chart-1))" },
                }}
                className="h-64"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={satisfactionData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                    <YAxis allowDecimals={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" fill="hsl(var(--color-chart-1))" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
