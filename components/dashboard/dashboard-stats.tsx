"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, CheckCircle, Clock, AlertCircle } from "lucide-react"

interface StatCard {
  title: string
  value: number | string
  icon: React.ReactNode
  color: string
  bgColor: string
}

export default function DashboardStats() {
  const stats: StatCard[] = [
    {
      title: "Total Comments",
      value: 1247,
      icon: <MessageSquare size={24} />,
      color: "#FFFFFF",
      bgColor: "#008000",
    },
    {
      title: "Comments Terbalas",
      value: 1173,
      icon: <CheckCircle size={24} />,
      color: "#FFFFFF",
      bgColor: "#00cc00",
    },
    {
      title: "Comments Belum Dibalas",
      value: 74,
      icon: <Clock size={24} />,
      color: "#FFFFFF",
      bgColor: "#FFD700",
    },
    {
      title: "Gagal Response",
      value: 12,
      icon: <AlertCircle size={24} />,
      color: "#FFFFFF",
      bgColor: "#FF0000",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="border-2 border-transparent hover:shadow-lg transition-all">
          <CardContent className="p-6" style={{ backgroundColor: stat.bgColor }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: stat.color }}>
                  {stat.title}
                </p>
                <p className="text-3xl font-bold mt-2" style={{ color: stat.color }}>
                  {stat.value}
                </p>
              </div>
              <div style={{ color: stat.color }}>{stat.icon}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
