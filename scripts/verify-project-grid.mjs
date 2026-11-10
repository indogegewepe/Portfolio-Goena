import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const results = []
const errors = []
try {
  for (const touch of [false, true]) {
    const context = await browser.newContext({ hasTouch: touch, isMobile: touch })
    const page = await context.newPage()
    page.on('pageerror', error => errors.push(error.message))
    for (const theme of ['light', 'dark']) {
      await context.addCookies([{ name: 'goena-theme', value: theme, url: base }])
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 1000 })
        for (const path of ['/', '/projects']) {
          await page.goto(base + path)
          const cards = page.locator('.project-card')
          assert.equal(await cards.count(), path === '/' ? 3 : 15)
          assert.equal(await cards.locator('a[href="/projects/rd-erp"]').count(), 0)
          assert.equal(await page.locator('.project-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), width >= 1100 ? 3 : width >= 700 ? 2 : 1)
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
          assert.equal(await cards.locator('a').count(), await cards.count())
          assert.equal(await cards.locator(path === '/' ? 'h3' : 'h2').count(), await cards.count())
          const first = cards.first()
          const link = first.locator('a')
          const media = first.locator('.project-card-media')
          const info = first.locator('.project-card-info')
          const title = first.locator('.project-card-caption')
          const before = await first.boundingBox()
          const header = page.locator('.site-header')
          const brand = await page.locator('.header-brand-group').boundingBox()
          const logo = await page.locator('.site-header .wordmark').boundingBox()
          const actions = await page.locator('.header-actions').boundingBox()
          assert.ok(Math.abs((logo.y + logo.height / 2) - (actions.y + actions.height / 2)) < 2)
          assert.ok(actions.x >= logo.x + logo.width)
          if (width > 1100) {
            const navigation = await page.locator('.main-navigation').boundingBox()
            const contact = await page.locator('.header-contact').boundingBox()
            assert.ok(navigation.x >= brand.x + brand.width)
            assert.ok(contact.x >= navigation.x + navigation.width)
          }
          assert.equal(await header.evaluate(el => getComputedStyle(el).position), 'fixed')
          assert.ok((await page.locator('h1').boundingBox()).y >= (await header.boundingBox()).height)
          await page.evaluate(() => window.scrollTo(0, 500))
          assert.equal((await header.boundingBox()).y, 0)
          if (touch) {
            assert.equal(await media.evaluate(el => getComputedStyle(el).transform), 'none')
            assert.equal(await info.evaluate(el => getComputedStyle(el).opacity), '1')
            assert.ok((await info.boundingBox()).y > (await title.boundingBox()).y)
            assert.ok(await first.getByText('Baca detail proyek', { exact: true }).isVisible())
          } else {
            await page.mouse.move(0, 0)
            await link.hover()
            await page.waitForTimeout(330)
            assert.equal(await info.evaluate(el => getComputedStyle(el).opacity), '1')
            assert.equal(await info.evaluate(el => getComputedStyle(el).transitionDuration), '0.3s')
            assert.equal(await media.evaluate(el => getComputedStyle(el).transform), 'none')
            const after = await first.boundingBox()
            assert.equal(after.height, before.height)
            assert.equal(after.width, before.width)
            await page.mouse.move(0, 0)
            await link.focus()
            await page.keyboard.press('Tab')
            await page.keyboard.press('Shift+Tab')
            await page.waitForTimeout(330)
            assert.equal(await link.evaluate(el => el.matches(':focus-visible')), true)
            assert.equal(await info.evaluate(el => getComputedStyle(el).opacity), '1')
            assert.equal(await link.evaluate(el => getComputedStyle(el).outlineStyle), 'solid')
          }
          for (const img of await cards.locator('img').all()) assert.equal(await img.evaluate(el => getComputedStyle(el).objectFit), 'contain')
          results.push({ touch, theme, width, path, status: 'PASS' })
        }
      }
    }
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.goto(base + '/projects')
    const destinations = await page.locator('.project-card-link').evaluateAll(items => items.map(item => item.getAttribute('href')))
    for (const destination of destinations) {
      await page.goto(base + '/projects')
      const link = page.locator(`.project-card-link[href="${destination}"]`)
      if (touch) await link.tap()
      else { await link.focus(); await page.keyboard.press('Enter') }
      await page.waitForURL(base + destination)
      assert.equal(await page.locator('h1').count(), 1)
    }
    if (!touch) {
      await page.goto(base + '/projects')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      const card = page.locator('.project-card').first()
      await card.hover()
      assert.equal(await card.locator('.project-card-media').evaluate(el => getComputedStyle(el).transform), 'none')
      assert.equal(await card.locator('.project-card-info').evaluate(el => getComputedStyle(el).transitionDuration), '0s')
      assert.equal(await card.locator('.project-card-info').evaluate(el => getComputedStyle(el).opacity), '1')
      await card.screenshot({ path: 'docs/qa/project-grid-overlay.png' })
      await page.mouse.move(0, 0)
      await page.locator('h1').click()
      await page.screenshot({ path: 'docs/qa/project-grid-desktop.png' })
    } else {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(base + '/projects')
      await page.locator('.project-card').first().screenshot({ path: 'docs/qa/project-grid-touch.png' })
      await page.locator('.menu-button').click()
      assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'true')
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'false')
      await page.locator('.menu-button').click()
      await page.locator('.site-header a[href="/contact"]').click()
      await page.waitForURL(base + '/contact')
      assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'false')
    }
    assert.equal((await context.request.get(base + '/projects/rd-erp')).status(), 404)
    await context.close()
  }
  assert.deepEqual(errors, [])
  await writeFile('docs/qa/project-grid-results.json', JSON.stringify({ results, detailLinks: '15 destinations opened by keyboard and touch', reducedMotion: 'PASS', errors }, null, 2))
  console.log(`PASS: ${results.length} page/theme/viewport/input combinations; 15 links via keyboard and touch; reduced motion`)
} finally { await browser.close() }
