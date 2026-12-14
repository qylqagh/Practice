import { ARTICLES } from './shared/content/articles'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  runtimeConfig: { public: { siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000' } },
  imports: { dirs: ['composables', 'utils', 'stores', 'features/auth/composables', 'features/requests/composables', 'features/requests/stores', 'features/customers/composables', 'features/users/composables', 'features/comments/composables', 'features/notifications/composables', 'features/attachments/composables'] },
  components: ['~/components', { path: '~/features/requests/components', pathPrefix: false }],
  routeRules: {
    '/': { prerender: true },
    '/faq': { prerender: true },
    '/help': { prerender: true },
    '/articles': { prerender: true },
    '/articles/**': { prerender: true },
    '/login': { ssr: true, prerender: false },
    '/dashboard': { ssr: true, prerender: false, headers: { 'cache-control': 'no-store' } },
    '/requests/**': { ssr: true, prerender: false, headers: { 'cache-control': 'no-store' } },
    '/profile': { ssr: true, prerender: false, headers: { 'cache-control': 'no-store' } },
    '/users': { ssr: true, prerender: false, headers: { 'cache-control': 'no-store' } },
    '/notifications': { ssr: true, prerender: false, headers: { 'cache-control': 'no-store' } },
  },
  nitro: { prerender: { crawlLinks: false, routes: ['/', '/faq', '/help', '/articles', ...ARTICLES.map(a => '/articles/' + a.slug)] } },
})

