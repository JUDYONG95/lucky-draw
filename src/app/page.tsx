'use client'

import { Header } from '@/components/header'
import { PrizeCard } from '@/components/prize-card'
import { DrawStage } from '@/components/draw-stage'
import { WinnersList } from '@/components/winners-list'
import { ManageParticipants } from '@/components/manage-participants'
import { useLuckyDraw } from '@/hooks/use-lucky-draw'

export default function HomePage() {
  const {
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
  } = useLuckyDraw()

  const winnerParticipants = winners.map((w) => ({
    id: w.participantId,
    name: w.participantName,
  }))

  return (
    <>
      <Header winnerCount={winners.length} onReset={resetDraw} />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            🎉 Let the Games Begin!
          </h2>
          <p className="mt-2 text-muted-foreground">
            {participants.length} participants — draw a lucky winner!
          </p>
        </div>

        <div className="mb-6">
          <ManageParticipants
            participants={participants}
            winners={winnerParticipants}
            onAdd={addParticipant}
            onRemove={removeParticipant}
            onImport={importParticipants}
            onReset={resetParticipants}
          />
        </div>

        <div className="mb-10">
          <DrawStage
            drawing={drawing}
            cyclingName={cyclingName}
            showReveal={showReveal}
            currentWinner={currentWinner}
          />
        </div>

        <section className="mb-10">
          <h3 className="mb-4 font-semibold text-lg">Prize Tiers</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {prizes.map((prize) => (
              <PrizeCard
                key={prize.id}
                prize={prize}
                available={getAvailable(prize.id)}
                totalDrawn={prize.count}
                disabled={drawing}
                onDraw={() => startDraw(prize.id)}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-md">
          <WinnersList winners={winners} />
        </section>
      </main>
    </>
  )
}
