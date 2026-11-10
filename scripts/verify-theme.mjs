import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const results = []
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(base)
  const toggle = page.getByRole('button', { name: 'Mode gelap', exact: true })
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false')
  await toggle.focus()
  await page.keyboard.press('Space')
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true')
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#1f2421')
  for (const theme of ['dark', 'light']) {
    if (theme === 'light') await toggle.click()
    await page.waitForFunction(expected => document.documentElement.dataset.theme === expected, theme)
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      for (const path of ['/', '/projects', '/blog', '/about', '/contact', '/projects/pratinjau', '/blog/pratinjau']) {
        await page.goto(base + path)
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme)
        assert.equal(await toggle.isVisible(), true)
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${theme} ${path} ${width}`)
        results.push({ theme, width, path, overflow: false })
      }
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(base + '/contact')
    await page.getByRole('button', { name: 'Periksa isian (pratinjau)' }).click()
    assert.equal(await page.locator('.field-error').count(), 3)
    await page.screenshot({ path: `docs/qa/contact-${theme}.png`, fullPage: true })
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.goto(base)
    await page.screenshot({ path: `docs/qa/home-${theme}.png`, fullPage: true })
  }
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
  assert.deepEqual(errors, [])
  await writeFile('docs/qa/theme-results.json', JSON.stringify({ results, keyboard: 'PASS', persistence: 'PASS', fieldErrors: 'PASS', errors }, null, 2))
  console.log(`${results.length} theme/viewport/route checks PASS; keyboard, persistence and error styles PASS`)
} finally { await browser.close() }
