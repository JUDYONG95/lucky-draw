'use client'

import { Trophy } from 'lucide-react'
import { Winner } from '@/types'

interface WinnersListProps {
  winners: Winner[]
}

export function WinnersList({ winners }: WinnersListProps) {
  if (winners.length === 0) return null

  return (
    <div className="rounded-lg border border-border p-5">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="h-5 w-5 text-accent" />
        <h2 className="font-bold text-base">Winners ({winners.length})</h2>
      </div>
      <div className="space-y-2">
        {winners.map((w) => (
          <div
            key={w.id}
            className="flex items-center justify-between rounded-md bg-muted/50 px-4 py-2.5 text-sm"
          >
            <span className="font-medium">{w.participantName}</span>
            <span className="text-xs text-muted-foreground">{w.prizeName}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
