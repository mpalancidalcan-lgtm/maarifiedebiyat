import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Trophy, Sparkles, BarChart3, BookMarked, Pen, Brain } from "lucide-react"
import { MobileOnlyWrapper } from "@/components/mobile-only-wrapper"

export default function HomePage() {
  return (
    <MobileOnlyWrapper>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl animate-float" />
          <div className="absolute -right-1/4 top-1/3 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl animate-float [animation-delay:1s]" />
          <div className="absolute left-1/2 bottom-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl animate-float [animation-delay:2s]" />
        </div>

        <div className="relative z-10">
          <header className="border-b border-white/10 glass">
            <div className="container mx-auto flex h-14 items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 shadow-lg shadow-purple-500/50 animate-glow">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="text-lg font-black bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                    Maarifiedebiyat
                  </span>
                  <p className="text-xs text-white/90 hidden sm:block">Eğitim Platformu</p>
                </div>
              </div>
              <nav className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10 text-sm px-3 py-2">
                    Giriş
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/50 text-white font-semibold text-sm px-3 py-2">
                    Kayıt
                  </Button>
                </Link>
              </nav>
            </div>
          </header>

          <section className="container mx-auto px-3 py-8 text-center">
            <div className="relative">
              <h1 className="text-balance text-3xl sm:text-4xl md:text-6xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent gradient-animate">
                  Maarifiedebiyat ile
                </span>
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent gradient-animate [animation-delay:0.5s]">
                  Edebiyatı Efsaneye Dönüştür
                </span>
              </h1>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl opacity-10 animate-float">📚</div>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm sm:text-base text-white leading-relaxed px-3">
              Maarifiedebiyat, MEB müfredatına uygun{" "}
              <span className="font-bold text-pink-300">interaktif oyunlarla</span> Türk edebiyatının tüm dönemlerini
              keşfetmenizi sağlar. Yazar-eser eşleştir, şiir tamamla, edebi terimleri öğren ve{" "}
              <span className="font-bold text-purple-300">YKS'de fark yarat!</span>
            </p>

            <div className="mt-6 flex flex-col gap-2 px-3">
              <Link href="/dashboard" className="w-full">
                <Button
                  size="lg"
                  className="w-full text-base px-6 py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-2xl shadow-purple-500/50 animate-glow"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Maceraya Başla
                </Button>
              </Link>
              <Link href="#features" className="w-full">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full text-base px-6 py-6 glass border-white/20 text-white hover:bg-white/10 bg-transparent"
                >
                  Keşfet
                </Button>
              </Link>
            </div>
          </section>

          <section id="features" className="container mx-auto px-3 py-8">
            <h2 className="text-center text-2xl font-black text-white mb-6 drop-shadow-lg">Özellikler</h2>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
              <Card className="glass border-purple-500/30 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-300 group">
                <CardHeader className="p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-purple-800 shadow-lg group-hover:scale-110 transition-transform">
                    <BookMarked className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="mt-3 text-base text-foreground">Edebiyat Odaklı</CardTitle>
                  <CardDescription className="text-sm text-foreground">
                    Tanzimat'tan Cumhuriyet'e tüm dönemler
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="glass border-pink-500/30 hover:border-pink-500/60 hover:shadow-2xl hover:shadow-pink-500/20 hover:-translate-y-2 transition-all duration-300 group">
                <CardHeader className="p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-600 to-rose-800 shadow-lg group-hover:scale-110 transition-transform">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="mt-3 text-base text-foreground">Oyunlaştırma</CardTitle>
                  <CardDescription className="text-sm text-foreground">
                    Puan kazan, seviye atla, rozetler topla
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="glass border-orange-500/30 hover:border-orange-500/60 hover:shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2 transition-all duration-300 group">
                <CardHeader className="p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-red-800 shadow-lg group-hover:scale-110 transition-transform">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="mt-3 text-base text-foreground">YKS Hazırlık</CardTitle>
                  <CardDescription className="text-sm text-foreground">TYT ve AYT edebiyat denemeleri</CardDescription>
                </CardHeader>
              </Card>

              <Card className="glass border-rose-500/30 hover:border-rose-500/60 hover:shadow-2xl hover:shadow-rose-500/20 hover:-translate-y-2 transition-all duration-300 group">
                <CardHeader className="p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-pink-800 shadow-lg group-hover:scale-110 transition-transform">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="mt-3 text-base text-foreground">İlerleme Takibi</CardTitle>
                  <CardDescription className="text-sm text-foreground">Güçlü ve zayıf dönemlerini gör</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </section>

          <section className="container mx-auto px-3 py-8">
            <h2 className="text-center text-2xl font-black text-white mb-6 drop-shadow-lg">Oyunlar</h2>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto">
              <Card className="glass border-purple-500/30 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="relative p-4">
                  <div className="text-center text-5xl mb-3 animate-float group-hover:scale-110 transition-transform">
                    📚
                  </div>
                  <CardTitle className="text-center text-base text-foreground">Yazar-Eser Eşleştirme</CardTitle>
                  <CardDescription className="text-center text-sm text-card-foreground">
                    Ünlü yazarları eserleriyle eşleştir
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="glass border-pink-500/30 hover:border-pink-500/60 hover:shadow-2xl hover:shadow-pink-500/30 hover:scale-105 transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="relative p-4">
                  <div className="text-center text-5xl mb-3 animate-float [animation-delay:0.5s] group-hover:scale-110 transition-transform">
                    <Pen className="h-12 w-12 mx-auto text-pink-400" />
                  </div>
                  <CardTitle className="text-center text-base text-foreground bg-card">Şiir Tamamla</CardTitle>
                  <CardDescription className="text-center text-sm text-foreground">
                    Ünlü şiirlerin eksik mısralarını bul
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="glass border-orange-500/30 hover:border-orange-500/60 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="relative p-4">
                  <div className="text-center text-5xl mb-3 animate-float [animation-delay:1s] group-hover:scale-110 transition-transform">
                    <Brain className="h-12 w-12 mx-auto text-orange-400" />
                  </div>
                  <CardTitle className="text-center text-base text-foreground">Edebi Terimler</CardTitle>
                  <CardDescription className="text-center text-sm text-foreground">
                    Tanımlardan terim bul, kavram öğren
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </section>

          <section className="container mx-auto px-3 py-8">
            <Card className="relative overflow-hidden border-0">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 gradient-animate" />
              <CardHeader className="relative text-center py-10">
                <div className="text-5xl mb-4 animate-float">🚀</div>
                <CardTitle className="text-2xl font-black text-white mb-3 px-3">Maarifiedebiyat ile Başla!</CardTitle>
                <CardDescription className="text-sm text-white/90 max-w-xl mx-auto px-3">
                  Hemen kaydol, Türk edebiyatının büyülü dünyasına dal ve YKS'de rakiplerini geride bırak!
                </CardDescription>
              </CardHeader>
              <CardContent className="relative flex justify-center pb-10 px-3">
                <Link href="/register" className="w-full max-w-xs">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full text-base px-8 py-6 bg-white text-purple-600 hover:bg-white/90 shadow-2xl hover:scale-105 transition-transform font-bold"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Ücretsiz Başla
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </MobileOnlyWrapper>
  )
}
