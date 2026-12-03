import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_CORE_PATH).href)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const origin = process.env.SITE_ORIGIN || 'https://goenalabs.bagasuwaidha.my.id'
const results = []
try {
  const page = await browser.newPage()
  const sitemapResponse = await page.request.get(base + '/sitemap.xml')
  assert.equal(sitemapResponse.status(), 200)
  assert.match(sitemapResponse.headers()['content-type'], /application\/xml/)
  const xml = await sitemapResponse.text()
  const urls = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml')
    if (doc.querySelector('parsererror')) throw new Error('Invalid sitemap XML')
    return [...doc.querySelectorAll('loc')].map(el => el.textContent)
  }, xml)
  assert.equal(urls.length, 24)
  assert.equal(new Set(urls).size, 24)
  assert.ok(urls.every(url => url.startsWith(origin + '/') && !/pratinjau|rd-erp/.test(url)))
  const robots = await page.request.get(base + '/robots.txt')
  assert.equal(robots.status(), 200)
  assert.match(await robots.text(), /Allow: \//)
  assert.ok((await robots.text()).includes(`Sitemap: ${origin}/sitemap.xml`))

  const titles = new Set()
  const imagePaths = new Set()
  for (const url of urls) {
    const path = new URL(url).pathname
    const response = await page.request.get(base + path + '?utm_source=seo-check')
    assert.equal(response.status(), 200)
    const html = await response.text()
    const meta = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const get = name => doc.querySelector(`meta[property="${name}"],meta[name="${name}"]`)?.content
      return {
        title: doc.title,
        canonicals: [...doc.querySelectorAll('link[rel="canonical"]')].map(el => el.href),
        description: get('description'), robots: get('robots'),
        ogTitle: get('og:title'), ogDescription: get('og:description'), ogUrl: get('og:url'),
        image: get('og:image'), imageAlt: get('og:image:alt'), type: get('og:type'),
        twitterCard: get('twitter:card'), twitterImage: get('twitter:image'),
        schemas: [...doc.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent))
      }
    }, html)
    assert.deepEqual(meta.canonicals, [url])
    assert.equal(meta.ogUrl, url)
    assert.equal(meta.ogTitle, meta.title)
    assert.equal(meta.ogDescription, meta.description)
    assert.ok(meta.description.length > 20)
    assert.doesNotMatch(meta.description, /\[[^\]]+\]/)
    assert.match(meta.robots, /^index, follow/)
    assert.equal(meta.twitterCard, 'summary_large_image')
    assert.equal(meta.twitterImage, meta.image)
    assert.ok(meta.image.startsWith(origin + '/'))
    assert.ok(meta.imageAlt)
    assert.ok(meta.schemas.some(schema => schema['@graph']?.some(item => item['@type'] === 'Organization')))
    if (path.startsWith('/blog/')) {
      assert.equal(meta.type, 'article')
      const article = meta.schemas.find(schema => schema['@type'] === 'BlogPosting')
      assert.ok(article)
      assert.equal(article.url, url)
      assert.equal(article.author['@type'], 'Organization')
      assert.match(article.datePublished, /^\d{4}-\d{2}-\d{2}$/)
      assert.equal(article.dateModified, undefined)
    }
    assert.ok(!titles.has(meta.title), `Unique title: ${meta.title}`)
    titles.add(meta.title)
    imagePaths.add(new URL(meta.image).pathname)
    results.push({ path, title: meta.title, canonical: url, ssr: 'PASS' })
  }
  for (const path of imagePaths) {
    const image = await page.request.get(base + path)
    assert.equal(image.status(), 200, `OG asset ${path}`)
    assert.match(image.headers()['content-type'], /image\//)
  }
  for (const path of ['/projects/pratinjau', '/blog/pratinjau', '/projects/rd-erp', '/tidak-ada']) {
    const response = await page.request.get(base + path)
    assert.equal(response.status(), 404)
    assert.match(await response.text(), /name="robots" content="noindex, nofollow"/)
  }

  // Verify metadata changes during client-side navigation without a full reload.
  await page.goto(base)
  await page.locator('.site-header a[href="/projects"]').filter({ visible: true }).first().click()
  await page.waitForURL(base + '/projects')
  await page.waitForFunction(expected => document.querySelector('link[rel="canonical"]')?.href === expected, origin + '/projects')
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), origin + '/projects')
  const firstProject = await page.locator('.project-card-link').first().getAttribute('href')
  await page.locator('.project-card-link').first().click()
  await page.waitForURL(base + firstProject)
  await page.waitForFunction(expected => document.querySelector('meta[property="og:url"]')?.content === expected, origin + firstProject)
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), origin + firstProject)
  assert.equal(await page.locator('script[type="application/ld+json"]').count(), 1)

  if (process.env.PREVIEW_URL) {
    const preview = process.env.PREVIEW_URL
    const response = await page.request.get(preview + '/blog/digitalisasi-umkm-tidak-harus-mahal')
    assert.match(response.headers()['x-robots-tag'], /noindex/)
    assert.match(await response.text(), /name="robots" content="noindex, nofollow"/)
    assert.match(await (await page.request.get(preview + '/robots.txt')).text(), /Disallow: \//)
  }
  await writeFile('docs/qa/seo-results.json', JSON.stringify({ origin, results, sitemap: `${urls.length} unique canonical URLs`, errors: '404 and noindex', preview: process.env.PREVIEW_URL ? 'noindex header, meta and robots PASS' : 'not checked', clientNavigation: 'PASS', ogAssets: [...imagePaths] }, null, 2))
  console.log(`PASS: ${results.length} SSR canonical/meta/schema checks, sitemap, robots, OG images, 404 noindex and client navigation; preview ${process.env.PREVIEW_URL ? 'PASS' : 'not checked'}`)
} finally { await browser.close() }
