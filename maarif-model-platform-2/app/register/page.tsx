"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen } from "lucide-react"
import { MobileOnlyWrapper } from "@/components/mobile-only-wrapper"

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    grade: "",
  })
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    localStorage.setItem("userGrade", formData.grade)
    localStorage.setItem("userName", formData.name)
    localStorage.setItem("userEmail", formData.email)

    setTimeout(() => {
      router.push("/dashboard")
    }, 1000)
  }

  return (
    <MobileOnlyWrapper>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900 p-4">
        <Card className="w-full max-w-md bg-black/40 backdrop-blur-xl border-white/20">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <CardTitle className="text-2xl text-white">Maarif Edebiyat'a Katıl</CardTitle>
            <CardDescription className="text-gray-300">
              Ücretsiz hesap oluştur ve edebiyat öğrenmeye başla
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">
                  Ad Soyad
                </Label>
                <Input
                  id="name"
                  placeholder="Adın Soyadın"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  E-posta
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ornek@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="grade" className="text-white">
                  Sınıf
                </Label>
                <Select value={formData.grade} onValueChange={(value) => setFormData({ ...formData, grade: value })}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Sınıfını seç" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/20">
                    <SelectItem value="9" className="text-white hover:bg-white/10">
                      9. Sınıf
                    </SelectItem>
                    <SelectItem value="10" className="text-white hover:bg-white/10">
                      10. Sınıf
                    </SelectItem>
                    <SelectItem value="11" className="text-white hover:bg-white/10">
                      11. Sınıf (YKS)
                    </SelectItem>
                    <SelectItem value="12" className="text-white hover:bg-white/10">
                      12. Sınıf (YKS)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">
                  Şifre
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                disabled={loading}
              >
                {loading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
              </Button>
            </form>
            <div className="mt-4 text-center text-sm text-gray-300">
              Zaten hesabın var mı?{" "}
              <Link href="/login" className="text-pink-400 underline-offset-4 hover:underline hover:text-pink-300">
                Giriş Yap
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </MobileOnlyWrapper>
  )
}
