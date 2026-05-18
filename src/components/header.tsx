'use client'

import { PartyPopper, RotateCcw } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  winnerCount: number
  onReset: () => void
}

export function Header({ winnerCount, onReset }: HeaderProps) {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <PartyPopper className="h-5 w-5 text-primary" />
          <h1 className="font-bold text-lg tracking-tight">Family Day Lucky Draw</h1>
        </div>
        <div className="flex items-center gap-2">
          {winnerCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
