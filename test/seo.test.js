import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { portfolioHtml } from '../scripts/portfolio-html.js'

const home = 'https://vivekgowdabn.vercel.app/'
const read = file => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

test('robots and sitemap point to the single canonical portfolio page', async () => {
  const robots = await read('public/robots.txt')
  assert.match(robots, /User-agent: \*\s+Allow: \/\s/)
  assert.ok(robots.includes(`Sitemap: ${home}sitemap.xml`))
  const sitemap = await read('public/sitemap.xml')
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), [home])
})

test('initial HTML identifies the person and includes the actual portfolio before JavaScript', async () => {
  const html = await portfolioHtml.transformIndexHtml(await read('index.html'))
  assert.ok(html.includes(`<link rel="canonical" href="${home}"`))
  assert.ok(html.includes(`<meta property="og:url" content="${home}"`))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  const page = schema['@graph'].find(node => node['@type'] === 'ProfilePage')
  const person = page.mainEntity
  assert.equal(page.url, home)
  assert.equal(person['@type'], 'Person')
  assert.equal(person.name, 'Vivek Gowda BN')
  assert.equal(person.alternateName, 'Vivek Gowda')
  const body = html.split('<body>')[1]
  assert.equal(body.match(/<h1\b/g)?.length, 1)
  assert.match(body, /<h1\b[^>]*>.*?Vivek Gowda BN.*?<\/h1>/s)
  assert.ok(body.replace(/<[^>]+>/g, '').includes('Vivek Gowda BN, an engineering student'))
  for (const url of person.sameAs) assert.ok(body.includes(`href="${url}"`))
  assert.ok(body.includes('id="work"') && body.includes('MCPcop'))
  assert.ok(body.includes('href="/assets/Resume.pdf"'))
})

test('Search Console verification is present once in the static head when configured', async () => {
  const previous = process.env.GOOGLE_SITE_VERIFICATION
  try {
    process.env.GOOGLE_SITE_VERIFICATION = 'example_only-test'
    const html = await portfolioHtml.transformIndexHtml(await read('index.html'))
    assert.equal(html.match(/name="google-site-verification"/g)?.length, 1)
    assert.ok(html.split('</head>')[0].includes('name="google-site-verification" content="example_only-test"'))
  } finally {
    if (previous === undefined) delete process.env.GOOGLE_SITE_VERIFICATION
    else process.env.GOOGLE_SITE_VERIFICATION = previous
  }
})
