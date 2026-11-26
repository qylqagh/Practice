export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  vite: {
    server: {
      watch: { ignored: ['**/.vs/**', '**/.git/**', '**/node_modules/**'] }
    }
  }
})