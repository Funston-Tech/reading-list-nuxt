<script setup lang="ts">
import { computed } from 'vue'
import { BOOK_STATUSES } from '../types/book'
import type { Book, BookStatus } from '../types/book'

const props = defineProps<{
  book: Book
}>()

const emit = defineEmits<{
  edit: []
  remove: []
  updateStatus: [status: BookStatus]
}>()

const statusLabel = computed(
  () => BOOK_STATUSES.find((status) => status.value === props.book.status)?.label,
)

function updateStatus(event: Event) {
  const status = (event.target as HTMLSelectElement).value as BookStatus
  emit('updateStatus', status)
}
</script>

<template>
  <li class="book-card" data-testid="book-card">
    <div class="book-card-topline">
      <span class="status-badge" :class="`status-${book.status}`">
        {{ statusLabel }}
      </span>
      <span class="book-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M6 3.5h12v17l-6-3.7-6 3.7v-17Z" />
        </svg>
      </span>
    </div>

    <div class="book-details">
      <h3>{{ book.title }}</h3>
      <p>by {{ book.author }}</p>
    </div>

    <div class="book-card-footer">
      <label class="status-select">
        <span class="visually-hidden">Status for {{ book.title }}</span>
        <select
          :value="book.status"
          :aria-label="`Status for ${book.title}`"
          @change="updateStatus"
        >
          <option
            v-for="option in BOOK_STATUSES"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
      </label>

      <div class="card-actions">
        <button
          class="text-button"
          type="button"
          :aria-label="`Edit ${book.title}`"
          @click="emit('edit')"
        >
          Edit
        </button>
        <button
          class="text-button text-button-danger"
          type="button"
          :aria-label="`Remove ${book.title}`"
          @click="emit('remove')"
        >
          Remove
        </button>
      </div>
    </div>
  </li>
</template>
