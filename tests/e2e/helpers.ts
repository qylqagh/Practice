import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'
export async function gotoHydrated(page: Page, url: string) {
  await page.goto(url)
  await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
}
export async function openRequests(page: Page) { await gotoHydrated(page, '/requests') }
export async function login(page: Page, login: string, password: string) {
  for (let attempt = 0; attempt < 3; attempt++) {
    await gotoHydrated(page, '/login')
    await page.getByTestId('login').fill(login)
    await page.getByTestId('password').fill(password)
    await page.getByTestId('login-submit').click()
    try {
      await page.waitForURL(/dashboard/, { timeout: 45000 })
      await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
      return
    } catch { /* cold-start: повторяем */ }
  }
  throw new Error('login failed after 3 attempts')
}
export async function logout(page: Page) {
  for (let attempt = 0; attempt < 2; attempt++) {
    await page.getByTestId('logout').first().click()
    try {
      await expect(page).toHaveURL(/login/, { timeout: 15000 })
      await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
      return
    } catch { /* клик мог прийтись на ре-рендер: повторяем */ }
  }
  throw new Error('logout failed after 2 attempts')
}
