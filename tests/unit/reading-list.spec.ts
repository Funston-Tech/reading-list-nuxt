import { mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import App from '../../app/app.vue'
import { READING_LIST_STORAGE_KEY } from '../../app/composables/useReadingList'

let wrapper: VueWrapper | undefined

async function mountApp() {
  wrapper = mount(App)
  await nextTick()
  return wrapper
}

function savedBooks() {
  const saved = localStorage.getItem(READING_LIST_STORAGE_KEY)
  return saved === null ? null : JSON.parse(saved)
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  localStorage.clear()
})

describe('reading list', () => {
  it('seeds three books only when no saved list exists', async () => {
    const app = await mountApp()

    expect(app.findAll('[data-testid="book-card"]')).toHaveLength(3)
    expect(app.text()).toContain("The Clockmaker's Garden")
    expect(app.text()).toContain('Notes from a Quiet Orbit')
    expect(app.text()).toContain('A Field Guide to Rain')
    expect(savedBooks()).toHaveLength(3)
  })

  it('saves added, edited, moved, and removed books across visits', async () => {
    let app = await mountApp()

    await app.get('#book-title').setValue('  The Glass Orchard  ')
    await app.get('#book-author').setValue('  Elliot North  ')
    await app.get('#book-status').setValue('to-read')
    await app.get('form').trigger('submit')

    expect(app.findAll('[data-testid="book-card"]')).toHaveLength(4)
    expect(app.text()).toContain('The Glass Orchard')
    expect(app.text()).not.toContain('  The Glass Orchard  ')

    await app.get('button[aria-label="Edit The Glass Orchard"]').trigger('click')
    await app.get('#book-title').setValue('The Glass Orchard at Dusk')
    await app.get('#book-status').setValue('reading')
    await app.get('form').trigger('submit')
    await app
      .get('select[aria-label="Status for The Glass Orchard at Dusk"]')
      .setValue('finished')

    app.unmount()
    app = await mountApp()

    expect(app.text()).toContain('The Glass Orchard at Dusk')
    expect(app.find('button[aria-label="Edit The Glass Orchard"]').exists()).toBe(false)
    expect(
      app.get('select[aria-label="Status for The Glass Orchard at Dusk"]').element,
    ).toHaveProperty('value', 'finished')
    expect(savedBooks()).toHaveLength(4)

    await app
      .get('button[aria-label="Remove The Glass Orchard at Dusk"]')
      .trigger('click')
    app.unmount()
    app = await mountApp()

    expect(app.findAll('[data-testid="book-card"]')).toHaveLength(3)
    expect(app.text()).not.toContain('The Glass Orchard at Dusk')
    expect(savedBooks()).toHaveLength(3)
  })

  it('keeps the list empty after the last book is removed', async () => {
    let app = await mountApp()

    while (app.findAll('[data-testid="book-card"]').length > 0) {
      await app.get('button[aria-label^="Remove "]').trigger('click')
    }

    expect(app.text()).toContain('Your shelf is empty')
    expect(savedBooks()).toEqual([])

    app.unmount()
    app = await mountApp()

    expect(app.findAll('[data-testid="book-card"]')).toHaveLength(0)
    expect(app.text()).toContain('Your shelf is empty')
    expect(savedBooks()).toEqual([])
  })
})
