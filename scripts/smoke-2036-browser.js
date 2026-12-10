async (page) => {
  const base = new URL(page.url()).origin
  const map = await page.request.get(base + '/sitemap.xml')
  if (!map.ok()) throw new Error('Could not load sitemap from the preview')
  const xml = await map.text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  const widths = [320, 390, 820, 1440]
  const failures = []

  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 })
    for (const path of paths) {
      const res = await page.goto(base + path, { waitUntil: 'domcontentloaded' })
      const dims = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, view: innerWidth }))
      if (res.status() !== 200 || dims.scroll > dims.view) failures.push({ path, width, status: res.status(), ...dims })
    }
  }
  if (failures.length) throw new Error('Responsive checks failed: ' + JSON.stringify(failures))

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base)
  const toggle = page.getByRole('button', { name: 'Toggle navigation' })
  await toggle.click()
  if (await toggle.getAttribute('aria-expanded') !== 'true') throw new Error('Mobile menu did not expand')
  await page.locator('#mobile-navigation').getByRole('link', { name: 'Discover X' }).click()
  await page.waitForURL('**/projects/x')
  if (await page.locator('#mobile-navigation').count()) throw new Error('Mobile menu did not close on navigation')
  await page.locator('#architecture summary').first().click()
  if (await page.locator('#architecture details[open]').count() !== 1) throw new Error('Architecture disclosure did not open')

  const videos = []
  for (const path of ['/projects/x', '/projects/xoduz-ai-avatar-console']) {
    await page.goto(base + path)
    const clips = await page.locator('main video').all()
    for (const clip of clips) {
      const result = await clip.evaluate(async (video) => {
        video.muted = true
        await video.play()
        await new Promise((resolve) => setTimeout(resolve, 350))
        const result = { currentTime: video.currentTime, duration: video.duration, width: video.videoWidth, src: video.currentSrc }
        video.pause()
        return result
      })
      if (result.currentTime <= 0 || !result.width || !Number.isFinite(result.duration)) {
        throw new Error('Video did not decode/play: ' + JSON.stringify(result))
      }
      videos.push({ path: new URL(result.src).pathname, width: result.width, duration: result.duration })
    }
  }

  await page.goto(base + '/contact')
  let payload
  await page.route('**/api/contact', async (route) => {
    payload = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.locator('input[name="name"]').fill('Synthetic QA')
  await page.locator('input[name="email"]').fill('qa@example.invalid')
  await page.locator('textarea[name="message"]').fill('Browser interception test. Never send this inquiry.')
  await page.locator('form button[type="submit"]').click()
  await page.locator('form [role="status"]').waitFor({ state: 'visible' })
  if (payload?.email !== 'qa@example.invalid') throw new Error('Contact form payload did not match')
  return { viewportChecks: paths.length * widths.length, videos, mobileNavigation: true, architecture: true, contactUiIntercepted: true }
}
