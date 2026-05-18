export interface Prize {
  id: string
  name: string
  description: string
  count: number
  color: 'gold' | 'silver' | 'bronze' | 'primary' | 'accent'
  icon: string
}

export interface Participant {
  id: string
  name: string
}

export interface Winner {
  id: string
  participantId: string
  participantName: string
  prizeId: string
  prizeName: string
  drawnAt: string
}
