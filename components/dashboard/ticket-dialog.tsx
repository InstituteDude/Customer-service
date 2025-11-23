"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle } from "lucide-react"

type Ticket = {
  id?: number
  code?: string
  customer?: { name: string; email: string }
  category?: string
  subject?: string
  status?: string
  priority?: string
}

interface TicketDialogProps {
  isOpen: boolean
  onClose: () => void
  ticket: Ticket | null
  onCreated?: () => void
}

export default function TicketDialog({ isOpen, onClose, ticket, onCreated }: TicketDialogProps) {
  const [status, setStatus] = useState(ticket?.status || "open")
  const [priority, setPriority] = useState(ticket?.priority || "medium")
  const [note, setNote] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>("")

  const isNewTicket = !ticket

  useEffect(() => {
    setStatus(ticket?.status || "open")
    setPriority(ticket?.priority || "medium")
    if (isNewTicket) {
      setCustomerName("")
      setCustomerEmail("")
      setSubject("")
      setDescription("")
      setCategory("")
      setNote("")
    }
  }, [ticket])

  const handleCreate = async () => {
    setError("")
    if (!customerName || !customerEmail || !subject || !category) {
      setError("Mohon lengkapi semua field wajib")
      return
    }
    setSaving(true)
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          customerName,
          customerEmail,
          subject,
          description,
          category,
          priority,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data?.error || "Gagal membuat tiket")
        setSaving(false)
        return
      }
      onCreated?.()
      onClose()
    } catch (err) {
      setError("Tidak dapat terhubung ke server")
      setSaving(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isNewTicket ? "Create New Ticket" : `${ticket?.code} - ${ticket?.subject}`}</DialogTitle>
        </DialogHeader>

        {isNewTicket ? (
          <div className="space-y-4">
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Customer Name</Label>
                <Input
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="customer@email.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label>Subject</Label>
              <Input placeholder="Ticket subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the issue..."
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category</Label>
                <Input placeholder="e.g., Technical" value={category} onChange={(e) => setCategory(e.target.value)} />
              </div>
              <div>
                <Label>Priority</Label>
                <select
                  className="w-full px-3 py-2 border rounded-md"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-muted-foreground">Customer</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{ticket?.customer?.name}</p>
                  <p className="text-sm text-muted-foreground">{ticket?.customer?.email}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-muted-foreground">Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline">{ticket?.category}</Badge>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ticket Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-muted-foreground">Subject</Label>
                  <p className="font-medium mt-1">{ticket?.subject}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md mt-1"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div>
                  <Label className="text-muted-foreground">Priority</Label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md mt-1"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <MessageCircle size={18} />
                  Add Note
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Add a note to this ticket..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                />
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {isNewTicket ? (
            <Button className="bg-primary hover:bg-primary" onClick={handleCreate} disabled={saving}>
              {saving ? "Saving..." : "Create Ticket"}
            </Button>
          ) : (
            <Button className="bg-primary hover:bg-primary" disabled>
              Save Changes
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
