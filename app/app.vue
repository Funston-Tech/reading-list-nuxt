<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import BookForm from './components/BookForm.vue'
import BookListItem from './components/BookListItem.vue'
import { useReadingList } from './composables/useReadingList'
import type { BookDraft } from './types/book'

const {
  books,
  isLoaded,
  storageError,
  loadBooks,
  addBook,
  updateBook,
  removeBook,
  setBookStatus,
} = useReadingList()

const editingId = ref<string | null>(null)
const editingBook = computed(
  () => books.value.find((book) => book.id === editingId.value) ?? null,
)
const statusCounts = computed(() => ({
  toRead: books.value.filter((book) => book.status === 'to-read').length,
  reading: books.value.filter((book) => book.status === 'reading').length,
  finished: books.value.filter((book) => book.status === 'finished').length,
}))

onMounted(loadBooks)

async function focusForm() {
  await nextTick()
  document.getElementById('book-title')?.focus()
}

function startAdd() {
  editingId.value = null
  void focusForm()
}

function startEdit(id: string) {
  editingId.value = id
  void focusForm()
}

function saveBook(draft: BookDraft) {
  if (editingId.value) {
    updateBook(editingId.value, draft)
  } else {
    addBook(draft)
  }
  editingId.value = null
}

function handleRemove(id: string) {
  if (editingId.value === id) editingId.value = null
  removeBook(id)
}
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <a class="wordmark" href="#" aria-label="Reading list home">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 6.5h8a4 4 0 0 1 4 4v15a4 4 0 0 0-4-4H5v-15Z" />
          <path d="M27 6.5h-8a4 4 0 0 0-4 4v15a4 4 0 0 1 4-4h8v-15Z" />
        </svg>
        <span>Reading list</span>
      </a>
      <a class="button button-primary header-action" href="#book-form" @click="startAdd">
        <span aria-hidden="true">+</span>
        Add a book
      </a>
    </header>

    <main>
      <section class="intro" aria-labelledby="page-title">
        <div>
          <p class="eyebrow">Your personal shelf</p>
          <h1 id="page-title">Books worth<br><em>your time.</em></h1>
          <p class="intro-copy">
            Keep track of what is next, what has your attention, and every story you have finished.
          </p>
        </div>

        <dl class="reading-stats" aria-label="Reading summary">
          <div>
            <dt>To read</dt>
            <dd>{{ statusCounts.toRead }}</dd>
          </div>
          <div>
            <dt>Reading</dt>
            <dd>{{ statusCounts.reading }}</dd>
          </div>
          <div>
            <dt>Finished</dt>
            <dd>{{ statusCounts.finished }}</dd>
          </div>
        </dl>
      </section>

      <div class="content-grid">
        <section class="shelf-section" aria-labelledby="shelf-heading">
          <div class="section-heading">
            <h2 id="shelf-heading">Your shelf</h2>
            <span>{{ books.length }} {{ books.length === 1 ? 'book' : 'books' }}</span>
          </div>

          <p v-if="storageError" class="storage-error" role="alert">
            {{ storageError }}
          </p>

          <div v-if="!isLoaded" class="loading-state" aria-live="polite">
            Opening your shelf…
          </div>

          <div v-else-if="books.length === 0" class="empty-state">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M10 10h10a6 6 0 0 1 6 6v23a6 6 0 0 0-6-6H10V10Z" />
              <path d="M38 10H28a6 6 0 0 0-6 6v23a6 6 0 0 1 6-6h10V10Z" />
            </svg>
            <h3>Your shelf is empty</h3>
            <p>Add a book you are looking forward to reading.</p>
            <a href="#book-form" @click="startAdd">Add your first book</a>
          </div>

          <ul v-else class="book-list" data-testid="book-list">
            <BookListItem
              v-for="book in books"
              :key="book.id"
              :book="book"
              @edit="startEdit(book.id)"
              @remove="handleRemove(book.id)"
              @update-status="setBookStatus(book.id, $event)"
            />
          </ul>
        </section>

        <aside id="book-form" class="form-panel" aria-labelledby="form-heading">
          <p class="eyebrow">{{ editingBook ? 'Make a change' : 'Grow your shelf' }}</p>
          <h2 id="form-heading">{{ editingBook ? 'Edit book' : 'Add a new book' }}</h2>
          <p class="form-intro">
            {{ editingBook ? 'Update the details below.' : 'A title and an author are all you need.' }}
          </p>
          <BookForm
            :book="editingBook"
            @save="saveBook"
            @cancel="editingId = null"
          />
          <p class="privacy-note">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="4" y="8" width="12" height="9" rx="2" />
              <path d="M7 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            Saved only in this browser.
          </p>
        </aside>
      </div>
    </main>

    <footer>
      <span>A quiet place for your next great read.</span>
      <span>Local to this device</span>
    </footer>
  </div>
</template>
