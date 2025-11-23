"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

type Ticket = {
  id: number
  code: string
  subject: string
  category: string
  status: string
  priority: string
  updated: string
  customer: {
    name: string
    email: string
  }
}

interface TicketTableProps {
  tickets: Ticket[]
  onSelectTicket: (ticket: Ticket) => void
}

const statusColors = {
  open: "bg-chart-3 text-white",
  "in-progress": "bg-chart-2 text-black",
  closed: "bg-chart-1 text-white",
}

const priorityColors = {
  high: "bg-accent text-white",
  medium: "bg-secondary text-black",
  low: "bg-muted text-foreground",
}

export default function TicketTable({ tickets, onSelectTicket }: TicketTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID Tiket</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Kategori</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id} className="hover:bg-muted cursor-pointer">
              <TableCell className="font-semibold text-primary">{ticket.code}</TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{ticket.customer.name}</p>
                  <p className="text-sm text-muted-foreground">{ticket.customer.email}</p>
                </div>
              </TableCell>
              <TableCell className="max-w-xs truncate">{ticket.subject}</TableCell>
              <TableCell>
                <Badge variant="outline">{ticket.category}</Badge>
              </TableCell>
              <TableCell>
                <Badge className={statusColors[ticket.status as keyof typeof statusColors]}>{ticket.status}</Badge>
              </TableCell>
              <TableCell>
                <Badge className={priorityColors[ticket.priority as keyof typeof priorityColors]}>
                  {ticket.priority}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{ticket.updated}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTicket(ticket)
                  }}
                  className="flex items-center gap-1"
                >
                  <Eye size={16} />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {!tickets.length && (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground">
                Tidak ada tiket
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
