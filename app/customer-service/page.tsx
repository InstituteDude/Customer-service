"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/layouts/dashboard-layout"
import CommentList from "@/components/customer-service/comment-list"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InstagramIcon, Play, MessageCircle } from "lucide-react"

interface Comment {
  id: string
  platform: "Instagram" | "TikTok" | "YouTube"
  author: string
  content: string
  createdAt: string
  responded: boolean
  platformHandle?: string
}

export default function CustomerServicePage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [comments, setComments] = useState<Comment[]>([])
  const [selectedPlatform, setSelectedPlatform] = useState<"all" | "Instagram" | "TikTok" | "YouTube">("all")

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" })
        if (!res.ok) {
          router.push("/")
          return
        }
        setIsAuthenticated(true)
        await loadComments()
      } catch (err) {
        router.push("/")
      } finally {
        setLoading(false)
      }
    }
    checkAuthAndLoad()
  }, [router])

  const loadComments = async () => {
    try {
      const res = await fetch("/api/comments", { credentials: "include" })
      const data = await res.json()
      if (res.ok) {
        setComments(
          (data.comments || []).map((c: any) => ({
            ...c,
            id: String(c.id),
            createdAt: new Date(c.createdAt).toLocaleString("id-ID"),
          })),
        )
      }
    } catch (err) {
      // ignore
    }
  }

  const handleReply = (id: string) => {
    setComments(comments.map((c) => (c.id === id ? { ...c, responded: true } : c)))
  }

  const filteredComments =
    selectedPlatform === "all" ? comments : comments.filter((c) => c.platform === selectedPlatform)

  const unrespondedCount = filteredComments.filter((c) => !c.responded).length

  if (loading) return null
  if (!isAuthenticated) return null

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold" style={{ color: "#008000" }}>
            Customer Service
          </h1>
          <p className="text-gray-600 mt-2">Kelola komentar dari berbagai platform media sosial</p>
        </div>

        {/* Platform Tabs */}
        <Tabs defaultValue="all" onValueChange={(value: any) => setSelectedPlatform(value)}>
          <TabsList className="grid w-full grid-cols-4" style={{ backgroundColor: "#f5f5f5" }}>
            <TabsTrigger value="all" style={{ color: selectedPlatform === "all" ? "#FFFFFF" : "#008000" }}>
              Semua ({comments.length})
            </TabsTrigger>
            <TabsTrigger value="Instagram" style={{ color: selectedPlatform === "Instagram" ? "#FFFFFF" : "#008000" }}>
              <InstagramIcon size={16} className="mr-2" />
              Instagram ({comments.filter((c) => c.platform === "Instagram").length})
            </TabsTrigger>
            <TabsTrigger value="TikTok" style={{ color: selectedPlatform === "TikTok" ? "#FFFFFF" : "#008000" }}>
              <Play size={16} className="mr-2" />
              TikTok ({comments.filter((c) => c.platform === "TikTok").length})
            </TabsTrigger>
            <TabsTrigger value="YouTube" style={{ color: selectedPlatform === "YouTube" ? "#FFFFFF" : "#008000" }}>
              <MessageCircle size={16} className="mr-2" />
              YouTube ({comments.filter((c) => c.platform === "YouTube").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedPlatform} className="mt-6">
            {unrespondedCount > 0 && (
              <div
                className="mb-6 p-4 rounded-lg"
                style={{ backgroundColor: "#FFF8DC", borderLeft: "4px solid #FFD700" }}
              >
                <p className="font-semibold" style={{ color: "#8B6F00" }}>
                  ⚠️ Ada {unrespondedCount} komentar yang belum dibalas
                </p>
              </div>
            )}
            <CommentList comments={filteredComments} onReply={handleReply} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
