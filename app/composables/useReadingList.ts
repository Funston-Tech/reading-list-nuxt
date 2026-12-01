import { ref } from 'vue'
import { createSeedBooks } from '../data/seedBooks'
import { BOOK_STATUSES } from '../types/book'
import type { Book, BookDraft, BookStatus } from '../types/book'

export const READING_LIST_STORAGE_KEY = 'personal-reading-list.books.v1'

function isBook(value: unknown): value is Book {
  if (!value || typeof value !== 'object') return false

  const book = value as Record<string, unknown>
  return (
    typeof book.id === 'string' &&
    typeof book.title === 'string' &&
    typeof book.author === 'string' &&
    BOOK_STATUSES.some((status) => status.value === book.status)
  )
}

function parseStoredBooks(raw: string): Book[] {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed) || !parsed.every(isBook)) {
    throw new Error('Invalid reading list data')
  }
  return parsed
}

function normalizeDraft(draft: BookDraft): BookDraft {
  return {
    title: draft.title.trim(),
    author: draft.author.trim(),
    status: draft.status,
  }
}

export function useReadingList() {
  const books = ref<Book[]>([])
  const isLoaded = ref(false)
  const storageError = ref('')

  function persistBooks() {
    try {
      window.localStorage.setItem(
        READING_LIST_STORAGE_KEY,
        JSON.stringify(books.value),
      )
      storageError.value = ''
    } catch {
      storageError.value =
        'Changes cannot be saved in this browser. They will last only for this visit.'
    }
  }

  function loadBooks() {
    if (typeof window === 'undefined') return

    storageError.value = ''
    try {
      const saved = window.localStorage.getItem(READING_LIST_STORAGE_KEY)
      if (saved === null) {
        books.value = createSeedBooks()
        persistBooks()
      } else {
        books.value = parseStoredBooks(saved)
      }
    } catch {
      books.value = createSeedBooks()
      storageError.value =
        'The saved list could not be read. A starter list is shown for this visit.'
    } finally {
      isLoaded.value = true
    }
  }

  function addBook(draft: BookDraft) {
    const book = normalizeDraft(draft)
    if (!book.title || !book.author) return

    books.value.unshift({ id: crypto.randomUUID(), ...book })
    persistBooks()
  }

  function updateBook(id: string, draft: BookDraft) {
    const updated = normalizeDraft(draft)
    if (!updated.title || !updated.author) return

    books.value = books.value.map((book) =>
      book.id === id ? { id, ...updated } : book,
    )
    persistBooks()
  }

  function removeBook(id: string) {
    books.value = books.value.filter((book) => book.id !== id)
    persistBooks()
  }

  function setBookStatus(id: string, status: BookStatus) {
    books.value = books.value.map((book) =>
      book.id === id ? { ...book, status } : book,
    )
    persistBooks()
  }

  return {
    books,
    isLoaded,
    storageError,
    loadBooks,
    addBook,
    updateBook,
    removeBook,
    setBookStatus,
  }
}
