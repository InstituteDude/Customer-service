"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { X, Send } from "lucide-react"

interface Comment {
  id: string
  platform: "Instagram" | "TikTok" | "YouTube"
  author: string
  content: string
  createdAt: string
  responded: boolean
  platformHandle?: string
}

interface CommentListProps {
  comments: Comment[]
  onReply: (id: string) => void
}

export default function CommentList({ comments, onReply }: CommentListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({})

  const handleReply = (id: string) => {
    if (replyText[id]?.trim()) {
      onReply(id)
      setReplyText({ ...replyText, [id]: "" })
      setExpandedId(null)
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return "#E1306C"
      case "TikTok":
        return "#000000"
      case "YouTube":
        return "#FF0000"
      default:
        return "#008000"
    }
  }

  const getPlatformBgColor = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return "#FFE6F0"
      case "TikTok":
        return "#F0F0F0"
      case "YouTube":
        return "#FFE6E6"
      default:
        return "#E6F5E6"
    }
  }

  if (comments.length === 0) {
    return (
      <Card className="border-2 text-center p-8" style={{ borderColor: "#008000" }}>
        <p className="text-gray-600">Tidak ada komentar untuk ditampilkan</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <Card
          key={comment.id}
          className="border-2 overflow-hidden hover:shadow-md transition-all"
          style={{ borderColor: comment.responded ? "#008000" : "#FFD700" }}
        >
          <CardHeader className="pb-3" style={{ backgroundColor: getPlatformBgColor(comment.platform) }}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Badge style={{ backgroundColor: getPlatformColor(comment.platform), color: "#FFFFFF" }}>
                    {comment.platform}
                  </Badge>
                  {comment.responded && (
                    <Badge style={{ backgroundColor: "#008000", color: "#FFFFFF" }}>✓ Terbalas</Badge>
                  )}
                </div>
                <p className="font-semibold">{comment.author}</p>
                <p className="text-xs text-gray-600">
                  {comment.platformHandle} • {comment.createdAt}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-4">
            <p className="text-gray-700 mb-4">{comment.content}</p>

            {expandedId === comment.id && !comment.responded && (
              <div className="space-y-3 border-t-2 pt-4" style={{ borderColor: "#e0e0e0" }}>
                <Textarea
                  placeholder="Ketik balasan Anda di sini..."
                  value={replyText[comment.id] || ""}
                  onChange={(e) => setReplyText({ ...replyText, [comment.id]: e.target.value })}
                  className="border-2"
                  style={{ borderColor: "#008000" }}
                />
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleReply(comment.id)}
                    className="flex-1 flex items-center justify-center gap-2"
                    style={{ backgroundColor: "#008000", color: "#FFFFFF" }}
                  >
                    <Send size={16} />
                    Kirim Balasan
                  </Button>
                  <Button
                    onClick={() => {
                      setExpandedId(null)
                      setReplyText({ ...replyText, [comment.id]: "" })
                    }}
                    variant="outline"
                    className="px-4"
                  >
                    <X size={16} />
                  </Button>
                </div>
              </div>
            )}

            {expandedId !== comment.id && !comment.responded && (
              <Button
                onClick={() => setExpandedId(comment.id)}
                className="w-full"
                style={{ backgroundColor: "#FFD700", color: "#1a1a1a" }}
              >
                Balas Komentar
              </Button>
            )}

            {comment.responded && (
              <div className="p-3 rounded-lg" style={{ backgroundColor: "#E6F5E6", borderLeft: "4px solid #008000" }}>
                <p className="text-sm font-semibold" style={{ color: "#008000" }}>
                  Respons Anda: "Terima kasih telah menghubungi kami! Tim support akan segera membantu Anda."
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
