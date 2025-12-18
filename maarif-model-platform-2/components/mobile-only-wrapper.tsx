"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Smartphone } from "lucide-react"

export default function MobileOnlyWrapper({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (!isMobile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900 flex items-center justify-center p-4">
        <Card className="bg-black/60 backdrop-blur-xl border-white/20 p-8 max-w-md text-center">
          <Smartphone className="w-20 h-20 text-pink-400 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-white mb-4">Sadece Mobil 📱</h1>
          <p className="text-white/80 text-lg mb-2">Bu uygulama sadece mobil cihazlar için tasarlanmıştır.</p>
          <p className="text-white/60">Lütfen telefonunuzdan veya tabletinizden erişin.</p>
        </Card>
      </div>
    )
  }

  return <>{children}</>
}

export { MobileOnlyWrapper }
