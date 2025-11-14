import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
      alternates: {
        languages: {
          fr: `${baseUrl}/?lang=fr`,
          en: `${baseUrl}/?lang=en`,
          zh: `${baseUrl}/?lang=zh`,
          ru: `${baseUrl}/?lang=ru`,
          es: `${baseUrl}/?lang=es`,
          pt: `${baseUrl}/?lang=pt`,
        },
      },
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}

