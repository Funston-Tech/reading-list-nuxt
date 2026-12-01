# Reading List

A small Nuxt app for keeping a personal reading list. Each book has a title, an author, and one of three statuses: **To read**, **Reading**, or **Finished**.

You can add books, edit their details, change their status directly from the shelf, and remove them. Three fictional titles appear on the first visit.

## Run locally

Use a Node.js version listed in `package.json` (Node.js 22.22.3 or newer in the 22.x line works).

```sh
npm ci
npm run dev
```

Open the local URL printed by Nuxt, normally <http://localhost:3000>.

## Browser storage

The list is saved in this browser's `localStorage` under `personal-reading-list.books.v1`. No server-side data store is used.

The starter titles are written only when no saved list exists. Removing every book saves an empty list, so the starter titles do not return after a reload. Clearing this site's browser storage starts the app fresh.

## Checks

Install the dependencies with `npm ci`, then run:

```sh
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

- `npm test` covers first-use seeding, adding, editing, status changes, removal, and persistence across remounts, including an empty list.
- `npm run test:e2e` starts Nuxt and exercises the same round trip in Chromium with browser reloads.
- `npm run build` creates the production Nuxt build.

These checks were run with Node.js 22.23.4: 3 unit tests passed, 1 browser test passed, and the production build completed successfully.
