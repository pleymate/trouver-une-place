import { MetadataRoute } from 'next'
import stats from '@/lib/data/stats.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'
  // Use the dataset date rather than "now", so search engines only see a change
  // when the content actually changed.
  const lastModified = stats.dataDate ? new Date(stats.dataDate) : new Date()

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
