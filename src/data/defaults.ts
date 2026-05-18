import { Prize } from '@/types'

export const defaultPrizes: Prize[] = [
  {
    id: 'grand',
    name: 'Grand Prize',
    description: 'The ultimate lucky winner of the day!',
    count: 1,
    color: 'gold',
    icon: '👑',
  },
  {
    id: 'first',
    name: '1st Prize',
    description: 'Amazing luck — almost the grand winner!',
    count: 2,
    color: 'silver',
    icon: '🥇',
  },
  {
    id: 'second',
    name: '2nd Prize',
    description: 'Great prize for a great day!',
    count: 3,
    color: 'bronze',
    icon: '🥈',
  },
  {
    id: 'third',
    name: '3rd Prize',
    description: 'Lucky you — consolation never felt so good!',
    count: 5,
    color: 'accent',
    icon: '🥉',
  },
  {
    id: 'lucky',
    name: 'Lucky Draw',
    description: 'Everyone loves a lucky surprise!',
    count: 10,
    color: 'primary',
    icon: '🎁',
  },
]

export const sampleParticipants = [
  'Alice Tan', 'Benny Lim', 'Carol Neo', 'David Ong', 'Evelyn Goh',
  'Frank Lee', 'Grace Teo', 'Henry Chua', 'Iris Koh', 'Jack Sim',
  'Karen Ng', 'Leo Poh', 'Megan Foo', 'Nathan Yeo', 'Olive Toh',
  'Patrick Hew', 'Queenie Lam', 'Ryan Pek', 'Sarah See', 'Terry Kwan',
].map((name, i) => ({ id: `p${i + 1}`, name }))
