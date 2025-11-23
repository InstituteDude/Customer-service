"use client"

import Link from "next/link"
import { LayoutDashboard, MessageSquare, Users, BarChart3, Settings } from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: MessageSquare, label: "Komentar", href: "/dashboard/tickets" },
    { icon: Users, label: "Masyarakat", href: "/dashboard/customers" },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
    { icon: Settings, label: "Pengaturan", href: "/dashboard/settings" },
  ]

  return (
    <>
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 z-40 lg:relative lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-lg">SW</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Sawala</h1>
              <p className="text-sm text-sidebar-foreground/80">Jawa Barat</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {isOpen && <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={onToggle} />}
    </>
  )
}
