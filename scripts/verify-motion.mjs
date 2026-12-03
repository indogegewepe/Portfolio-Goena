import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const results = []
try {
  for (const scenario of [
    { theme: 'light', width: 1440, reduce: false },
    { theme: 'dark', width: 390, reduce: false },
    { theme: 'dark', width: 390, reduce: true }
  ]) {
    const context = await browser.newContext({ viewport: { width: scenario.width, height: 900 }, reducedMotion: scenario.reduce ? 'reduce' : 'no-preference' })
    await context.addCookies([{ name: 'goena-theme', value: scenario.theme, url: base }])
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.addInitScript(() => {
      window.motionEvents = []
      for (const type of ['animationstart', 'transitionrun']) document.addEventListener(type, (event) => {
        window.motionEvents.push({ type, name: event.animationName, property: event.propertyName, classes: String(event.target.className), duration: getComputedStyle(event.target).animationDuration })
      }, true)
    })
    const sitemap = await (await page.request.get(base + '/sitemap.xml')).text()
    const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname)
    assert.equal(paths.length, 24)
    for (const path of paths) {
      await page.goto(base + path)
      // Headless Chromium can defer its first paint until a capture is requested.
      await page.screenshot({ clip: { x: 0, y: 0, width: 1, height: 1 }, animations: 'allow' })
      await page.waitForTimeout(280)
      const root = page.locator('#main > *').first()
      const events = await page.evaluate(() => window.motionEvents.filter(event => event.name === 'content-enter'))
      assert.equal(events.length > 0, !scenario.reduce, `${path} entry motion`)
      if (!scenario.reduce) assert.ok(events.every(event => event.duration === '0.22s'))
      assert.equal(await root.evaluate(el => getComputedStyle(el).opacity), '1')
      assert.equal(await root.evaluate(el => getComputedStyle(el).transform), 'none')
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
      assert.equal(await page.locator('h1').count(), 1)
      results.push({ ...scenario, path, status: 'PASS' })
    }
    await page.goto(base)
    await page.waitForTimeout(280)
    if (scenario.width < 1024) {
      const header = await page.locator('.site-header').boundingBox()
      await page.locator('.menu-button').click()
      await page.waitForTimeout(180)
      assert.deepEqual(await page.locator('.site-header').boundingBox(), header)
      assert.equal(await page.locator('.mobile-sheet').evaluate(el => getComputedStyle(el).animationName), scenario.reduce ? 'none' : 'sheet-enter')
    }
    await page.locator('.site-header a[href="/projects"]').filter({ visible: true }).first().click()
    await page.waitForURL(base + '/projects')
    await page.waitForTimeout(400)
    const transitions = await page.evaluate(() => window.motionEvents)
    assert.equal(transitions.some(event => event.classes.includes('page-leave-active')), !scenario.reduce)
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://goenalabs.bagasuwaidha.my.id/projects')
    assert.deepEqual(errors, [])
    await context.close()
  }
  await writeFile('docs/qa/motion-results.json', JSON.stringify({ results, clientNavigation: 'PASS', stableMobileHeader: 'PASS', reducedMotion: 'PASS' }, null, 2))
  console.log(`PASS: ${results.length} page/scenario checks; initial entry, client navigation, reduced motion and stable header`)
} finally { await browser.close() }
