"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, ChevronLeft, Trophy } from "lucide-react"
import Link from "next/link"

export default function IslamiyetOncesiPage() {
  const topics = [
    {
      name: "Orhun Yazıtları",
      description: "Bilge Kağan ve Kültigin Yazıtları",
      progress: 0,
      games: 3,
    },
    {
      name: "Dede Korkut Hikâyeleri",
      description: "Oğuz destanları ve hikâyeleri",
      progress: 0,
      games: 3,
    },
    {
      name: "Divanü Lügat-it Türk",
      description: "Kaşgarlı Mahmut'un Türkçe sözlüğü",
      progress: 0,
      games: 3,
    },
    {
      name: "Kutadgu Bilig",
      description: "Yusuf Has Hacib'in mutluluk veren bilgi eseri",
      progress: 0,
      games: 3,
    },
  ]

  const writers = [
    {
      name: "Dede Korkut",
      period: "11-13. yüzyıl",
      works: ["Dede Korkut Hikâyeleri"],
      info: "Oğuz boylarının destanları ve hikâyelerini toplamış efsanevi şair",
    },
    {
      name: "Kaşgarlı Mahmut",
      period: "11. yüzyıl",
      works: ["Dîvânu Lugâti't-Türk"],
      info: "İlk Türkçe sözlük yazarı",
    },
    {
      name: "Yusuf Has Hacib",
      period: "11. yüzyıl",
      works: ["Kutadgu Bilig"],
      info: "Mutluluk veren bilgi anlamına gelen ilk didaktik eser",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">İslamiyet Öncesi Türk Edebiyatı</h1>
            <p className="text-purple-200">Türk edebiyatının kökleri ve ilk eserleri</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {topics.map((topic, i) => (
            <Card
              key={i}
              className="p-6 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl hover:scale-105 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{topic.name}</h3>
                  <p className="text-purple-200 text-sm mb-4">{topic.description}</p>
                  <div className="flex items-center gap-2 text-sm text-purple-300">
                    <Trophy className="h-4 w-4" />
                    <span>{topic.games} oyun</span>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-purple-200">İlerleme</span>
                  <span className="text-white font-bold">{topic.progress}%</span>
                </div>
                <Progress value={topic.progress} className="h-2 bg-white/20" />
              </div>
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white shadow-lg shadow-cyan-500/50">
                Konuyu Öğren
              </Button>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-8 w-8 text-cyan-400" />
            <h2 className="text-2xl font-bold text-white">Önemli Şairler ve Yazarlar</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {writers.map((writer, i) => (
              <Card key={i} className="p-6 bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                <h3 className="text-lg font-bold text-cyan-400 mb-2">{writer.name}</h3>
                <p className="text-sm text-purple-300 mb-3">{writer.period}</p>
                <p className="text-sm text-purple-200 mb-4">{writer.info}</p>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-white">Eserleri:</p>
                  {writer.works.map((work, j) => (
                    <p key={j} className="text-sm text-purple-200">
                      • {work}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
