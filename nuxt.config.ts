export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'My Reading List',
      meta: [
        {
          name: 'description',
          content: 'A personal reading list saved in your browser.',
        },
      ],
    },
  },
})
