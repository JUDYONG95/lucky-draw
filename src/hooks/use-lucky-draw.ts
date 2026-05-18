'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Participant, Prize, Winner } from '@/types'
import { defaultPrizes, sampleParticipants } from '@/data/defaults'

const PARTICIPANTS_KEY = 'lucky-draw-participants'

function loadParticipants(): Participant[] {
  if (typeof window === 'undefined') return sampleParticipants
  try {
    const stored = localStorage.getItem(PARTICIPANTS_KEY)
    if (stored) return JSON.parse(stored)
  } catch {}
  return sampleParticipants
}

export function useLuckyDraw() {
  const [participants, setParticipants] = useState<Participant[]>(loadParticipants)
  const [prizes, setPrizes] = useState<Prize[]>(defaultPrizes)
  const [winners, setWinners] = useState<Winner[]>([])
  const [currentWinner, setCurrentWinner] = useState<Winner | null>(null)
  const [drawing, setDrawing] = useState(false)
  const [showReveal, setShowReveal] = useState(false)
  const cycleTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const [cyclingName, setCyclingName] = useState('')

  useEffect(() => {
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants))
  }, [participants])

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

      const drawn = winners.filter((w) => w.prizeId === prizeId).length
      if (drawn >= prize.count) return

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
        if (cycleTimer.current) {
          clearInterval(cycleTimer.current)
          cycleTimer.current = null
        }
        setCyclingName('')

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

  const addParticipant = useCallback((name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    setParticipants((prev) => {
      if (prev.some((p) => p.name === trimmed)) return prev
      const id = `p${Date.now()}`
      return [...prev, { id, name: trimmed }]
    })
  }, [])

  const removeParticipant = useCallback((id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const importParticipants = useCallback((names: string[]) => {
    const unique = names
      .map((n) => n.trim())
      .filter((n) => n.length > 0)
      .filter((n, i, arr) => arr.indexOf(n) === i)
    setParticipants((prev) => {
      const existing = new Set(prev.map((p) => p.name))
      const newOnes = unique
        .filter((n) => !existing.has(n))
        .map((n) => ({ id: `p${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name: n }))
      return [...prev, ...newOnes]
    })
  }, [])

  const resetParticipants = useCallback(() => {
    setParticipants(sampleParticipants)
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
    addParticipant,
    removeParticipant,
    importParticipants,
    resetParticipants,
  }
}
