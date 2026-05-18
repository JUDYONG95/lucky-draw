'use client'

import { Sparkles, PartyPopper } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Winner } from '@/types'
import { Confetti } from '@/components/confetti'

interface DrawStageProps {
  drawing: boolean
  cyclingName: string
  showReveal: boolean
  currentWinner: Winner | null
}

export function DrawStage({ drawing, cyclingName, showReveal, currentWinner }: DrawStageProps) {
  return (
    <div className="relative flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted bg-muted/20 p-8">
      {!drawing && !showReveal && (
        <div className="text-center">
          <Sparkles className="mx-auto h-10 w-10 text-muted-foreground/50" />
          <p className="mt-4 text-lg text-muted-foreground">
            Select a prize tier and click <strong>Draw</strong> to find a winner!
          </p>
        </div>
      )}

      {drawing && (
        <div className="text-center animate-pulse">
          <div className="mb-4 flex items-center justify-center gap-3">
            <PartyPopper className="h-8 w-8 text-accent" />
            <PartyPopper className="h-8 w-8 text-primary" />
            <PartyPopper className="h-8 w-8 text-accent" />
          </div>
          <div className="overflow-hidden rounded-lg border-2 border-primary/30 bg-card px-8 py-4">
            <p className="text-4xl font-bold tracking-wider animate-in">
              {cyclingName || '...'}
            </p>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Drawing...</p>
        </div>
      )}

      {showReveal && currentWinner && (
        <div className="text-center animate-reveal">
          <Confetti active={true} />
          <div
            className={cn(
              'mx-auto mb-6 inline-flex items-center justify-center rounded-full p-4',
              currentWinner.prizeId === 'grand'
                ? 'animate-pulse-glow bg-gold/20'
                : 'bg-primary/10'
            )}
          >
            <PartyPopper
              className={cn(
                'h-12 w-12',
                currentWinner.prizeId === 'grand' ? 'text-gold' : 'text-primary'
              )}
            />
          </div>
          <div className="mx-auto max-w-md rounded-xl border-2 border-primary/30 bg-card px-8 py-6">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-1">
              {currentWinner.prizeName}
            </p>
            <p className="text-5xl font-bold tracking-tight animate-spin-in">
              {currentWinner.participantName}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
