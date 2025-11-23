"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CommentChartProps {
  type: "daily" | "response"
}

export default function CommentChart({ type }: CommentChartProps) {
  const dailyData = [
    { day: "Senin", comments: 145, responded: 138 },
    { day: "Selasa", comments: 172, responded: 165 },
    { day: "Rabu", comments: 198, responded: 188 },
    { day: "Kamis", comments: 156, responded: 150 },
    { day: "Jumat", comments: 203, responded: 192 },
    { day: "Sabtu", comments: 234, responded: 215 },
    { day: "Minggu", comments: 87, responded: 82 },
  ]

  const responseTimeData = [
    { hour: "08:00", avgTime: 15, target: 30 },
    { hour: "10:00", avgTime: 22, target: 30 },
    { hour: "12:00", avgTime: 35, target: 30 },
    { hour: "14:00", avgTime: 28, target: 30 },
    { hour: "16:00", avgTime: 18, target: 30 },
    { hour: "18:00", avgTime: 42, target: 30 },
    { hour: "20:00", avgTime: 25, target: 30 },
  ]

  return (
    <Card className="border-2" style={{ borderColor: "#008000" }}>
      <CardHeader>
        <CardTitle style={{ color: "#008000" }}>
          {type === "daily" ? "Komentar Harian" : "Rata-rata Kecepatan Balas (Menit)"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          {type === "daily" ? (
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#666666" />
              <YAxis stroke="#666666" />
              <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", border: "2px solid #008000" }} />
              <Legend />
              <Bar dataKey="comments" fill="#008000" name="Total Komentar" />
              <Bar dataKey="responded" fill="#FFD700" name="Terbalas" />
            </BarChart>
          ) : (
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="hour" stroke="#666666" />
              <YAxis stroke="#666666" />
              <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", border: "2px solid #008000" }} />
              <Legend />
              <Line type="monotone" dataKey="avgTime" stroke="#008000" strokeWidth={2} name="Rata-rata Balas" />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#FF0000"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
