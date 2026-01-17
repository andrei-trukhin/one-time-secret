import { MetadataRoute } from 'next'
import { locales } from '@/config/i18n'

const BASE_URL = 'https://one-time-secret.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/privacy']
  
  const sitemapEntries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of routes) {
      sitemapEntries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
      })
    }
  }

  return sitemapEntries
}
