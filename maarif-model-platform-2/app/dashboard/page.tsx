import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Trophy, Sparkles, Flame, Star, ArrowRight } from "lucide-react"
import { MobileOnlyWrapper } from "@/components/mobile-only-wrapper"

export default function DashboardPage() {
  return (
    <MobileOnlyWrapper>
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950">
        {/* Header */}
        <header className="border-b border-white/10 glass">
          <div className="container mx-auto flex h-14 md:h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 shadow-lg shadow-purple-500/50">
                <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <span className="text-lg md:text-xl font-bold text-white hidden sm:inline">Maarifiedebiyat</span>
            </div>
            <nav className="flex items-center gap-2 md:gap-4">
              <Button
                variant="ghost"
                className="text-white hover:text-white hover:bg-white/10 text-sm md:text-base px-2 md:px-4"
              >
                Profilim
              </Button>
              <Button
                variant="ghost"
                className="text-white hover:text-white hover:bg-white/10 text-sm md:text-base px-2 md:px-4"
              >
                Çıkış
              </Button>
            </nav>
          </div>
        </header>

        <div className="container mx-auto px-3 py-4">
          {/* Welcome Section */}
          <div className="mb-4">
            <h1 className="text-xl font-bold text-white drop-shadow-lg">Hoş geldin, Edebiyat Sever!</h1>
            <p className="text-sm text-white/80">Bugün hangi eseri keşfetmeye hazırsın?</p>
          </div>

          {/* Stats Grid */}
          <div className="mb-4 grid gap-3 grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Toplam Puan</CardTitle>
                <Trophy className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3,280</div>
                <p className="text-xs text-muted-foreground">+240 bu hafta</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Öğrenilen Eser</CardTitle>
                <BookOpen className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">18 yazar tanındı</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Günlük Seri</CardTitle>
                <Flame className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12 gün</div>
                <p className="text-xs text-muted-foreground">Harika gidiyorsun!</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Seviye</CardTitle>
                <Star className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15</div>
                <Progress value={72} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader className="p-4">
                  <CardTitle className="text-base">Edebiyat Oyunları</CardTitle>
                  <CardDescription className="text-xs">Eğlenceli oyunlarla edebiyat öğren</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2 grid-cols-2 p-4 pt-0">
                  <Link href="/games/edebiyat-kacisi">
                    <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 border-purple-500/50">
                      <CardContent className="pt-4 pb-4 text-center px-2">
                        <div className="mb-2 text-3xl">🏃</div>
                        <h3 className="font-semibold text-sm">Edebiyat Kaçışı</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Subway Surfers</p>
                        <Badge className="mt-2 text-xs bg-gradient-to-r from-purple-500 to-pink-500">En Yeni</Badge>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/games/yazar-eser">
                    <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="pt-4 pb-4 text-center px-2">
                        <div className="mb-2 text-3xl">📚</div>
                        <h3 className="font-semibold text-sm">Yazar-Eser</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Eşleştirme</p>
                        <Badge className="mt-2 text-xs">Popüler</Badge>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/games/siir-tamamla">
                    <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="pt-4 pb-4 text-center px-2">
                        <div className="mb-2 text-3xl">✨</div>
                        <h3 className="font-semibold text-sm">Şiir Tamamla</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Mısra bulma</p>
                        <Badge className="mt-2 text-xs" variant="secondary">
                          Yeni
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/games/edebi-terim">
                    <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="pt-4 pb-4 text-center px-2">
                        <div className="mb-2 text-3xl">🧠</div>
                        <h3 className="font-semibold text-sm">Edebi Terimler</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Tanım bulma</p>
                      </CardContent>
                    </Card>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-4">
                  <CardTitle className="text-base">Edebiyat Dönemleri</CardTitle>
                  <CardDescription className="text-xs">Sınıfına uygun edebiyat dönemlerini keşfet</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 p-4 pt-0">
                  <PeriodCard period="Tanzimat Edebiyatı" progress={85} writers={8} href="/subjects/tanzimat" />
                  <PeriodCard period="Servet-i Fünun" progress={60} writers={6} href="/subjects/servet-i-funun" />
                  <PeriodCard period="Millî Edebiyat" progress={45} writers={7} href="/subjects/milli-edebiyat" />
                  <PeriodCard period="Cumhuriyet Edebiyatı" progress={30} writers={12} href="/subjects/cumhuriyet" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-4">
                  <CardTitle className="text-base">YKS Edebiyat Hazırlık</CardTitle>
                  <CardDescription className="text-xs">Üniversite sınavına özel edebiyat testleri</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 p-4 pt-0">
                  <Link href="/yks/tyt-edebiyat" className="block">
                    <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent">
                      <div>
                        <h3 className="font-semibold text-sm">TYT Edebiyat Deneme</h3>
                        <p className="text-xs text-muted-foreground">20 Soru • 40 Dakika</p>
                      </div>
                      <Badge className="text-xs">Yeni</Badge>
                    </div>
                  </Link>
                  <Link href="/yks/ayt-edebiyat" className="block">
                    <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent">
                      <div>
                        <h3 className="font-semibold text-sm">AYT Edebiyat Deneme</h3>
                        <p className="text-xs text-muted-foreground">24 Soru • 50 Dakika</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        Popüler
                      </Badge>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Activity */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Son Aktiviteler</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ActivityItem
                    title="Yazar-Eser Oyunu"
                    description="12/12 doğru eşleştirme"
                    time="1 saat önce"
                    points={120}
                  />
                  <ActivityItem title="Şiir Tamamla" description="8/10 mısra doğru" time="3 saat önce" points={80} />
                  <ActivityItem
                    title="Edebi Terimler"
                    description="Seviye 4 tamamlandı"
                    time="1 gün önce"
                    points={95}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Başarılar</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3">
                    <Trophy className="h-8 w-8 text-yellow-600" />
                    <span className="text-xs text-center">İlk Eser</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3">
                    <Flame className="h-8 w-8 text-orange-600" />
                    <span className="text-xs text-center">12 Gün Seri</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3">
                    <Sparkles className="h-8 w-8 text-rose-600" />
                    <span className="text-xs text-center">Şair Ustası</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3">
                    <BookOpen className="h-8 w-8 text-amber-600" />
                    <span className="text-xs text-center">10 Yazar</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3 opacity-50">
                    <Star className="h-8 w-8 text-gray-400" />
                    <span className="text-xs text-center">Kilitli</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-3 opacity-50">
                    <Star className="h-8 w-8 text-gray-400" />
                    <span className="text-xs text-center">Kilitli</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MobileOnlyWrapper>
  )
}

function PeriodCard({
  period,
  progress,
  writers,
  href,
}: {
  period: string
  progress: number
  writers: number
  href: string
}) {
  return (
    <Link href={href}>
      <div className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold">{period}</h3>
            <p className="text-sm text-muted-foreground">{writers} yazar</p>
            <Progress value={progress} className="mt-2 w-32" />
          </div>
        </div>
        <ArrowRight className="h-5 w-5 text-muted-foreground" />
      </div>
    </Link>
  )
}

function ActivityItem({
  title,
  description,
  time,
  points,
}: {
  title: string
  description: string
  time: string
  points: number
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
        <Trophy className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
      <Badge variant="secondary">+{points}</Badge>
    </div>
  )
}
