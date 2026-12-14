import { test, expect } from '@playwright/test'
test('public pages SSR-first: first HTML contains content', async ({ request }) => {
  const cases = [ ['/', 'Интегратор детских кружков'], ['/faq', 'Частые вопросы'], ['/help', 'Центр помощи'], ['/articles', 'Статьи'], ['/articles/kak-vybrat-kruzhok', 'Как выбрать'] ]
  for (const [p, marker] of cases) { const r = await request.get(p); expect(r.status()).toBe(200); expect(await r.text()).toContain(marker) }
})
test('unique titles per page', async ({ request }) => {
  const titles = []
  for (const p of ['/', '/faq', '/help', '/articles']) { const html = await (await request.get(p)).text(); const m = html.match(/<title>([^<]*)<\/title>/); titles.push(m ? m[1] : '') }
  expect(new Set(titles).size).toBe(titles.length)
})
test('canonical + og present', async ({ request }) => {
  const html = await (await request.get('/articles/kak-vybrat-kruzhok')).text()
  expect(html).toContain('rel="canonical"'); expect(html).toContain('og:title'); expect(html).toContain('og:image')
})
test('404 for missing article', async ({ request }) => { const r = await request.get('/articles/does-not-exist'); expect(r.status()).toBe(404) })
test('robots + sitemap reachable', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text(); expect(robots).toContain('Sitemap:')
  const sitemap = await (await request.get('/sitemap.xml')).text(); expect(sitemap).toContain('<urlset')
})
test('no hydration mismatch on public pages', async ({ page }) => {
  const warnings = []
  page.on('console', m => { if (/hydration|mismatch/i.test(m.text())) warnings.push(m.text()) })
  for (const p of ['/', '/faq', '/help', '/articles']) { await page.goto(p); await page.waitForSelector('[data-hydrated="true"]') }
  expect(warnings).toEqual([])
})
