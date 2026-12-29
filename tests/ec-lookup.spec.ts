import { expect, test, type Page } from '@playwright/test'

const example = {
  documentNumber: '0012', registrationYear: '2021', sro: 'Example SRO',
  fromDate: '2020-01-01', toDate: '2024-12-31',
}

async function openLookup(page: Page) {
  await page.route('**/api/ec/status', route => route.fulfill({ json: { mode: 'enabled' } }))
  await page.goto('/#ec/lookup')
  await page.getByRole('button', { name: 'English' }).click()
  for (const [key, value] of Object.entries(example)) {
    await page.locator('input[name="' + key + '"]').fill(value)
  }
}

test('use the IGRS guide without collecting details when access is pending', async ({ page }) => {
  await page.route('**/api/ec/status', route => route.fulfill({ json: { mode: 'unavailable' } }))
  await page.goto('/#ec/lookup')
  await expect(page.getByRole('status')).toContainText('అందుబాటులో లేవు')
  await expect(page.locator('input')).toHaveCount(0)
  await page.getByRole('link', { name: /IGRS/ }).press('Enter')
  await expect(page.getByRole('checkbox')).toHaveCount(3)
})

test('post one search, preserve the number and display only explicit no matches', async ({ page }) => {
  await openLookup(page)
  const requests: unknown[] = []
  await page.route('**/api/ec/lookup', route => {
    const req = route.request()
    expect(req.method()).toBe('POST')
    expect(new URL(req.url()).search).toBe('')
    requests.push(req.postDataJSON())
    return route.fulfill({ json: { search: example, complete: true, outcome: 'no_matches', entries: [] } })
  })
  const submit = page.getByRole('button', { name: 'Fetch EC details' })
  await page.getByLabel('From date').fill('2025-01-01')
  await submit.press('Enter')
  await expect(page.getByRole('alert')).toContainText('date range')
  expect(requests).toHaveLength(0)
  await page.getByLabel('From date').fill(example.fromDate)
  await submit.press('Enter')
  await expect(page.getByRole('status')).toContainText('No entries were reported')
  expect(requests).toEqual([example])
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(page.getByLabel('Document number')).toHaveValue('')
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['language'])
  expect(page.url()).not.toContain('0012')
})

test('reject incomplete, mismatched and failed searches', async ({ page }) => {
  await openLookup(page)
  const complete = { search: example, complete: true, outcome: 'no_matches', entries: [] }
  const replies = [
    { json: { ...complete, complete: false } },
    { json: { ...complete, search: { ...example, sro: 'Other' } } },
    { json: { ...complete, outcome: 'found' } },
    { status: 504 }, { status: 403 },
  ]
  await page.route('**/api/ec/lookup', route => route.fulfill(replies.shift()!))
  const button = page.getByRole('button', { name: 'Fetch EC details' })
  for (let index = 0; index < 5; index++) {
    const response = page.waitForResponse('**/api/ec/lookup')
    await button.click()
    await response
    await expect(page.getByRole('alert')).toContainText(index === 4 ? 'denied' : 'couldn’t verify')
    await expect(page.getByText(/No entries were reported/)).toHaveCount(0)
  }
})

test('read sample entries in two languages and return to the example', async ({ page }) => {
  // Set EC_LOCAL_API=1 to run this flow against backend.demo instead of browser fixtures.
  if (process.env.EC_LOCAL_API !== '1') {
    await page.route('**/api/ec/status', route => route.fulfill({ json: { mode: 'example', search: example } }))
    const entry = {
      property: 'Plot 42, Example Village', reference: '0012/2021', deed: 'Sale',
      registeredOn: '2021-02-11', executants: ['Example A'], claimants: ['Example B'],
    }
    await page.route('**/api/ec/lookup', route => route.fulfill({ json: {
      search: example, complete: true, outcome: 'found',
      entries: [entry, { ...entry, deed: 'Mortgage', reference: '0034/2023', registeredOn: '2023-08-07' }],
    } }))
  }
  await page.goto('/#ec/lookup')
  await expect(page.locator('input[readonly]')).toHaveCount(5)
  await expect(page.getByText(/కల్పిత వివరాలు/)).toBeVisible()
  await page.getByRole('button', { name: 'నమూనా ఫలితాలు చూడండి' }).press('Enter')
  await expect(page.locator('.transaction')).toHaveCount(2)
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.getByText(/Fictional details/)).toBeVisible()
  await expect(page.locator('.transaction').first()).toContainText('0012/2021')
  await expect(page.locator('.transaction').last()).toContainText('Mortgage')
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
  await page.getByRole('button', { name: 'Back to example' }).click()
  await expect(page.getByRole('button', { name: 'Show example entries' })).toBeVisible()
})
