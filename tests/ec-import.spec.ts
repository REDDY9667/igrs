import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { readSheet, type Run } from '../src/ec/statement'

async function openReader(page: Page) {
  await page.goto('/')
  await page.getByRole('button', { name: 'English' }).press('Enter')
  await page.getByRole('link', { name: 'Read EC PDF' }).press('Enter')
  await expect(page.getByRole('link', { name: 'Open IGRS' }))
    .toHaveAttribute('href', 'https://registration.telangana.gov.in/EncumbranceSearch.htm')
}

test('read a selected PDF locally, change language, clear and reselect', async ({ page }) => {
  await openReader(page)
  const file = { name: 'private-test.pdf', mimeType: 'application/pdf', buffer: await readFile('public/ec-example.pdf') }
  const unexpected: string[] = []
  const origin = new URL(page.url()).origin
  page.on('request', request => {
    const url = new URL(request.url())
    if (url.origin !== origin || request.method() !== 'GET' || request.postData() ||
        /private-test|0012|Example%20SRO|\/api\/|ec-example\.pdf/.test(url.href)) {
      unexpected.push(request.method() + ' ' + url.pathname)
    }
  })
  const chooser = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Choose PDF' }).press('Enter')
  await (await chooser).setFiles(file)
  const rows = page.locator('.record')
  await expect(rows).toHaveCount(2)
  await expect(rows.first().getByRole('heading')).toHaveText('0012/2021')
  await expect(rows.first()).toContainText('Plot 42, Example Village')
  await expect(rows.first()).toContainText('Sale Deed')
  await expect(rows.first()).not.toContainText('Example Bank')
  await expect(rows.last()).toContainText('0034/2023')
  await expect(rows.last()).toContainText('07-08-2023 (R)')
  await expect(rows.last()).toContainText('Example Bank')
  await page.getByText('Read extracted page text').press('Enter')
  await expect(page.locator('.sheet details')).toContainText('Search period')
  await page.getByRole('button', { name: 'తెలుగు' }).click()
  await expect(rows.last()).toContainText('ఆస్తి')
  await expect(rows.last()).toContainText('Mortgage')
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
  await page.locator('.reader-bar button').press('Enter')
  await expect(page.getByText(/Example Bank/)).toHaveCount(0)
  await page.locator('input[type=file]').setInputFiles(file)
  await expect(rows).toHaveCount(2)
  await page.locator('.reader-bar a').press('Enter')
  await page.goBack()
  await expect(page.locator('input[type=file]')).toHaveCount(1)
  await expect(rows).toHaveCount(0)
  expect(await page.evaluate(() => [Object.keys(localStorage), Object.keys(sessionStorage)])).toEqual([['language'], []])
  expect(unexpected).toEqual([])
})

test('reach the example from the guide and cancel a pending read', async ({ page }) => {
  await page.goto('/#ec/portal')
  await page.getByRole('link', { name: 'EC PDF చదవండి' }).click()
  const example = page.getByRole('button', { name: 'నమూనా చూడండి' })
  let release!: () => void
  const pause = new Promise<void>(resolve => { release = resolve })
  await page.route('**/ec-example.pdf', async route => {
    await pause
    await route.continue()
  }, { times: 1 })
  const requested = page.waitForRequest('**/ec-example.pdf')
  await example.click()
  await requested
  await page.getByRole('button', { name: 'రద్దు చేయండి' }).press('Enter')
  release()
  await expect(page.locator('.record')).toHaveCount(0)
  await example.press('Enter')
  await expect(page.getByText(/కల్పిత వివరాలు/)).toBeVisible()
  await expect(page.locator('.record')).toHaveCount(2)
})

test('recover from incorrect, oversized, broken and image-only files', async ({ page, browser }) => {
  await openReader(page)
  const input = page.locator('input[type=file]')
  const fixture = await browser.newPage()
  await fixture.setContent('<svg width="200" height="130"><rect width="100" height="90"/></svg>')
  const image = await fixture.pdf()
  await fixture.setContent('<h1>Fictional receipt</h1>')
  const other = await fixture.pdf()
  await fixture.close()
  for (const [buffer, message] of [
    [Buffer.from('wrong file type'), 'valid EC PDF'],
    [Buffer.alloc(10 * 1024 * 1024 + 1), 'too large'],
    [Buffer.from('%PDF-1.7 damaged'), 'valid EC PDF'],
    [image, 'No selectable text'],
    [other, 'English EC heading'],
  ] as const) {
    await input.setInputFiles({ name: 'test.pdf', mimeType: 'application/pdf', buffer })
    await expect(page.getByRole('alert')).toContainText(message)
    await expect(page.locator('.record')).toHaveCount(0)
  }
  await page.getByRole('button', { name: 'Try an example' }).click()
  await expect(page.locator('.record')).toHaveCount(2)
})

test('show page text for unfamiliar layouts and flag unreadable pages', async ({ page, browser }) => {
  const fixture = await browser.newPage()
  await fixture.setContent('<h1>Encumbrance Certificate</h1><p>Fictional record 0058/2022</p>' +
    '<div style="break-before:page">Continuation 0062/2023</div>' +
    '<div style="break-before:page"><svg width="50" height="50"><circle r="16"/></svg></div>')
  const buffer = await fixture.pdf()
  await fixture.close()
  await openReader(page)
  await page.locator('input[type=file]').setInputFiles({ name: 'pages.pdf', mimeType: 'application/pdf', buffer })
  await expect(page.locator('.sheet')).toHaveCount(3)
  await expect(page.getByText(/Fictional record 0058/)).toBeVisible()
  await expect(page.getByText(/Continuation 0062/)).toBeVisible()
  await expect(page.getByText(/No selectable text/)).toBeVisible()
  await expect(page.locator('.record')).toHaveCount(0)
  await expect(page.getByText(/No entries|No matches/)).toHaveCount(0)
})

test('separate shuffled columns and leave ambiguous document references ungrouped', () => {
  const line = (y: number, values: string[]): Run[] =>
    values.map((text, i) => ({ text, x: i * 100, y, height: 10, width: 64 }))
  const rows = [
    ...line(10, ['Sl.No.', 'Description', 'Registration Date', 'Nature of deed', 'Name of Parties', 'Doc.No./Year']),
    ...line(40, ['1', 'Example plot', '12/01/2023', 'Sale', 'Ex A', '0031 / 2023']),
    ...line(90, ['2', 'Example plot', '12/02/2023', 'Gift', 'Cl B', '0032/2023 0033/2023']),
  ]
  const sheet = readSheet(rows.reverse())
  expect(sheet.entries.map(row => row.reference)).toEqual(['0031/2023'])
  expect(sheet.skipped).toBe(true)
  expect(sheet.text).toContain('0033/2023')
})
