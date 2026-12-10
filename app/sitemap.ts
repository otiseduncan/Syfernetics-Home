import type { MetadataRoute } from 'next'
import { sitemapRoutes } from '@/lib/siteConfig'

const localSeoRoutes = [
  '/website-design-central-georgia',
  '/website-design-macon-ga',
  '/website-design-warner-robins-ga',
  '/website-design-milledgeville-ga',
  '/small-business-it-help-central-georgia',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.syfernetics.com'
  const routes = Array.from(new Set([...sitemapRoutes, ...localSeoRoutes, '/projects/x', '/projects/calibration-iq']))

  return routes.map((route) => ({
    url: base + route,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }))
}
