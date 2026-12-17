import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const report = { pages: [], links: [], whatsapp: [], errors: [] }
const labels = ['Troubleshooting laptop/PC lemot', 'Instalasi ulang Windows/Linux', 'Instalasi driver dan Microsoft Office', 'Pembuatan website', 'Redesign dan modernisasi website', 'Maintenance/perbaikan website', 'Integrasi AI ke website', 'Sistem informasi custom', 'Aplikasi Android', 'Software custom lainnya']
await mkdir('docs/qa/redesign', { recursive: true })
try {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('pageerror', error => report.errors.push(error.message))
  const sitemap = await (await page.request.get(base + '/sitemap.xml')).text()
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname)
  assert.equal(paths.filter(path => path.startsWith('/projects/')).length, 17)
  assert.equal(paths.filter(path => path.startsWith('/blog/')).length, 2)
  const linkSources = new Map()
  for (const theme of ['light', 'dark']) {
    await context.addCookies([{ name: 'goena-theme', value: theme, url: base }])
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 960 })
      for (const path of paths) {
        const response = await page.goto(base + path)
        assert.equal(response.status(), 200, path)
        await page.waitForSelector('main h1')
        assert.equal(await page.locator('h1').count(), 1)
        assert.equal(await page.locator('html').getAttribute('lang'), 'id')
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme)
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${theme} ${width} ${path} overflow`)
        const heading = await page.locator('h1').boundingBox()
        const header = await page.locator('.header-inner').boundingBox()
        assert.ok(heading.y >= header.y + header.height, `${path} heading clears header`)
        const hrefs = await page.locator('a[href^="/"]').evaluateAll(els => els.filter(el => el.getClientRects().length).map(el => el.getAttribute('href')))
        for (const href of hrefs) if (!linkSources.has(href)) linkSources.set(href, path)
        report.pages.push({ theme, width, path, status: 200, overflow: false })
        if (process.env.SKIP_SCREENSHOTS !== '1' && [390, 1440].includes(width) && ['/', '/about', '/projects', '/blog', '/contact', '/projects/privatku', '/blog/digitalisasi-umkm-tidak-harus-mahal'].includes(path)) {
          const slug = path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
          await page.screenshot({ path: `docs/qa/redesign/${slug}-${theme}-${width}.png`, fullPage: true })
        }
      }
    }
  }
  console.log(`Responsive pages PASS: ${report.pages.length}`)
  await page.setViewportSize({ width: 1440, height: 960 })
  for (const [href, source] of linkSources) {
    await page.goto(base + source)
    await page.locator(`a[href="${href}"]`).filter({ visible: true }).first().click()
    await page.waitForURL(base + href)
    report.links.push(href)
  }
  await page.goto(base)
  const catalogue = page.locator('.service-list a')
  assert.deepEqual(await catalogue.locator('span').allTextContents(), labels)
  await page.locator('.hero-actions a[href="#jasa-teknologi"]').click()
  await page.waitForFunction(() => location.hash === '#jasa-teknologi')
  await context.route('https://wa.me/**', route => route.fulfill({ status: 200, body: 'WhatsApp destination test' }))
  for (let i = 0; i < labels.length; i++) {
    const link = catalogue.nth(i)
    const url = new URL(await link.getAttribute('href'))
    assert.equal(url.hostname, 'wa.me')
    assert.equal(url.pathname, '/6289616992877')
    assert.equal(url.searchParams.get('text'), `Halo Goena Labs, saya ingin konsultasi tentang layanan ${labels[i]}.\n\nKebutuhan/kendala saya:\n\nApakah bisa dibantu? Mohon informasi proses dan estimasi biayanya. Terima kasih.`)
    const pending = page.waitForEvent('popup')
    await link.click()
    const popup = await pending
    await popup.waitForLoadState()
    assert.equal(popup.url(), url.href)
    await popup.close()
    report.whatsapp.push({ service: labels[i], draftAndClick: 'PASS' })
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base)
  await page.keyboard.press('Tab')
  assert.equal(await page.locator('.skip-link').evaluate(el => el === document.activeElement), true)
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('#main').evaluate(el => el === document.activeElement), true)
  const menu = page.locator('.menu-button')
  await menu.click()
  assert.equal(await menu.getAttribute('aria-expanded'), 'true')
  assert.equal(await page.locator('.mobile-sheet').evaluate(el => el.open), true)
  assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden')
  await page.locator('.mobile-sheet nav a').last().focus()
  await page.keyboard.press('Tab')
  assert.equal(await page.locator('.sheet-close').evaluate(el => el === document.activeElement), true)
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => !document.querySelector('dialog').open)
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  assert.equal(await menu.evaluate(el => el === document.activeElement), true)
  assert.equal(await page.evaluate(() => document.body.style.overflow), '')
  await menu.click()
  await page.mouse.click(2, 2)
  await page.waitForFunction(() => !document.querySelector('dialog').open)
  await menu.click()
  await page.locator('.mobile-sheet a[href="/about"]').click()
  await page.waitForURL(base + '/about')
  assert.equal(await page.evaluate(() => document.body.style.overflow), '')
  await menu.click()
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.waitForFunction(() => !document.querySelector('dialog').open)
  report.mobileMenu = 'PASS: focus trap, Escape, backdrop, navigation, resize, scroll restoration'
  const toggle = page.getByRole('button', { name: 'Mode gelap', exact: true })
  const theme = await page.locator('html').getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  await toggle.focus()
  await page.keyboard.press('Space')
  await page.waitForFunction(expected => document.documentElement.dataset.theme === expected, theme)
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-theme'), theme)
  report.themePersistence = 'PASS'
  await page.goto(base)
  await page.waitForSelector('[data-shader-state="fallback"]')
  assert.equal(await page.locator('.hero-shader canvas').count(), 0)
  assert.equal(await page.locator('.action-label span').first().evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  report.reducedMotion = 'PASS: static hero, no canvas or text-roll transition'
  for (const path of ['/', '/projects', '/projects/privatku']) {
    await page.goto(base + path)
    assert.equal(await page.locator(path === '/projects/privatku' ? '.detail-heading .section-label' : 'a[href="/projects/privatku"] .project-card-attribution').innerText(), 'Produk Goena Labs')
  }
  await page.goto(base + '/contact')
  assert.equal(await page.locator('form').count(), 0)
  assert.deepEqual(await page.locator('.contact-channel').evaluateAll(els => els.map(el => el.getAttribute('href'))), ['mailto:bagasuwaidha007@gmail.com', 'https://wa.me/6289616992877', 'https://www.threads.com/@goenalabs', 'https://www.instagram.com/goenalab', 'https://web.facebook.com/goenalabs', 'https://youtube.com/@goenalabs', 'https://www.tiktok.com/@goenalabs'])
  assert.equal((await page.goto(base + '/projects/tidak-ada')).status(), 404)
  await page.getByRole('button', { name: 'Kembali ke Home' }).click()
  await page.waitForURL(base + '/')
  report.recovery = 'PASS'
  assert.deepEqual(report.errors, [])
  await writeFile('docs/qa/redesign/results.json', JSON.stringify(report, null, 2))
  console.log(`PASS: ${report.pages.length} page scenarios, ${report.links.length} destinations, 10 WhatsApp drafts, keyboard, menu, themes and 404`)
  await context.close()
} finally { await browser.close() }
