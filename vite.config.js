import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Локально /book відкривається так само, як на сайті (там це робить vercel.json)
const openBook = (server) => {
  server.middlewares.use((req, _res, next) => {
    req.url = req.url.replace(/^\/book(?=$|\?)/, '/book/')
    next()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), { name: 'open-book', configureServer: openBook, configurePreviewServer: openBook }],
  base: '/',
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        book: 'book/index.html',
        bookThanks: 'book/thanks.html',
        bookFailed: 'book/failed.html',
      },
    },
  },
})
