"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Plus } from "lucide-react"
import TicketTable from "@/components/dashboard/ticket-table"
import TicketDialog from "@/components/dashboard/ticket-dialog"

type Ticket = {
  id: number
  code: string
  subject: string
  category: string
  status: string
  priority: string
  updated: string
  customer: { name: string; email: string }
}

export default function TicketsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null)
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)

  const loadTickets = async () => {
    try {
      const res = await fetch("/api/tickets", { credentials: "include" })
      const data = await res.json()
      if (res.ok) {
        setTickets(
          (data.tickets || []).map((t: any) => ({
            ...t,
            updated: t.updated ? new Date(t.updated).toLocaleString("id-ID") : "-",
          })),
        )
      }
    } catch (err) {
      // omit toast
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [])

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.subject.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = filterStatus === "all" || ticket.status === filterStatus
      return matchesSearch && matchesStatus
    })
  }, [filterStatus, searchQuery, tickets])

  const statusCounts = tickets.reduce(
    (acc, curr) => {
      acc[curr.status] = (acc[curr.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tickets Management</h1>
        <p className="text-muted-foreground">Kelola semua tiket customer service Anda</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 flex gap-2 max-w-md">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari tiket atau customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent" disabled>
            <Filter size={16} />
            Filter
          </Button>
          <Button
            size="sm"
            className="flex items-center gap-2 bg-primary hover:bg-primary"
            onClick={() => {
              setSelectedTicket(null)
              setOpenDialog(true)
            }}
          >
            <Plus size={16} />
            Ticket Baru
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Tickets</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline">Open: {statusCounts["open"] || 0}</Badge>
                <Badge variant="outline">In Progress: {statusCounts["in-progress"] || 0}</Badge>
                <Badge variant="outline">Closed: {statusCounts["closed"] || 0}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-muted-foreground text-sm">Memuat tiket...</p>
            ) : (
              <TicketTable
                tickets={filteredTickets}
                onSelectTicket={(ticket) => {
                  setSelectedTicket(ticket)
                  setOpenDialog(true)
                }}
              />
            )}
          </CardContent>
        </Card>
      </div>

      <TicketDialog
        isOpen={openDialog}
        onClose={() => setOpenDialog(false)}
        ticket={selectedTicket}
        onCreated={loadTickets}
      />
    </div>
  )
}
