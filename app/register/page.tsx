"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!name.trim()) {
      setError("Nama wajib diisi")
      setLoading(false)
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Masukkan email yang valid")
      setLoading(false)
      return
    }
    if (!password || password.length < 6) {
      setError("Password minimal 6 karakter")
      setLoading(false)
      return
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data?.error || "Registrasi gagal")
        setLoading(false)
        return
      }
      router.push("/dashboard")
    } catch (err) {
      setError("Tidak dapat terhubung ke server")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ backgroundColor: "#008000" }}
          >
            <span className="text-2xl font-bold" style={{ color: "#FFFFFF" }}>
              SW
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#008000" }}>
            Daftar Akun
          </h1>
          <p className="text-gray-600">Buat akun baru untuk mengakses dashboard Sawala</p>
        </div>

        <Card className="border-2" style={{ borderColor: "#008000" }}>
          <CardHeader>
            <CardTitle className="text-2xl" style={{ color: "#008000" }}>
              Registrasi
            </CardTitle>
            <CardDescription>Isi data Anda untuk membuat akun</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div
                  className="flex items-center gap-3 p-3 rounded-lg"
                  style={{ backgroundColor: "#FFE6E6", borderLeft: "4px solid #FF0000" }}
                >
                  <AlertCircle size={20} style={{ color: "#FF0000" }} />
                  <p style={{ color: "#FF0000" }} className="text-sm">
                    {error}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name" style={{ color: "#1a1a1a" }}>
                  Nama
                </Label>
                <Input
                  id="name"
                  placeholder="Nama lengkap"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  className="border-2"
                  style={{ borderColor: "#008000" }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: "#1a1a1a" }}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@sawala.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="border-2"
                  style={{ borderColor: "#008000" }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: "#1a1a1a" }}>
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="******"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="border-2 pr-10"
                    style={{ borderColor: "#008000" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full font-semibold text-lg py-6"
                style={{
                  backgroundColor: loading ? "#cccccc" : "#008000",
                  color: "#FFFFFF",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Mendaftar..." : "Daftar"}
              </Button>

              <p className="text-center text-sm text-gray-600">
                Sudah punya akun?{" "}
                <Link href="/" className="text-green-700 underline">
                  Masuk di sini
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
