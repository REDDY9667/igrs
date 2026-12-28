import { test, expect } from '@playwright/test'

test('choose a language and reach EC search by keyboard', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'te')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('భూమి')
  const english = page.getByRole('button', { name: 'English' })
  await english.focus()
  await page.keyboard.press('Enter')
  await expect(english).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Tab')
  const link = page.getByRole('link', { name: /Start EC search/ })
  await expect(link).toBeFocused()
  await expect(link).toHaveAttribute('href', 'https://registration.telangana.gov.in/EncumbranceSearch.htm')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('land records')
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
})
