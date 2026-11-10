import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

// Uses an existing browser installation; does not add a runtime dependency.
const browserModule = process.env.PLAYWRIGHT_CORE_PATH
if (!browserModule) throw new Error('Set PLAYWRIGHT_CORE_PATH to an installed playwright-core/index.mjs')
const { chromium } = await import(pathToFileURL(browserModule).href)
const browser = await chromium.launch({ headless: true })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const paths = ['/', '/projects', '/blog', '/about', '/contact', '/projects/pratinjau', '/blog/pratinjau']
const report = { pages: [], links: [], checks: [], consoleErrors: [] }
await mkdir('docs/qa', { recursive: true })
try {
  const page = await browser.newPage()
  page.on('pageerror', error => report.consoleErrors.push(error.message))
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 })
    for (const path of paths) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, `${path} returns 200`)
      await page.waitForFunction(() => document.querySelector('#__nuxt')?.children.length > 0)
      await page.waitForTimeout(80)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.locator('html').getAttribute('lang'), 'id')
      assert.match(await page.title(), /Goena Labs/)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      assert.equal(overflow, false, `${path} at ${width}px has no overflow`)
      const content = await page.locator('main').innerText()
      assert.doesNotMatch(content, /Wavelength|EcoTrack|Bloom Finance|Nuxt Portfolio|trusted by|testimoni/i)
      if (path.includes('pratinjau')) assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/)
      report.pages.push({ path, width, status: response.status(), overflow })
    }
  }
  console.log('Responsive routes: passed')
  await page.setViewportSize({ width: 1440, height: 1000 })
  const checkedLinks = new Set()
  for (const path of paths) {
    await page.goto(base + path)
    const links = await page.locator('a[href]').evaluateAll(items => items.map(item => item.getAttribute('href')))
    for (const link of links) {
      if (link.startsWith('#')) {
        assert.ok(await page.locator(link).count(), `Anchor ${link} exists`)
      } else if (link.startsWith('/') && !checkedLinks.has(link)) {
        const response = await page.request.get(base + link)
        assert.equal(response.status(), 200, `Link ${link} works`)
        checkedLinks.add(link)
      }
    }
    // Click every visible link, including repeat destinations, and return to its source.
    const visibleLinks = await page.locator('a[href]:not(.skip-link)').evaluateAll(items => items.filter(item => item.getClientRects().length).map((item, index) => ({ href: item.getAttribute('href'), index })))
    for (const item of visibleLinks) {
      await page.goto(base + path)
      const link = page.locator('a[href]:not(.skip-link)').filter({ visible: true }).nth(item.index)
      await link.click()
      if (item.href.startsWith('/')) await page.waitForURL(base + item.href)
    }
  }
  report.links = [...checkedLinks]
  report.checks.push('All visible links clicked; all internal destinations return 200')
  console.log('Links: passed')

  await page.goto(base)
  await page.keyboard.press('Tab')
  assert.equal(await page.locator('.skip-link').evaluate(el => el === document.activeElement), true)
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('#main').evaluate(el => el === document.activeElement), true)
  report.checks.push('Keyboard skip link moves focus to main')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base)
  const menu = page.locator('.menu-button')
  await menu.click()
  assert.equal(await menu.getAttribute('aria-expanded'), 'true')
  await page.keyboard.press('Escape')
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  assert.equal(await menu.evaluate(el => el === document.activeElement), true)
  await menu.click()
  await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'About', exact: true }).click()
  await page.waitForURL(base + '/about')
  assert.equal(await page.getByRole('button', { name: 'Menu', exact: true }).getAttribute('aria-expanded'), 'false')
  await menu.click()
  await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'About', exact: true }).click()
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  report.checks.push('Mobile menu opens, Escape restores focus, navigation closes menu')

  await page.goto(base + '/contact')
  const submit = page.getByRole('button', { name: 'Periksa isian (pratinjau)' })
  await submit.click()
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 3)
  assert.equal(await page.locator('#contact-name').evaluate(el => el === document.activeElement), true)
  await page.getByLabel('Nama', { exact: false }).fill('Penguji')
  await page.getByLabel('Email', { exact: false }).fill('email-salah')
  await page.getByLabel('Pesan', { exact: false }).fill('Pesan uji pratinjau.')
  await submit.click()
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 1)
  await page.getByLabel('Email', { exact: false }).fill('penguji@example.com')
  await page.getByLabel('Perusahaan', { exact: false }).fill('Perusahaan uji')
  await page.getByLabel('Jenis pertanyaan', { exact: false }).selectOption('partnership')
  const outgoing = []
  page.on('request', request => { if (request.method() === 'POST') outgoing.push(request.url()) })
  await submit.click()
  assert.equal(await page.getByRole('button', { name: 'Memeriksa isian…' }).isDisabled(), true)
  assert.equal(await page.locator('#contact-email').isDisabled(), true)
  await page.getByText('Isian valid. Pesan belum dikirim.', { exact: true }).waitFor()
  assert.equal(outgoing.length, 0)
  assert.equal(await page.locator('.form-feedback').evaluate(el => el === document.activeElement), true)
  await page.getByLabel('Pesan', { exact: false }).fill('Pesan uji yang diperbarui.')
  assert.equal(await page.locator('.form-feedback').count(), 0)
  report.checks.push('Required fields, invalid email, optional fields, loading, success and focus pass; no POST sent')
  await page.evaluate(() => {
    const original = window.setTimeout
    window.setTimeout = (fn, delay, ...args) => {
      if (delay === 450) throw new Error('Simulated validation failure')
      return original(fn, delay, ...args)
    }
  })
  await submit.click()
  await page.getByText('Pemeriksaan isian gagal.', { exact: true }).waitFor()
  report.checks.push('Failure state verified with controlled timer failure; no message sent')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await page.locator('.button').first().evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  report.checks.push('Reduced motion respected')
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(base)
  await page.screenshot({ path: 'docs/qa/home-desktop.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: 'docs/qa/home-mobile.png', fullPage: true })
  await page.goto(base + '/contact')
  await page.screenshot({ path: 'docs/qa/contact-mobile.png', fullPage: true })
  const missing = await page.goto(base + '/projects/tidak-ada')
  assert.equal(missing.status(), 404)
  await page.getByRole('button', { name: 'Kembali ke Home' }).click()
  await page.waitForURL(base + '/')
  report.checks.push('404 and recovery to Home work')
  assert.deepEqual(report.consoleErrors, [])
  await writeFile('docs/qa/results.json', JSON.stringify(report, null, 2))
  console.log(JSON.stringify(report, null, 2))
} finally { await browser.close() }
