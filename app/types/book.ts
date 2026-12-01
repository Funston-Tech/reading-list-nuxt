export const BOOK_STATUSES = [
  { value: 'to-read', label: 'To read' },
  { value: 'reading', label: 'Reading' },
  { value: 'finished', label: 'Finished' },
] as const

export type BookStatus = (typeof BOOK_STATUSES)[number]['value']

export interface Book {
  id: string
  title: string
  author: string
  status: BookStatus
}

export type BookDraft = Omit<Book, 'id'>
