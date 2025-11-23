"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { LogOut, Menu, X, LayoutDashboard, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" })
    router.push("/")
  }

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" })
        if (res.ok) {
          const data = await res.json()
          setUserEmail(data.user.email)
        }
      } catch (err) {
        setUserEmail(null)
      }
    }
    fetchUser()
  }, [])

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#FFFFFF" }}>
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } transition-all duration-300 border-r-2 fixed h-screen md:relative z-40`}
        style={{ borderColor: "#008000", backgroundColor: "#008000" }}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b-2" style={{ borderColor: "#006600" }}>
          <Link href="/dashboard" className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#FFD700" }}
            >
              <span className="text-lg font-bold" style={{ color: "#008000" }}>
                CS
              </span>
            </div>
            {sidebarOpen && (
              <span className="font-bold" style={{ color: "#FFFFFF" }}>
                CSJaBa
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <Link href="/dashboard">
            <button
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <LayoutDashboard size={20} style={{ color: "#FFD700" }} />
              {sidebarOpen && <span style={{ color: "#FFFFFF" }}>Dashboard</span>}
            </button>
          </Link>

          <Link href="/customer-service">
            <button
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <MessageSquare size={20} style={{ color: "#FFD700" }} />
              {sidebarOpen && <span style={{ color: "#FFFFFF" }}>Customer Service</span>}
            </button>
          </Link>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-4 left-4 right-4 space-y-3">
          {sidebarOpen && (
            <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
              <p className="text-xs" style={{ color: "#FFD700" }}>
                Masuk sebagai:
              </p>
              <p className="text-sm font-semibold truncate" style={{ color: "#FFFFFF" }}>
                {userEmail}
              </p>
            </div>
          )}
          <Button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2"
            style={{ backgroundColor: "#FF0000", color: "#FFFFFF" }}
          >
            <LogOut size={18} />
            {sidebarOpen && "Logout"}
          </Button>
        </div>

        {/* Toggle Button */}
        <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute -right-3 top-24 bg-white border-2 p-1 rounded-full hidden md:block"
        style={{ borderColor: "#008000" }}
      >
        {sidebarOpen ? "<" : ">"}
      </button>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg"
        style={{ backgroundColor: "#008000" }}
      >
        {mobileOpen ? <X style={{ color: "#FFFFFF" }} /> : <Menu style={{ color: "#FFFFFF" }} />}
      </button>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <main className="p-4 md:p-8 max-w-7xl mx-auto">{children}</main>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30" onClick={() => setMobileOpen(false)} />
      )}
    </div>
  )
}
