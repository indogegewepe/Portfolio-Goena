import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const results = []
const errors = []
await mkdir('docs/qa', { recursive: true })
try {
  for (const touch of [false, true]) {
    const context = await browser.newContext({ hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' })
    const page = await context.newPage()
    page.on('pageerror', error => errors.push(error.message))
    for (const theme of ['light', 'dark']) {
      await context.addCookies([{ name: 'goena-theme', value: theme, url: base }])
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 1000 })
        for (const path of ['/', '/projects']) {
          await page.goto(base + path)
          const cards = page.locator('.project-card')
          assert.equal(await cards.count(), path === '/' ? 3 : 18)
          assert.equal(await cards.locator('a[href="/projects/rd-erp"]').count(), 0)
          assert.equal(await page.locator('.project-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), width >= 1100 ? 3 : width >= 700 ? 2 : 1)
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
          assert.equal(await cards.locator('a').count(), await cards.count())
          assert.equal(await cards.locator(path === '/' ? 'h3' : 'h2').count(), await cards.count())
          const first = cards.first()
          const summary = first.locator('.project-card-summary')
          const media = first.locator('.project-card-media')
          assert.ok(await summary.isVisible())
          assert.ok((await summary.boundingBox()).y >= (await media.boundingBox()).y + (await media.boundingBox()).height)
          assert.equal(await summary.evaluate(el => getComputedStyle(el).opacity), '1')
          const link = first.locator('a')
          const before = await first.boundingBox()
          if (!touch) await link.hover()
          const after = await first.boundingBox()
          assert.equal(after.height, before.height)
          assert.equal(after.width, before.width)
          await link.focus()
          await page.keyboard.press('Tab')
          await page.keyboard.press('Shift+Tab')
          assert.equal(await link.evaluate(el => el.matches(':focus-visible')), true)
          assert.equal(await link.evaluate(el => getComputedStyle(el).outlineStyle), 'solid')
          for (const img of await cards.locator('img').all()) assert.equal(await img.evaluate(el => getComputedStyle(el).objectFit), 'contain')
          const logo = await page.locator('.site-header .wordmark').boundingBox()
          const actions = await page.locator('.header-actions').boundingBox()
          assert.ok(Math.abs(logo.y + logo.height / 2 - actions.y - actions.height / 2) < 2)
          assert.ok(actions.x >= logo.x + logo.width)
          assert.equal(await page.locator('.site-header').evaluate(el => getComputedStyle(el).position), 'fixed')
          results.push({ touch, theme, width, path, status: 'PASS' })
        }
      }
    }
    await page.goto(base + '/projects')
    const destinations = await page.locator('.project-card-link').evaluateAll(items => items.map(item => item.getAttribute('href')))
    for (const destination of destinations) assert.equal((await page.request.get(base + destination)).status(), 200)
    await context.close()
  }
  assert.deepEqual(errors, [])
  await writeFile('docs/qa/project-grid-results.json', JSON.stringify({ results, summaries: 'Always visible', errors }, null, 2))
  console.log(`PASS: ${results.length} project grid scenarios; summaries, focus, layout stability and project routes`)
} finally { await browser.close() }
