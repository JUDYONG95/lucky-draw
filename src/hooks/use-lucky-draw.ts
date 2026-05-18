'use client'

import { useState, useCallback, useRef } from 'react'
import { Participant, Prize, Winner } from '@/types'
import { defaultPrizes, sampleParticipants } from '@/data/defaults'

export function useLuckyDraw() {
  const [participants, setParticipants] = useState<Participant[]>(sampleParticipants)
  const [prizes, setPrizes] = useState<Prize[]>(defaultPrizes)
  const [winners, setWinners] = useState<Winner[]>([])
  const [currentWinner, setCurrentWinner] = useState<Winner | null>(null)
  const [drawing, setDrawing] = useState(false)
  const [showReveal, setShowReveal] = useState(false)
  const cycleTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const [cyclingName, setCyclingName] = useState('')

  const getAvailable = useCallback(
    (prizeId: string) => {
      const prize = prizes.find((p) => p.id === prizeId)
      if (!prize) return 0
      const drawn = winners.filter((w) => w.prizeId === prizeId).length
      return prize.count - drawn
    },
    [prizes, winners]
  )

  const remainingParticipants = participants.filter(
    (p) => !winners.some((w) => w.participantId === p.id)
  )

  const startDraw = useCallback(
    (prizeId: string) => {
      if (drawing) return

      const prize = prizes.find((p) => p.id === prizeId)
      if (!prize || remainingParticipants.length === 0) return

      const avail = prizes.find((p) => p.id === prizeId)
      if (!avail) return
      const drawn = winners.filter((w) => w.prizeId === prizeId).length
      if (drawn >= avail.count) return

      setDrawing(true)
      setShowReveal(false)
      setCurrentWinner(null)

      const pool = remainingParticipants
      let idx = 0
      cycleTimer.current = setInterval(() => {
        idx = (idx + 1) % pool.length
        setCyclingName(pool[idx].name)
      }, 60)
      setTimeout(() => {
        cycleTimer.current && setCyclingName('')

        if (cycleTimer.current) {
          clearInterval(cycleTimer.current)
          cycleTimer.current = null
        }
        const winnerIdx = Math.floor(Math.random() * pool.length)
        const selection = pool[winnerIdx]

        const newWinner: Winner = {
          id: `w${Date.now()}`,
          participantId: selection.id,
          participantName: selection.name,
          prizeId,
          prizeName: prize.name,
          drawnAt: new Date().toISOString(),
        }
        setCurrentWinner(newWinner)
        setShowReveal(true)
        setWinners((prev) => [...prev, newWinner])
        setDrawing(false)
      }, 3000)
    },
    [drawing, participants, prizes, winners, remainingParticipants]
  )

  const resetDraw = useCallback(() => {
    setWinners([])
    setCurrentWinner(null)
    setShowReveal(false)
    setDrawing(false)
    setCyclingName('')
    if (cycleTimer.current) {
      clearInterval(cycleTimer.current)
      cycleTimer.current = null
    }
  }, [])

  return {
    participants,
    prizes,
    winners,
    currentWinner,
    drawing,
    showReveal,
    cyclingName,
    getAvailable,
    startDraw,
    resetDraw,
    setParticipants,
  }
}
