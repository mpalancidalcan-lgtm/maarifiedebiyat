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
    name: "Namık Kemal",
    bio: "Tanzimat döneminin en önemli şair ve yazarlarından. Vatan, hürriyet kavramlarını işlemiştir.",
    works: ["İntibah", "Vatan Yahut Silistre", "Cezmi", "Zavallı Çocuk"],
    learned: true,
  },
  {
    name: "Şinasi",
    bio: "Türk tiyatrosunun ve gazeteciliğinin öncüsü. İlk yerli tiyatro eserini yazmıştır.",
    works: ["Şair Evlenmesi", "Tercüman-ı Ahval"],
    learned: true,
  },
  {
    name: "Ziya Paşa",
    bio: "Tanzimat şairi ve düşünürü. Eleştirel yaklaşımıyla bilinir.",
    works: ["Terkib-i Bend", "Terci-i Bend", "Harabat"],
    learned: false,
  },
  {
    name: "Ahmet Mithat Efendi",
    bio: "Halkı aydınlatmayı amaçlayan romancı. Sade bir dil kullanmıştır.",
    works: ["Felatun Bey ile Rakım Efendi", "Hasan Mellah", "Henüz On Yedi Yaşında"],
    learned: false,
  },
]

export default function TanzimatPage() {
  const [selectedWriter, setSelectedWriter] = useState(writers[0])
  const learnedCount = writers.filter((w) => w.learned).length
  const progress = (learnedCount / writers.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950">
      <header className="border-b border-white/10 glass">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Maarif Edebiyat</span>
          </div>
          <Link href="/dashboard">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Geri
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Tanzimat Edebiyatı</h1>
          <p className="text-white/70">1860-1896 arası Türk edebiyatı dönemi</p>
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-white/70">İlerleme</span>
              <span className="font-semibold text-white">
                {learnedCount}/{writers.length} Yazar
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Yazarlar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {writers.map((writer) => (
                  <button
                    key={writer.name}
                    onClick={() => setSelectedWriter(writer)}
                    className={`flex w-full items-center gap-3 rounded-lg border border-white/10 p-3 text-left transition-colors hover:bg-white/10 ${
                      selectedWriter.name === writer.name ? "bg-white/10" : ""
                    }`}
                  >
                    {writer.learned ? (
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    ) : (
                      <Circle className="h-5 w-5 text-white/50" />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-white">{writer.name}</p>
                      <p className="text-xs text-white/60">{writer.works.length} eser</p>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="glass border-white/10">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-white">{selectedWriter.name}</CardTitle>
                    <CardDescription className="mt-2 text-white/70">{selectedWriter.bio}</CardDescription>
                  </div>
                  {selectedWriter.learned ? (
                    <Badge className="bg-green-600/20 text-green-300 border border-green-500/30">Öğrenildi</Badge>
                  ) : (
                    <Badge className="bg-purple-600/20 text-purple-300 border border-purple-500/30">Yeni</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="mb-3 font-semibold text-white">Eserleri</h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {selectedWriter.works.map((work) => (
                      <div key={work} className="rounded-lg border border-white/10 p-3 bg-white/5">
                        <p className="font-medium text-white">{work}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/games/yazar-eser" className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <Play className="mr-2 h-4 w-4" />
                      Oyunda Test Et
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent border-white/20 text-white hover:bg-white/10"
                  >
                    Öğrenildi Olarak İşaretle
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Tanzimat Edebiyatı Hakkında</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed">
                <p className="text-white/80">
                  Tanzimat Edebiyatı, 1860-1896 yılları arasında gelişen bir edebiyat hareketidir. Bu dönemde Batı
                  etkisi altında yeni türler ve anlayışlar ortaya çıkmıştır.
                </p>
                <div>
                  <h4 className="mb-2 font-semibold text-white">Önemli Özellikler:</h4>
                  <ul className="space-y-1 list-disc list-inside text-white/70">
                    <li>Batılı edebiyat türlerinin Türk edebiyatına girişi</li>
                    <li>Roman ve tiyatro türlerinin gelişimi</li>
                    <li>Vatan, hürriyet, toplumsal meseleler gibi temaların işlenmesi</li>
                    <li>Sade ve anlaşılır dil kullanımı</li>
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
