import type { Book } from '../types/book'

export function createSeedBooks(): Book[] {
  return [
    {
      id: 'seed-clockmakers-garden',
      title: "The Clockmaker's Garden",
      author: 'Mara Ellison',
      status: 'reading',
    },
    {
      id: 'seed-quiet-orbit',
      title: 'Notes from a Quiet Orbit',
      author: 'Theo Bennett',
      status: 'to-read',
    },
    {
      id: 'seed-field-guide-rain',
      title: 'A Field Guide to Rain',
      author: 'Ines Calder',
      status: 'finished',
    },
  ]
}
