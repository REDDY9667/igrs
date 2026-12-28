import { test, expect } from '@playwright/test'

test('open help, read about an empty search and return to the same task', async ({ page }) => {
  await page.goto('/#ec')
  await page.getByRole('checkbox').first().check()
  await page.getByRole('button', { name: 'English' }).click()
  const help = page.getByRole('button', { name: 'Help' })
  await help.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByText('Why is my EC search empty?').press('Enter')
  await expect(dialog.getByText(/rule out debts/)).toBeVisible()
  await expect(dialog.getByRole('link', { name: /Bhu Bharati/ })).toHaveAttribute('href', 'tel:+914029313999')
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(help).toBeFocused()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
})

test('fit a small phone in Telugu and English', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await page.getByRole('button', { name: 'సహాయం' }).click()
  await page.getByRole('button', { name: 'మూసివేయండి' }).click()
  for (const language of ['తెలుగు', 'English']) {
    await page.getByRole('button', { name: language }).click()
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
  }
})
