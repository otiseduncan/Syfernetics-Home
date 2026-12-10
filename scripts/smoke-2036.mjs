import assert from 'node:assert/strict'

const base = process.argv[2] ?? 'http://127.0.0.1:3041'
const target = new URL(base)
const local = ['127.0.0.1', 'localhost'].includes(target.hostname)
const canonicalHost = 'https://www.syfernetics.com'
const mustInclude = [
  '/', '/projects/x', '/projects/calibration-iq', '/projects/axiom',
  '/projects/1776-forge', '/projects/baldwin-minute-watch', '/services',
  '/pricing', '/contact', '/website-design-milledgeville-ga',
  '/website-design-macon-ga', '/website-design-warner-robins-ga',
]
const get = (path, options) => fetch(new URL(path, base), options)
const sitemap = await get('/sitemap.xml')
assert.equal(sitemap.status, 200)
const xml = await sitemap.text()
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]))
assert.equal(new Set(urls.map((u) => u.href)).size, urls.length, 'Sitemap has duplicate URLs')
assert(urls.every((u) => u.origin === canonicalHost), 'Sitemap changed canonical host')
for (const path of mustInclude) assert(urls.some((u) => u.pathname === path), 'Missing sitemap entry: ' + path)
const foundMedia = new Set()
for (const { pathname } of urls) {
  const res = await get(pathname)
  assert.equal(res.status, 200, pathname)
  const html = await res.text()
  assert.match(html, /<main[\s>]/, pathname + ' has no main region')
  assert.match(html, /<h1[\s>]/, pathname + ' has no primary heading')
  assert(html.includes('brand-shell'), pathname + ' has no shared design shell')
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
  assert(canonical && new URL(canonical).href === new URL(pathname, canonicalHost).href, pathname + ' changed its canonical URL')
  for (const [, media] of html.matchAll(/src="(\/videos\/[^"]+\.mp4)"/g)) foundMedia.add(media)
}
const home = await (await get('/')).text()
assert(home.includes('CYRA') && home.includes('/projects/calibration-iq'), 'Missing flagship or project link')
const priceOrder = ['website-refresh','website-design','workflow-automation','business-email-setup','networking-wifi','care-plans']
const pricePage = await (await get('/pricing')).text()
const priceBlock = home.match(/<section[^>]+id="starting-packages"[\s\S]*?<\/section>/)?.[0] ?? ''
const detailedCards = [...pricePage.matchAll(/aria-label="Open [^"]+ package details"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*aria-label="Open [^"]+ package details"/g)].map(m => m[1] || m[2])
assert.deepEqual(detailedCards, priceOrder.map(slug => '/services/' + slug), 'Pricing cards do not match their service routes')
assert.deepEqual([...priceBlock.matchAll(/href="(\/services\/[^"]+)"/g)].map(m=>m[1]), detailedCards, 'Homepage prices drifted from pricing route links')
const x = await (await get('/projects/x')).text()
assert(x.includes('id="architecture"') && x.includes('<details'), 'Missing architecture explorer')
assert(x.includes('/videos/evolution-of-x.mp4'), 'Missing archive trailer')
if (process.env.REQUIRE_CONDUCTOR_DEMO) assert(x.includes('/videos/conductor-cyra-production.mp4'), 'Missing approved demonstration')
if (process.env.REQUIRE_EDITORIAL_PASS) {
  for (const asset of [
    '/images/editorial/2036-packages.webp',
    '/images/editorial/2036-packages-mobile.webp',
    '/images/editorial/2036-process.webp',
    '/images/editorial/2036-process-mobile.webp',
    '/images/editorial/2036-region.webp',
    '/images/editorial/2036-region-mobile.webp',
    '/images/editorial/2036-lab.webp',
    '/images/editorial/2036-lab-mobile.webp',
    '/images/cyra-production-hero.webp',
    '/images/conductor-cyra-production.webp',
    '/images/editorial/baldwin-minute-watch-newsroom.webp',
    '/images/editorial/1776-forge-records-desk.webp',
    '/images/editorial/commercial-website-portfolio.webp',
    '/images/editorial/omega-inference-proof.webp',
    '/images/editorial/omega-engineering-study.webp',
    '/videos/conductor-cyra-production.en.vtt',
  ]) {
    const res = await get(asset)
    assert.equal(res.status, 200, asset + ' failed')
    assert.match(res.headers.get('content-type') ?? '', asset.endsWith('.vtt') ? /^text\/vtt/i : /^image\/webp/i, asset)
    await res.arrayBuffer()
  }
  assert(x.includes('/videos/omega-engineering-study.mp4'), 'Missing field study')
  assert(home.includes('YOUR VISION. OUR ENGINEERING.') || (home.includes('YOUR VISION.') && home.includes('OUR ENGINEERING.')), 'Missing closing statement')
  assert(!home.includes('/videos/conductor-demo.mp4') && !x.includes('/videos/conductor-demo.mp4'), 'Superseded flagship video is still featured')
}
for (const path of foundMedia) {
  const res = await get(path, {headers:{Range:'bytes=0-31'}})
  assert.equal(res.status, 206, path + ' failed byte range')
  assert.match(res.headers.get('content-type') ?? '', /^video\/mp4/i, path)
  await res.arrayBuffer()
}
for (const [oldPath, newPath] of [
  ['/founders','/about'], ['/privacy-policy','/privacy'],
  ['/services/business-email','/services/business-email-setup'],
  ['/services/networking','/services/networking-wifi'],
  ['/projects/exodus-ai-avatar-console','/projects/xoduz-ai-avatar-console'],
]) {
  const res = await get(oldPath,{redirect:'manual'})
  assert([301,308].includes(res.status), oldPath + ' lost its permanent redirect')
  assert.equal(new URL(res.headers.get('location'),base).pathname,newPath)
}
assert.equal((await get('/blog')).status, 410, 'Retired blog must remain HTTP 410')
const contact = await (await get('/contact')).text()
assert(contact.includes('type="email"') && contact.includes('mailto:'), 'Contact controls or fallback missing')
if (local) {
  const invalid = await get('/api/contact', {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'not-an-email'}),
  })
  assert.equal(invalid.status,400,'Contact validation did not reject malformed submission')
}
console.log(`PASS: ${urls.length} routes, ${foundMedia.size} video byte ranges, 5 permanent redirects, 1 retired page, contact ${local ? 'form and validation' : 'form'}.`)
