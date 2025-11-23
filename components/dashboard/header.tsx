"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

interface DashboardHeaderProps {
  onLogout: () => void
}

export default function DashboardHeader({ onLogout }: DashboardHeaderProps) {
  const [userEmail, setUserEmail] = useState<string>("")

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" })
        if (res.ok) {
          const data = await res.json()
          setUserEmail(data.user.email)
        }
      } catch (err) {
        setUserEmail("")
      }
    }
    fetchUser()
  }, [])

  return (
    <header className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Portal Sawala</h2>
          <p className="text-sm text-muted-foreground">{userEmail}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onLogout} className="flex items-center gap-2 bg-transparent">
          <LogOut size={16} />
          Logout
        </Button>
      </div>
    </header>
  )
}
