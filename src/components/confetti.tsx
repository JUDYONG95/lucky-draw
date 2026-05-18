'use client'

import { useEffect, useState } from 'react'

const COLORS = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43']
const SHAPES = ['■', '●', '▲', '★', '♦']

interface Piece {
  id: number
  x: number
  delay: number
  duration: number
  color: string
  shape: string
  size: number
}

export function Confetti({ active }: { active: boolean }) {
  const [pieces, setPieces] = useState<Piece[]>([])

  useEffect(() => {
    if (!active) {
      setPieces([])
      return
    }
    const generated: Piece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 2 + Math.random() * 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      size: 12 + Math.random() * 20,
    }))
    setPieces(generated)
    const timer = setTimeout(() => setPieces([]), 5000)
    return () => clearTimeout(timer)
  }, [active])

  if (pieces.length === 0) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute animate-spin-in"
          style={{
            left: `${p.x}%`,
            top: '-5%',
            fontSize: `${p.size}px`,
            color: p.color,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
          }}
        >
          {p.shape}
        </div>
      ))}
    </div>
  )
}
