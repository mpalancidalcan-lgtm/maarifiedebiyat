"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, ChevronLeft, Trophy } from "lucide-react"
import Link from "next/link"

export default function FecriAtiPage() {
  const topics = [
    {
      name: "Ahmet Haşim",
      description: "Sembolist şiir ve Piyale",
      progress: 0,
      games: 3,
    },
    {
      name: "Yakup Kadri Karaosmanoğlu",
      description: "Yaban ve toplumcu gerçekçilik",
      progress: 0,
      games: 3,
    },
    {
      name: "Refik Halit Karay",
      description: "Memleket Hikâyeleri",
      progress: 0,
      games: 3,
    },
  ]

  const writers = [
    {
      name: "Ahmet Haşim",
      period: "1884-1933",
      works: ["Piyale", "Göl Saatleri"],
      info: "Sembolizmin Türk edebiyatındaki temsilcisi",
    },
    {
      name: "Yakup Kadri Karaosmanoğlu",
      period: "1889-1974",
      works: ["Sodom ve Gomore", "Yaban", "Kiralık Konak"],
      info: "Toplumcu gerçekçi romancı",
    },
    {
      name: "Refik Halit Karay",
      period: "1888-1965",
      works: ["Memleket Hikâyeleri", "İstanbul'un Bir Yüzü"],
      info: "Mizah ve eleştiri ustası hikâyeci",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-pink-950 to-fuchsia-950">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Fecr-i Âti Edebiyatı</h1>
            <p className="text-pink-200">Gelecek şafağı ve sanat için sanat</p>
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
                  <p className="text-pink-200 text-sm mb-4">{topic.description}</p>
                  <div className="flex items-center gap-2 text-sm text-pink-300">
                    <Trophy className="h-4 w-4" />
                    <span>{topic.games} oyun</span>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-pink-200">İlerleme</span>
                  <span className="text-white font-bold">{topic.progress}%</span>
                </div>
                <Progress value={topic.progress} className="h-2 bg-white/20" />
              </div>
              <Button className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-600 hover:to-fuchsia-600 text-white shadow-lg shadow-pink-500/50">
                Konuyu Öğren
              </Button>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-8 w-8 text-pink-400" />
            <h2 className="text-2xl font-bold text-white">Fecr-i Âti Sanatçıları</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {writers.map((writer, i) => (
              <Card key={i} className="p-6 bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                <h3 className="text-lg font-bold text-pink-400 mb-2">{writer.name}</h3>
                <p className="text-sm text-pink-300 mb-3">{writer.period}</p>
                <p className="text-sm text-pink-200 mb-4">{writer.info}</p>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-white">Eserleri:</p>
                  {writer.works.map((work, j) => (
                    <p key={j} className="text-sm text-pink-200">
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
