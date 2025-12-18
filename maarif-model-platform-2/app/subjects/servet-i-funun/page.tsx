"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ArrowLeft, CheckCircle, Circle, Play } from "lucide-react"

const writers = [
  {
    name: "Tevfik Fikret",
    bio: "Servet-i Fünun'un en önemli şairi. Toplumsal eleştiri ve lirizm ustası.",
    works: ["Şermin", "Haluk'un Bayramı", "Sis", "Promete"],
    learned: false,
  },
  {
    name: "Halit Ziya Uşaklıgil",
    bio: "Türk romanının en önemli isimlerinden. Gerçekçi ve ayrıntılı anlatım.",
    works: ["Mai ve Siyah", "Aşk-ı Memnu", "Kırık Hayatlar"],
    learned: false,
  },
  {
    name: "Cenap Şahabettin",
    bio: "Empresyonist şair. Duygu ve izlenimlerini işlemiştir.",
    works: ["Peri Kızı", "Sahil"],
    learned: false,
  },
  {
    name: "Mehmet Rauf",
    bio: "Roman ve hikaye yazarı. Psikolojik tahliller yapmıştır.",
    works: ["Eylül", "Genç Kız Kalbi"],
    learned: false,
  },
]

export default function ServetiFununPage() {
  const [selectedWriter, setSelectedWriter] = useState(writers[0])
  const learnedCount = writers.filter((w) => w.learned).length
  const progress = (learnedCount / writers.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 dark:from-gray-900 dark:via-amber-950 dark:to-rose-950">
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-600 to-rose-600">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">Maarif Edebiyat</span>
          </div>
          <Link href="/dashboard">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Geri
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Servet-i Fünun Edebiyatı</h1>
          <p className="text-muted-foreground">1896-1901 arası Türk edebiyatı dönemi</p>
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">İlerleme</span>
              <span className="font-semibold">
                {learnedCount}/{writers.length} Yazar
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Yazarlar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {writers.map((writer) => (
                  <button
                    key={writer.name}
                    onClick={() => setSelectedWriter(writer)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent ${
                      selectedWriter.name === writer.name ? "bg-accent" : ""
                    }`}
                  >
                    {writer.learned ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold">{writer.name}</p>
                      <p className="text-xs text-muted-foreground">{writer.works.length} eser</p>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{selectedWriter.name}</CardTitle>
                    <CardDescription className="mt-2">{selectedWriter.bio}</CardDescription>
                  </div>
                  {selectedWriter.learned ? <Badge variant="secondary">Öğrenildi</Badge> : <Badge>Yeni</Badge>}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="mb-3 font-semibold">Eserleri</h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {selectedWriter.works.map((work) => (
                      <div key={work} className="rounded-lg border p-3">
                        <p className="font-medium">{work}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/games/yazar-eser" className="flex-1">
                    <Button className="w-full">
                      <Play className="mr-2 h-4 w-4" />
                      Oyunda Test Et
                    </Button>
                  </Link>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Öğrenildi Olarak İşaretle
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Servet-i Fünun Edebiyatı Hakkında</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed">
                <p>
                  Servet-i Fünun, Tanzimat edebiyatından sonra gelen ve 1896-1901 yılları arasında etkin olan bir
                  edebiyat hareketidir. Sanat için sanat anlayışını benimsemiştir.
                </p>
                <div>
                  <h4 className="mb-2 font-semibold">Önemli Özellikler:</h4>
                  <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                    <li>Sanat için sanat anlayışı</li>
                    <li>Bireysel duygular ve estetik kaygılar</li>
                    <li>Ağır ve süslü bir dil kullanımı</li>
                    <li>Batılı edebiyattan etkilenme</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
