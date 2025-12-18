"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Trophy, Brain, X } from "lucide-react"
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
  term: string
  definition: string
  options: string[]
}

const literaryTerms: Question[] = [
  {
    id: 1,
    term: "Metafor",
    definition: "Bir şeyi başka bir şeye benzetme sanatı",
    options: ["Metafor", "Teşbih", "Kinaye", "İstiare"],
  },
  {
    id: 2,
    term: "Aliterasyon",
    definition: "Aynı ünsüzün tekrarıyla oluşan ses uyumu",
    options: ["Asonans", "Aliterasyon", "Redif", "Kafiye"],
  },
  {
    id: 3,
    term: "Tamlama",
    definition: "İki veya daha fazla kelimenin yan yana gelerek yeni bir anlam oluşturması",
    options: ["Tamlama", "Tamlaç", "Sıfat", "Zarf"],
  },
  {
    id: 4,
    term: "Teşhis",
    definition: "Cansız varlıklara canlı özellikleri verme sanatı",
    options: ["Teşbih", "Teşhis", "Mecaz", "İntak"],
  },
  {
    id: 5,
    term: "Tezat",
    definition: "Zıt anlamlı kelimeleri bir arada kullanma sanatı",
    options: ["Tezat", "Mübalağa", "Tariz", "Tenasüp"],
  },
  {
    id: 6,
    term: "Mübâlağa",
    definition: "Bir şeyi olduğundan fazla gösterme sanatı",
    options: ["Mübalağa", "İrtibat", "Tezat", "Tenasüp"],
  },
  {
    id: 7,
    term: "Kinaye",
    definition: "Bir sözü hem gerçek hem mecazi anlamda kullanma sanatı",
    options: ["Kinaye", "Tevriye", "Mecaz", "İstiare"],
  },
  {
    id: 8,
    term: "Redif",
    definition: "Mısra sonlarında tekrar eden kelime veya kelime grupları",
    options: ["Redif", "Kafiye", "Vezin", "Aruz"],
  },
]

export default function LiteraryTermGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120)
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
    setTimeLeft(120)
    setSelectedAnswer(null)
    setAnsweredCorrect(false)
  }

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return

    setSelectedAnswer(answer)
    const isCorrect = answer === literaryTerms[currentQuestion].term

    if (isCorrect) {
      setScore(score + 10)
      setAnsweredCorrect(true)
    } else {
      setAnsweredCorrect(false)
    }

    setTimeout(() => {
      if (currentQuestion < literaryTerms.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setAnsweredCorrect(false)
      } else {
        setGameOver(true)
      }
    }, 1500)
  }

  const progress = ((currentQuestion + 1) / literaryTerms.length) * 100

  return (
    <MobileOnlyWrapper>
      {!gameStarted && (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4 dark:from-gray-900 dark:via-amber-950 dark:to-orange-950">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl">Edebi Terim Bilgisi</CardTitle>
              <p className="text-muted-foreground">Tanımlardan edebi terimleri bul!</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4 rounded-lg bg-muted p-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">120 Saniye</p>
                    <p className="text-sm text-muted-foreground">Terimleri bul</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-semibold">8 Terim</p>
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
                <Progress value={progress} className="mb-2" />
                <p className="text-sm text-muted-foreground">%{progress.toFixed(0)} Başarı</p>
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
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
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
                      Soru {currentQuestion + 1}/{literaryTerms.length}
                    </span>
                    <span>%{progress.toFixed(0)}</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg bg-muted p-6 text-center">
                  <p className="mb-2 text-sm text-muted-foreground">Bu tanım hangi edebi terime aittir?</p>
                  <p className="text-2xl font-semibold leading-relaxed">{literaryTerms[currentQuestion].definition}</p>
                </div>
                <div className="grid gap-3">
                  {literaryTerms[currentQuestion].options.map((option) => {
                    const isSelected = selectedAnswer === option
                    const isCorrect = option === literaryTerms[currentQuestion].term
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
