import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'
export async function gotoHydrated(page: Page, url: string) {
  await page.goto(url)
  await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
}
export async function openRequests(page: Page) { await gotoHydrated(page, '/requests') }
export async function login(page: Page, login: string, password: string) {
  await gotoHydrated(page, '/login')
  await page.getByTestId('login').fill(login)
  await page.getByTestId('password').fill(password)
  await page.getByTestId('login-submit').click()
  await page.waitForURL(/dashboard/, { timeout: 30000 })
  await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
}
export async function logout(page: Page) {
  await page.getByTestId('logout').first().click()
  await expect(page).toHaveURL(/login/, { timeout: 15000 })
  await page.waitForSelector('[data-hydrated="true"]', { timeout: 30000 })
}
