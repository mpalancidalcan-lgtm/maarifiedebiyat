"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, RotateCcw, Trophy, X } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { writersByPeriod, gradeTopics } from "@/lib/game-data"
import { MobileOnlyWrapper } from "@/components/mobile-only-wrapper"

type CardType = {
  id: number
  value: string
  matched: boolean
  flipped: boolean
}

export default function AuthorWorkMatchGame() {
  const [cards, setCards] = useState<CardType[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [timer, setTimer] = useState(0)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [userGrade, setUserGrade] = useState<string>("9")
  const [literaturePairs, setLiteraturePairs] = useState<Array<{ author: string; work: string }>>([])

  useEffect(() => {
    const grade = localStorage.getItem("userGrade") || "9"
    setUserGrade(grade)

    const gradeInfo = gradeTopics[grade as keyof typeof gradeTopics]
    const pairs: Array<{ author: string; work: string }> = []

    gradeInfo.periods.forEach((period) => {
      const writers = writersByPeriod[period as keyof typeof writersByPeriod]
      writers.forEach((writer) => {
        pairs.push({ author: writer.name, work: writer.works[0] })
      })
    })

    // Select 6 random pairs
    const shuffled = pairs.sort(() => 0.5 - Math.random())
    setLiteraturePairs(shuffled.slice(0, 6))
  }, [])

  useEffect(() => {
    if (literaturePairs.length > 0) {
      initializeGame()
    }
  }, [literaturePairs])

  useEffect(() => {
    if (gameWon) return
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [gameWon])

  const initializeGame = () => {
    const gameCards: CardType[] = []
    literaturePairs.forEach((pair, index) => {
      gameCards.push(
        { id: index * 2, value: pair.author, matched: false, flipped: false },
        { id: index * 2 + 1, value: pair.work, matched: false, flipped: false },
      )
    })
    setCards(shuffleArray(gameCards))
    setFlippedCards([])
    setMoves(0)
    setMatches(0)
    setGameWon(false)
    setTimer(0)
  }

  const shuffleArray = (array: CardType[]) => {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }

  const handleCardClick = (index: number) => {
    if (flippedCards.length === 2 || cards[index].matched || cards[index].flipped) return

    const newCards = [...cards]
    newCards[index].flipped = true
    setCards(newCards)

    const newFlipped = [...flippedCards, index]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(moves + 1)
      checkMatch(newFlipped[0], newFlipped[1])
    }
  }

  const checkMatch = (index1: number, index2: number) => {
    const card1 = cards[index1]
    const card2 = cards[index2]

    const isMatch = literaturePairs.some(
      (pair) =>
        (card1.value === pair.author && card2.value === pair.work) ||
        (card1.value === pair.work && card2.value === pair.author),
    )

    setTimeout(() => {
      const newCards = [...cards]
      if (isMatch) {
        newCards[index1].matched = true
        newCards[index2].matched = true
        const newMatches = matches + 1
        setMatches(newMatches)
        if (newMatches === literaturePairs.length) {
          setGameWon(true)
        }
      } else {
        newCards[index1].flipped = false
        newCards[index2].flipped = false
      }
      setCards(newCards)
      setFlippedCards([])
    }, 1000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (literaturePairs.length === 0) {
    return (
      <MobileOnlyWrapper>
        <div className="min-h-screen bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950 flex items-center justify-center">
          <div className="text-white text-2xl">Yükleniyor...</div>
        </div>
      </MobileOnlyWrapper>
    )
  }

  return (
    <MobileOnlyWrapper>
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950">
        <header className="border-b border-white/10 glass">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Maarif</span>
              <Badge className="ml-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white border-0">
                {userGrade}. Sınıf
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => setShowExitDialog(true)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Yazar-Eser Eşleştirme</h1>
              <p className="text-white/70">Yazarları eserleriyle eşleştir</p>
            </div>
            <Button
              onClick={initializeGame}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Yeniden Başla
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-4">
            <div className="lg:col-span-3">
              <div className="grid grid-cols-4 gap-4">
                {cards.map((card, index) => (
                  <Card
                    key={card.id}
                    className={`cursor-pointer transition-all duration-300 hover:scale-105 glass border-white/10 ${
                      card.flipped || card.matched ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white" : ""
                    }`}
                    onClick={() => handleCardClick(index)}
                  >
                    <CardContent className="flex h-32 items-center justify-center p-4">
                      <span
                        className={`text-center text-sm font-semibold leading-tight ${card.flipped || card.matched ? "text-white" : "text-white/90"}`}
                      >
                        {card.flipped || card.matched ? card.value : "📚"}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Card className="glass border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">İstatistikler</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-white/70">Hamle Sayısı</p>
                    <p className="text-3xl font-bold text-white">{moves}</p>
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Eşleşme</p>
                    <p className="text-3xl font-bold text-white">
                      {matches}/{literaturePairs.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Süre</p>
                    <p className="text-3xl font-bold text-white">{formatTime(timer)}</p>
                  </div>
                </CardContent>
              </Card>

              {gameWon && (
                <Card className="border-2 border-pink-500/50 glass">
                  <CardContent className="pt-6 text-center">
                    <Trophy className="mx-auto mb-4 h-12 w-12 text-yellow-400" />
                    <h3 className="mb-2 text-xl font-bold text-white">Tebrikler!</h3>
                    <p className="mb-4 text-sm text-white/70">
                      Oyunu {moves} hamlede {formatTime(timer)} sürede tamamladın!
                    </p>
                    <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                      +150 Puan Kazandın
                    </Badge>
                    <div className="flex gap-2">
                      <Button
                        onClick={initializeGame}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                      >
                        Tekrar Oyna
                      </Button>
                      <Link href="/dashboard" className="flex-1">
                        <Button
                          variant="outline"
                          className="w-full bg-transparent border-white/20 text-white hover:bg-white/10"
                        >
                          Ana Sayfa
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
          <AlertDialogContent className="bg-gray-900 border-white/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-white">Oyundan Çıkmak İstediğine Emin Misin?</AlertDialogTitle>
              <AlertDialogDescription className="text-white/70">
                İlerleme kaydedilmeyecek ve tüm puanları kaybedeceksin.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="bg-transparent border-white/20 text-white hover:bg-white/10">
                İptal
              </AlertDialogCancel>
              <AlertDialogAction className="bg-gradient-to-r from-purple-600 to-pink-600 text-white" asChild>
                <Link href="/dashboard">Çık</Link>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </MobileOnlyWrapper>
  )
}
