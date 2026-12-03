import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ['--enable-unsafe-webgpu', '--ignore-gpu-blocklist'] })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const report = { errors: [] }
await mkdir('docs/qa/redesign', { recursive: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  page.on('pageerror', error => report.errors.push(error.message))
  await page.goto(base)
  await page.waitForSelector('[data-shader-state="running"]', { timeout: 20000 })
  const canvas = page.locator('.hero-shader-canvas canvas')
  assert.equal(await canvas.count(), 1)
  const first = await canvas.screenshot()
  await page.waitForTimeout(300)
  const second = await canvas.screenshot()
  assert.notDeepEqual(first, second, 'Shader must draw changing frames')
  const control = page.getByRole('button', { name: 'Jeda animasi', exact: true })
  await control.click()
  await page.waitForSelector('[data-shader-state="paused"]')
  await page.waitForTimeout(250)
  const paused = await canvas.screenshot()
  await page.waitForTimeout(300)
  assert.deepEqual(await canvas.screenshot(), paused, 'Pause must freeze canvas pixels')
  await page.getByRole('button', { name: 'Lanjutkan animasi', exact: true }).click()
  await page.waitForSelector('[data-shader-state="running"]')
  await page.waitForTimeout(300)
  assert.notDeepEqual(await canvas.screenshot(), paused, 'Resume must draw new frames')
  await page.screenshot({ path: 'docs/qa/redesign/shader-light-running.png' })
  await page.getByRole('button', { name: 'Mode gelap', exact: true }).click()
  await page.waitForTimeout(300)
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await page.screenshot({ path: 'docs/qa/redesign/shader-dark-running.png' })
  await page.evaluate(() => window.scrollTo({ top: innerHeight + 200, behavior: 'instant' }))
  await page.waitForSelector('[data-shader-state="paused"]', { state: 'attached' })
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForSelector('[data-shader-state="running"]')
  report.drawing = 'PASS: changing frames, pause freezes pixels, resume, theme switch and offscreen pause'
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForSelector('[data-shader-state="fallback"]')
  assert.equal(await canvas.count(), 0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForSelector('[data-shader-state="running"]')
  report.motionPreference = 'PASS: live preference change removes and restores canvas'
  await page.goto(base + '/blog')
  assert.equal(await page.locator('.hero-shader').count(), 0)
  await page.goto(base)
  await page.waitForSelector('[data-shader-state="running"]')
  report.lifecycle = 'PASS: route exit removes canvas; returning recreates it'
  const clickScenarios = []
  for (const theme of ['light', 'dark']) {
    if (await page.locator('html').getAttribute('data-theme') !== theme) {
      await page.getByRole('button', { name: 'Mode gelap', exact: true }).click()
      await page.waitForFunction(value => document.documentElement.dataset.theme === value, theme)
    }
    for (const [width, height] of [[1440, 960], [1366, 768], [1280, 720], [1024, 600], [390, 844], [844, 390]]) {
      await page.setViewportSize({ width, height })
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await page.waitForSelector('[data-shader-state="running"]')
      assert.equal(await page.locator('.shader-pause').evaluate((el) => {
        const box = el.getBoundingClientRect()
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        return el === hit || el.contains(hit)
      }), true, `${theme} ${width}x${height}: pause must receive pointer events`)
      await page.getByRole('button', { name: 'Jeda animasi', exact: true }).click()
      await page.waitForSelector('[data-shader-state="paused"]')
      await page.getByRole('button', { name: 'Lanjutkan animasi', exact: true }).click()
      await page.waitForSelector('[data-shader-state="running"]')
      clickScenarios.push({ theme, width, height, pauseAndResume: 'PASS' })
    }
  }
  report.pointerScenarios = clickScenarios
  const touchContext = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  const touchPage = await touchContext.newPage()
  await touchPage.goto(base)
  await touchPage.waitForSelector('[data-shader-state="running"]')
  for (const [width, height] of [[390, 844], [844, 390]]) {
    await touchPage.setViewportSize({ width, height })
    await touchPage.getByRole('button', { name: 'Jeda animasi', exact: true }).tap()
    await touchPage.waitForSelector('[data-shader-state="paused"]')
    await touchPage.getByRole('button', { name: 'Lanjutkan animasi', exact: true }).tap()
    await touchPage.waitForSelector('[data-shader-state="running"]')
  }
  report.touch = 'PASS: tap pause/resume in portrait and landscape emulation'
  await touchContext.close()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: 'docs/qa/redesign/shader-mobile-running.png' })
  await page.locator('.menu-button').click()
  await page.waitForTimeout(450)
  await page.screenshot({ path: 'docs/qa/redesign/menu-mobile.png' })
  await page.keyboard.press('Escape')
  const fallback = await browser.newPage()
  await fallback.addInitScript(() => Object.defineProperty(navigator, 'gpu', { value: undefined }))
  await fallback.goto(base)
  await fallback.waitForSelector('[data-shader-state="fallback"]')
  assert.equal(await fallback.locator('canvas').count(), 0)
  assert.ok(await fallback.locator('h1').isVisible())
  report.unsupported = 'PASS: content and static background work without WebGPU'
  assert.deepEqual(report.errors, [])
  await writeFile('docs/qa/redesign/shader-results.json', JSON.stringify(report, null, 2))
  console.log(JSON.stringify(report, null, 2))
} finally { await browser.close() }
