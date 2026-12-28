import { test, expect } from '@playwright/test'

const services = [
  ['ec', 'https://registration.telangana.gov.in/EncumbranceSearch.htm', 'Encumbrance Certificate'],
  ['land', 'https://bhubharati.telangana.gov.in/login', 'Land records'],
  ['copy', 'https://registration.telangana.gov.in/certifiedCopy.htm', 'Certified copy'],
] as const

for (const [route, destination, title] of services) {
  test('use the ' + route + ' service from the Telugu homepage', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('region').locator('a[href="#' + route + '"]').click()
    await expect(page.getByRole('checkbox')).toHaveCount(3)
    await page.getByRole('button', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(title)
    await page.getByRole('link', { name: 'Show portal steps' }).press('Enter')
    const portal = page.getByRole('link', { name: /^Open / })
    await expect(portal).toHaveAttribute('href', destination)
    await expect(portal).toHaveAttribute('rel', 'noopener noreferrer')
    await page.getByRole('button', { name: 'తెలుగు' }).click()
    await expect(page.locator('a[target="_blank"]')).toHaveAttribute('href', destination)
    await page.getByRole('link', { name: 'భూమి మిత్ర', exact: true }).click()
    await expect(page.getByRole('region').getByRole('link')).toHaveCount(3)
  })
}
