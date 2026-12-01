<script setup lang="ts">
import { ref, watch } from 'vue'
import { BOOK_STATUSES } from '../types/book'
import type { Book, BookDraft, BookStatus } from '../types/book'

const props = defineProps<{
  book: Book | null
}>()

const emit = defineEmits<{
  save: [draft: BookDraft]
  cancel: []
}>()

const title = ref('')
const author = ref('')
const status = ref<BookStatus>('to-read')
const error = ref('')

function resetForm() {
  title.value = props.book?.title ?? ''
  author.value = props.book?.author ?? ''
  status.value = props.book?.status ?? 'to-read'
  error.value = ''
}

watch(() => props.book, resetForm, { immediate: true })

function submitForm() {
  if (!title.value.trim() || !author.value.trim()) {
    error.value = 'Enter both a title and an author.'
    return
  }

  emit('save', {
    title: title.value,
    author: author.value,
    status: status.value,
  })

  if (!props.book) resetForm()
}
</script>

<template>
  <form class="book-form" @submit.prevent="submitForm">
    <div class="field">
      <label for="book-title">Title</label>
      <input
        id="book-title"
        v-model="title"
        name="title"
        type="text"
        maxlength="160"
        autocomplete="off"
        placeholder="What are you reading?"
        required
      >
    </div>

    <div class="field">
      <label for="book-author">Author</label>
      <input
        id="book-author"
        v-model="author"
        name="author"
        type="text"
        maxlength="120"
        autocomplete="off"
        placeholder="Who wrote it?"
        required
      >
    </div>

    <div class="field">
      <label for="book-status">Status</label>
      <select id="book-status" v-model="status" name="status">
        <option
          v-for="option in BOOK_STATUSES"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
    </div>

    <p v-if="error" class="form-error" role="alert">{{ error }}</p>

    <div class="form-actions">
      <button class="button button-primary" type="submit">
        {{ book ? 'Save changes' : 'Add book' }}
      </button>
      <button
        v-if="book"
        class="button button-quiet"
        type="button"
        @click="emit('cancel')"
      >
        Cancel
      </button>
    </div>
  </form>
</template>
