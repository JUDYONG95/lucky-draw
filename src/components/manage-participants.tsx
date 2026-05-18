'use client'

import { useState } from 'react'
import { Users, Plus, X, Upload, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Participant } from '@/types'

interface ManageParticipantsProps {
  participants: Participant[]
  winners: Participant[]
  onAdd: (name: string) => void
  onRemove: (id: string) => void
  onImport: (names: string[]) => void
  onReset: () => void
}

export function ManageParticipants({
  participants,
  winners,
  onAdd,
  onRemove,
  onImport,
  onReset,
}: ManageParticipantsProps) {
  const [open, setOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [importText, setImportText] = useState('')
  const [showImport, setShowImport] = useState(false)

  const winnerIds = new Set(winners.map((w) => w.id))
  const eligible = participants.filter((p) => !winnerIds.has(p.id))

  const handleAdd = () => {
    onAdd(newName)
    setNewName('')
  }

  const handleImport = () => {
    const names = importText.split('\n').filter((n) => n.trim())
    onImport(names)
    setImportText('')
    setShowImport(false)
  }

  return (
    <div className="rounded-lg border border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-3 hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-sm">
            Participants ({eligible.length} eligible, {winners.length} won)
          </span>
        </div>
        <span className="text-xs text-muted-foreground">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="border-t border-border px-5 py-4 space-y-4">
          {/* Add single */}
          <div className="flex gap-2">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="Add participant name..."
              className="flex-1 border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring rounded-md"
            />
            <Button size="sm" onClick={handleAdd} disabled={!newName.trim()}>
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>

          {/* Import / Reset */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowImport(!showImport)}>
              <Upload className="h-4 w-4" />
              Import List
            </Button>
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RotateCcw className="h-4 w-4" />
              Reset to Sample
            </Button>
          </div>

          {showImport && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                Paste names, one per line:
              </p>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                rows={6}
                placeholder="Alice&#10;Benny&#10;Carol&#10;..."
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring rounded-md"
              />
              <Button size="sm" onClick={handleImport} disabled={!importText.trim()}>
                <Upload className="h-4 w-4" />
                Import {importText.split('\n').filter((n) => n.trim()).length} names
              </Button>
            </div>
          )}

          {/* Participant list */}
          <div className="max-h-48 overflow-y-auto space-y-1">
            {participants.length === 0 ? (
              <p className="text-xs text-muted-foreground py-4 text-center">
                No participants yet. Add names above or import a list.
              </p>
            ) : (
              participants.map((p) => {
                const hasWon = winnerIds.has(p.id)
                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-md px-3 py-1.5 text-sm ${
                      hasWon ? 'bg-muted/40 text-muted-foreground line-through' : 'hover:bg-muted/60'
                    }`}
                  >
                    <span>{p.name}{hasWon ? ' (winner)' : ''}</span>
                    <button
                      onClick={() => onRemove(p.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
