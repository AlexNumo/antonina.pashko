import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Локально /book, /ru і /ru/book відкриваються так само, як на сайті (там це робить vercel.json)
const openBook = (server) => {
  server.middlewares.use((req, _res, next) => {
    req.url = req.url.replace(/^\/(book|ru|ru\/book)(?=$|\?)/, '/$1/')
    next()
  })
}

// Вибір мови має спрацювати до появи сторінки, тому код стоїть на початку <head> українських сторінок
const autoLang = {
  name: 'auto-lang',
  transformIndexHtml(html) {
    if (!html.includes('<html lang="uk">')) return html
    const code = readFileSync('src/utils/autoLang.js', 'utf8').replace(/^\s*\/\/.*$\r?\n/gm, '')
    return html.replace('<meta charset="UTF-8" />', (meta) => `${meta}\n  <script>\n${code}  </script>`)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), { name: 'open-book', configureServer: openBook, configurePreviewServer: openBook }, autoLang],
  base: '/',
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        book: 'book/index.html',
        bookThanks: 'book/thanks.html',
        bookFailed: 'book/failed.html',
        mainRu: 'ru/index.html',
        bookRu: 'ru/book/index.html',
      },
    },
  },
})
