'use client'

import { Prize } from '@/types'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PrizeCardProps {
  prize: Prize
  available: number
  totalDrawn: number
  disabled: boolean
  onDraw: () => void
}

const colorMap = {
  gold: 'border-gold/40 shadow-gold/10 hover:shadow-gold/20',
  silver: 'border-silver/40 hover:shadow-sm',
  bronze: 'border-bronze/40 hover:shadow-sm',
  primary: 'border-primary/30',
  accent: 'border-accent/30',
}

export function PrizeCard({ prize, available, totalDrawn, disabled, onDraw }: PrizeCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border-2 bg-card p-5 transition-all duration-300',
        colorMap[prize.color],
        !disabled && prize.color === 'gold' && 'hover:shadow-xl hover:-translate-y-0.5'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-2xl">{prize.icon}</span>
          <h3 className="font-bold text-base mt-1">{prize.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{prize.description}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold">{available}</span>
          <span className="text-xs text-muted-foreground"> / {totalDrawn}</span>
        </div>
      </div>
      <Button
        className="w-full"
        size="sm"
        variant={prize.color === 'gold' ? 'gold' : 'default'}
        disabled={disabled || available <= 0}
        onClick={onDraw}
      >
        {available <= 0 ? 'All Drawn' : `Draw (${available} left)`}
      </Button>
    </div>
  )
}
