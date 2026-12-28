import { expect, test } from '@playwright/test'

test('use the EC checklist in two languages and revisit it', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /ఈసీ/ }).click()
  const documentNumber = page.getByRole('checkbox').first()
  await documentNumber.check()
  await page.getByRole('button', { name: 'English' }).click()
  await expect(documentNumber).toBeChecked()
  await page.getByText('Can’t find your document number or SRO?').click()
  await expect(page.getByText(/MeeSeva/)).toBeVisible()
  await page.getByRole('link', { name: 'Show portal steps' }).click()
  const destination = page.getByRole('link', { name: /Open IGRS/ })
  await expect(destination).toHaveAttribute('href', 'https://registration.telangana.gov.in/EncumbranceSearch.htm')
  await expect(destination).toHaveAttribute('target', '_blank')
  await expect(page.getByRole('main').getByText(/CAPTCHA/)).toBeVisible()
  await page.getByRole('link', { name: 'Back to checklist' }).click()
  await expect(documentNumber).toBeChecked()
  await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked()
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['language'])
})

test('reach the official link from the Telugu guide without entering any data', async ({ page }) => {
  await page.goto('/#ec')
  await page.getByRole('link', { name: 'తర్వాతి దశ చూడండి' }).press('Enter')
  await expect(page.getByRole('link', { name: /IGRS/ })).toBeVisible()
  await expect(page.getByRole('link', { name: '1800 599 4788' })).toHaveAttribute('href', 'tel:18005994788')
  await expect(page.locator('input')).toHaveCount(0)
})
