"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, Play } from "lucide-react"
import { questionsByGrade } from "@/lib/game-data"
import MobileOnlyWrapper from "@/components/mobile-only-wrapper"

export default function EdebiyatKacisiPage() {
  const router = useRouter()
  const [grade, setGrade] = useState<string>("9")
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [currentLane, setCurrentLane] = useState(2)
  const [usedQuestionIndices, setUsedQuestionIndices] = useState<Set<number>>(new Set())
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timer, setTimer] = useState(30)
  const [answered, setAnswered] = useState(false)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [teacherDistance, setTeacherDistance] = useState(100)
  const [questions, setQuestions] = useState<any[]>([])
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false)
  const isCheckingAnswer = useRef(false)

  const touchStartRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const savedGrade = localStorage.getItem("userGrade") || "9"
    setGrade(savedGrade)

    const gradeQuestions = questionsByGrade[savedGrade as keyof typeof questionsByGrade] || questionsByGrade["9"]
    setQuestions(gradeQuestions)
  }, [])

  const getNextRandomQuestion = () => {
    if (usedQuestionIndices.size >= questions.length) {
      setUsedQuestionIndices(new Set())
    }

    let randomIndex: number
    do {
      randomIndex = Math.floor(Math.random() * questions.length)
    } while (usedQuestionIndices.has(randomIndex))

    setUsedQuestionIndices((prev) => new Set(prev).add(randomIndex))
    setCurrentQuestionIndex(randomIndex)
  }

  useEffect(() => {
    if (!gameStarted || gameOver || answered) return

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (!isCheckingAnswer.current && !answered) {
            checkAnswer()
          }
          return 30
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [gameStarted, gameOver, answered])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const interval = setInterval(() => {
      setTeacherDistance((prev) => {
        if (prev <= 0) {
          setGameOver(true)
          return 0
        }
        return prev - 0.5
      })
    }, 100)

    return () => clearInterval(interval)
  }, [gameStarted, gameOver])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setCurrentLane((prev) => Math.max(0, prev - 1))
      } else if (e.key === "ArrowRight") {
        setCurrentLane((prev) => Math.min(4, prev + 1))
      } else if (e.key === "ArrowUp") {
        checkAnswer()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [gameStarted, gameOver])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y

    if (deltaY < -50 && Math.abs(deltaY) > Math.abs(deltaX)) {
      checkAnswer()
      return
    }

    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        setCurrentLane((prev) => Math.min(4, prev + 1))
      } else {
        setCurrentLane((prev) => Math.max(0, prev - 1))
      }
    }
  }

  const handleNextQuestion = () => {
    isCheckingAnswer.current = false
    setAnswered(false)
    setShowCorrectAnswer(false)
    setTimer(30)
    getNextRandomQuestion()
    setCurrentLane(2)
  }

  const checkAnswer = () => {
    if (isCheckingAnswer.current || answered) {
      return
    }

    isCheckingAnswer.current = true
    setAnswered(true)

    const currentQuestion = questions[currentQuestionIndex]
    const isCorrect = currentLane === currentQuestion.correct

    setShowCorrectAnswer(true)

    if (isCorrect) {
      setScore((prev) => prev + 100)
      setTeacherDistance((prev) => Math.min(100, prev + 5))
    } else {
      setScore((prev) => prev - 100)
      setTeacherDistance((prev) => Math.max(0, prev - 10))
    }

    setTimeout(() => {
      handleNextQuestion()
    }, 1000)
  }

  const startGame = () => {
    setGameStarted(true)
    setGameOver(false)
    setScore(0)
    setTimer(30)
    setUsedQuestionIndices(new Set())
    const firstRandomIndex = Math.floor(Math.random() * questions.length)
    setCurrentQuestionIndex(firstRandomIndex)
    setUsedQuestionIndices(new Set([firstRandomIndex]))
    setTeacherDistance(100)
    setAnswered(false)
    setShowCorrectAnswer(false)
    setCurrentLane(2)
    isCheckingAnswer.current = false
  }

  const handleExit = () => {
    router.push("/dashboard")
  }

  if (questions.length === 0) {
    return (
      <MobileOnlyWrapper>
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900 flex items-center justify-center">
          <div className="text-white text-xl">Yükleniyor...</div>
        </div>
      </MobileOnlyWrapper>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const lanes = ["A", "B", "C", "D", "E"]

  return (
    <MobileOnlyWrapper>
      <div
        className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-pink-900 overflow-hidden relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          onClick={() => setShowExitDialog(true)}
          className="absolute top-4 right-4 z-50 bg-red-500/80 backdrop-blur-sm p-2 rounded-full text-white hover:bg-red-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {showExitDialog && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <Card className="bg-slate-800/90 border-purple-500/50 p-6 max-w-sm">
              <h3 className="text-xl font-bold text-white mb-4 text-center">Oyundan Çıkmak İstediğine Emin Misin?</h3>
              <div className="flex gap-3">
                <Button onClick={() => setShowExitDialog(false)} variant="outline" className="flex-1">
                  İptal
                </Button>
                <Button onClick={handleExit} variant="destructive" className="flex-1">
                  Çık
                </Button>
              </div>
            </Card>
          </div>
        )}

        {!gameStarted && !gameOver && (
          <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="bg-slate-800/90 backdrop-blur-sm border-purple-500/50 p-8 max-w-md">
              <h1 className="text-3xl font-bold text-white mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Edebiyat Kaçışı
              </h1>
              <p className="text-white/80 mb-6 text-center">
                Hoca seni yakalamadan tüm soruları doğru cevaplayarak kaç! Sağa-sola kaydırarak şıklar arasında geçiş
                yap. Her soruda 30 saniye süren var. Doğru cevaplar puan kazandırır!
              </p>
              <div className="space-y-4">
                <div className="bg-purple-500/20 p-4 rounded-lg">
                  <p className="text-white text-center">
                    <span className="font-bold text-purple-300">Sınıf:</span> {grade}. Sınıf
                  </p>
                </div>
                <Button onClick={startGame} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  <Play className="w-5 h-5 mr-2" />
                  Oyunu Başlat
                </Button>
              </div>
            </Card>
          </div>
        )}

        {gameOver && (
          <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="bg-slate-800/90 backdrop-blur-sm border-red-500/50 p-8 max-w-md">
              <h2 className="text-3xl font-bold text-red-400 mb-4 text-center">Oyun Bitti!</h2>
              <div className="space-y-4 text-center text-white">
                <p className="text-2xl">
                  Toplam Puan: <span className="font-bold text-yellow-400">{score}</span>
                </p>
                <p className="text-lg">Cevaplanan Soru: {usedQuestionIndices.size}</p>
                <div className="flex gap-3 mt-6">
                  <Button onClick={startGame} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500">
                    Tekrar Oyna
                  </Button>
                  <Button onClick={handleExit} variant="outline" className="flex-1 bg-transparent">
                    Çıkış
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {gameStarted && !gameOver && (
          <div className="relative h-screen overflow-hidden">
            <div className="absolute top-0 left-0 right-0 bg-slate-900/80 backdrop-blur-sm p-3 flex justify-between items-center z-40">
              <div className="text-white">
                <span className="font-bold">Puan:</span> {score}
              </div>
              <div className="text-white">
                <span className="font-bold">Soru:</span> #{usedQuestionIndices.size}
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
              <div
                className={`text-9xl font-black ${
                  timer <= 5 ? "text-red-500 animate-pulse" : "text-white/30"
                } drop-shadow-2xl`}
              >
                {timer}
              </div>
            </div>

            <div className="absolute top-20 left-0 right-0 z-20 px-4">
              <Card className="bg-slate-800/95 backdrop-blur-sm border-purple-500/50 p-4">
                <p className="text-white text-sm leading-relaxed">{currentQuestion.question}</p>
              </Card>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-slate-800 to-transparent">
              <div className="h-full flex relative">
                <div className="absolute inset-0 flex">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex-1 border-r border-white/20 relative overflow-hidden">
                      <div className="absolute inset-0 animate-scroll-down">
                        {[0, 1, 2, 3, 4].map((j) => (
                          <div key={j} className="h-20 border-b-2 border-dashed border-white/30" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {lanes.map((lane, index) => (
                  <div
                    key={lane}
                    className={`flex-1 relative flex items-end justify-center pb-8 transition-all ${
                      currentLane === index ? "bg-purple-500/20" : "bg-transparent"
                    }`}
                  >
                    <div
                      className={`absolute top-4 text-xl font-bold transition-all ${
                        showCorrectAnswer
                          ? index === currentQuestion.correct
                            ? "text-green-400 text-3xl"
                            : answered && currentLane === index
                              ? "text-red-400 text-3xl"
                              : "text-white/50"
                          : "text-white opacity-70"
                      }`}
                    >
                      {lane}
                    </div>

                    <div
                      className={`absolute top-16 text-xs text-center px-1 leading-tight transition-all ${
                        showCorrectAnswer
                          ? index === currentQuestion.correct
                            ? "text-green-300 font-bold"
                            : answered && currentLane === index
                              ? "text-red-300 font-bold"
                              : "text-white/50"
                          : "text-white"
                      }`}
                    >
                      {currentQuestion.options[index].replace(/^[A-E]\)\s*/, "")}
                    </div>
                  </div>
                ))}

                <div
                  className="absolute bottom-12 transition-all duration-200 ease-out z-30"
                  style={{
                    left: `${currentLane * 20 + 10}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  <div className="text-5xl animate-bounce">🏃</div>
                </div>

                <div
                  className="absolute bottom-12 transition-all duration-300 ease-out z-20"
                  style={{
                    left: `${currentLane * 20 + 10}%`,
                    transform: `translateX(-50%) translateY(${100 - teacherDistance}%)`,
                  }}
                >
                  <div className="text-5xl">👨‍🏫</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 left-0 right-0 text-center text-white/80 text-sm z-40 px-4">
              <div>⬅️ Sağa/Sola: Şık Seç ➡️</div>
              <div className="mt-1">⬆️ Yukarı Kaydır veya Yukarı Tuş: Cevabı Onayla</div>
            </div>
          </div>
        )}
      </div>
    </MobileOnlyWrapper>
  )
}
