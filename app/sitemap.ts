import type { MetadataRoute } from 'next'
import { getAllInsights } from '@/lib/insights'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://accordantai.co.uk'

export default function sitemap(): MetadataRoute.Sitemap {
  const insights = getAllInsights()

  const insightEntries: MetadataRoute.Sitemap = insights.map(post => ({
    url: `${BASE_URL}/insights/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/insights`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...insightEntries,
  ]
}
