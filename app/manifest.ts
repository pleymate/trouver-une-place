import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trouveruneplace.com'
  
  return {
    name: 'Trouver une place - Find parking in Paris',
    short_name: 'Trouver une place',
    description: 'Find free and paid parking spots in Paris with our interactive map',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    categories: ['utilities', 'navigation'],
    lang: 'fr',
    dir: 'ltr',
    scope: '/',
    id: '/',
  }
}

