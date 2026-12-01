import { expect, test } from '@playwright/test'

test('book changes and an empty shelf survive browser reloads', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Books worth your time.' })).toBeVisible()
  await expect(page.getByTestId('book-card')).toHaveCount(3)

  await page.getByLabel('Title', { exact: true }).fill('The Glass Orchard')
  await page.getByLabel('Author', { exact: true }).fill('Elliot North')
  await page.getByLabel('Status', { exact: true }).selectOption('to-read')
  await page.getByRole('button', { name: 'Add book', exact: true }).click()

  await expect(page.getByTestId('book-card')).toHaveCount(4)
  await page.getByRole('button', { name: 'Edit The Glass Orchard', exact: true }).click()
  await page.getByLabel('Title', { exact: true }).fill('The Glass Orchard at Dusk')
  await page.getByLabel('Status', { exact: true }).selectOption('reading')
  await page.getByRole('button', { name: 'Save changes', exact: true }).click()
  await page
    .getByLabel('Status for The Glass Orchard at Dusk', { exact: true })
    .selectOption('finished')

  await page.reload()

  await expect(page.getByTestId('book-card')).toHaveCount(4)
  await expect(
    page.getByRole('heading', { name: 'The Glass Orchard at Dusk', exact: true }),
  ).toBeVisible()
  await expect(
    page.getByLabel('Status for The Glass Orchard at Dusk', { exact: true }),
  ).toHaveValue('finished')

  const cards = page.getByTestId('book-card')
  while ((await cards.count()) > 0) {
    await cards.first().getByRole('button', { name: /^Remove / }).click()
  }

  await expect(page.getByRole('heading', { name: 'Your shelf is empty' })).toBeVisible()
  await expect(cards).toHaveCount(0)

  await page.reload()

  await expect(page.getByRole('heading', { name: 'Your shelf is empty' })).toBeVisible()
  await expect(cards).toHaveCount(0)
  const saved = await page.evaluate(() =>
    window.localStorage.getItem('personal-reading-list.books.v1'),
  )
  expect(JSON.parse(saved ?? 'null')).toEqual([])
})
