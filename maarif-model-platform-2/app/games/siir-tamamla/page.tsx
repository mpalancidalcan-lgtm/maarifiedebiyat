"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Trophy, Sparkles, X } from "lucide-react"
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
import { MobileOnlyWrapper } from "@/components/mobile-only-wrapper"

type Question = {
  id: number
  poem: string
  missing: string
  options: string[]
  correct: string
}

const poemQuestions: Question[] = [
  {
    id: 1,
    poem: "Bir kez daha _____ gelsen",
    missing: "yurduma",
    options: ["yurduma", "evime", "bana", "buraya"],
    correct: "yurduma",
  },
  {
    id: 2,
    poem: "Kardeşim _____ için öleceksin",
    missing: "insanlık",
    options: ["vatan", "özgürlük", "insanlık", "gelecek"],
    correct: "insanlık",
  },
  {
    id: 3,
    poem: "Salkım salkım _____ ağları",
    missing: "bulutu",
    options: ["dalları", "bulutu", "ırmağı", "yağmuru"],
    correct: "bulutu",
  },
  {
    id: 4,
    poem: "Garip benim _____ çektiğim",
    missing: "işkence",
    options: ["elem", "acı", "işkence", "dert"],
    correct: "işkence",
  },
  {
    id: 5,
    poem: "İstanbul'u _____ almışlar",
    missing: "dinliyorum",
    options: ["görmeden", "dinliyorum", "sevmeden", "bırakarak"],
    correct: "dinliyorum",
  },
  {
    id: 6,
    poem: "Sabır diyor _____",
    missing: "yaradan",
    options: ["annem", "hoca", "yaradan", "babam"],
    correct: "yaradan",
  },
  {
    id: 7,
    poem: "Yavaş yavaş _____ vurur kalbe damar damar",
    missing: "zehir",
    options: ["hasret", "zehir", "ümit", "hüzün"],
    correct: "zehir",
  },
  {
    id: 8,
    poem: "Seni _____ seni çok seven lerden",
    missing: "beklerken",
    options: ["görmeden", "özlerken", "beklerken", "tanımadan"],
    correct: "beklerken",
  },
]

export default function PoemCompletionGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(90)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [answeredCorrect, setAnsweredCorrect] = useState(false)
  const [showExitDialog, setShowExitDialog] = useState(false)

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameStarted, gameOver])

  const startGame = () => {
    setGameStarted(true)
    setGameOver(false)
    setScore(0)
    setCurrentQuestion(0)
    setTimeLeft(90)
    setSelectedAnswer(null)
    setAnsweredCorrect(false)
  }

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return

    setSelectedAnswer(answer)
    const isCorrect = answer === poemQuestions[currentQuestion].correct

    if (isCorrect) {
      setScore(score + 10)
      setAnsweredCorrect(true)
    } else {
      setAnsweredCorrect(false)
    }

    setTimeout(() => {
      if (currentQuestion < poemQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setAnsweredCorrect(false)
      } else {
        setGameOver(true)
      }
    }, 1500)
  }

  const progress = ((currentQuestion + 1) / poemQuestions.length) * 100

  return (
    <MobileOnlyWrapper>
      {!gameStarted && (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4 dark:from-gray-900 dark:via-amber-950 dark:to-orange-950">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl">Şiir Tamamla</CardTitle>
              <p className="text-muted-foreground">Türk edebiyatının şiirlerini tamamla!</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4 rounded-lg bg-muted p-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">90 Saniye</p>
                    <p className="text-sm text-muted-foreground">Şiirleri tamamla</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-semibold">8 Şiir</p>
                    <p className="text-sm text-muted-foreground">Her doğru +10 puan</p>
                  </div>
                </div>
              </div>
              <Button onClick={startGame} className="w-full" size="lg">
                Oyuna Başla
              </Button>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full bg-transparent">
                  Ana Sayfaya Dön
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}

      {gameOver && (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4 dark:from-gray-900 dark:via-amber-950 dark:to-orange-950">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <Trophy className="mx-auto mb-4 h-16 w-16 text-yellow-600" />
              <CardTitle className="text-3xl">Oyun Bitti!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-muted p-6 text-center">
                <p className="mb-2 text-sm text-muted-foreground">Toplam Puanın</p>
                <p className="mb-4 text-5xl font-bold text-primary">{score}</p>
                <Progress value={(score / (poemQuestions.length * 10)) * 100} className="mb-2" />
                <p className="text-sm text-muted-foreground">
                  {Math.round((score / (poemQuestions.length * 10)) * 100)}% Başarı
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="rounded-lg border p-4">
                  <p className="text-2xl font-bold">{currentQuestion + 1}</p>
                  <p className="text-sm text-muted-foreground">Cevaplanan</p>
                </div>
                <div className="rounded-lg border p-4">
                  <p className="text-2xl font-bold">{Math.round(score / 10)}</p>
                  <p className="text-sm text-muted-foreground">Doğru</p>
                </div>
              </div>
              <Badge className="w-full justify-center py-2" variant="secondary">
                +{score} Puan Kazandın!
              </Badge>
              <div className="flex gap-2">
                <Button onClick={startGame} className="flex-1">
                  Tekrar Oyna
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Ana Sayfa
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {!gameOver && gameStarted && (
        <div className="min-h-screen bg-gradient-to-br from-purple-950 via-rose-950 to-orange-950">
          <header className="border-b border-white/10 glass">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-600 to-orange-600">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Maarif</span>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="text-lg bg-white/10 text-white border-0">
                  <Clock className="mr-1 h-4 w-4" />
                  {timeLeft}s
                </Badge>
                <Badge className="text-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                  <Trophy className="mr-1 h-4 w-4" />
                  {score}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  onClick={() => setShowExitDialog(true)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </header>

          <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
            <Card className="w-full max-w-2xl">
              <CardHeader>
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
                    <span>
                      Soru {currentQuestion + 1}/{poemQuestions.length}
                    </span>
                    <span>%{progress.toFixed(0)}</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg bg-muted p-6 text-center">
                  <p className="mb-2 text-sm text-muted-foreground">Şiiri tamamla:</p>
                  <p className="text-2xl font-serif italic leading-relaxed">{poemQuestions[currentQuestion].poem}</p>
                </div>
                <div className="grid gap-3">
                  {poemQuestions[currentQuestion].options.map((option) => {
                    const isSelected = selectedAnswer === option
                    const isCorrect = option === poemQuestions[currentQuestion].correct
                    const showResult = selectedAnswer !== null

                    return (
                      <Button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        disabled={selectedAnswer !== null}
                        variant={isSelected ? (answeredCorrect ? "default" : "destructive") : "outline"}
                        className={`h-auto py-4 text-lg ${
                          showResult && isCorrect && !isSelected ? "border-green-500 bg-green-50 dark:bg-green-950" : ""
                        }`}
                      >
                        {option}
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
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
      )}
    </MobileOnlyWrapper>
  )
}
