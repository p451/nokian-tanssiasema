import { MetadataRoute } from 'next'

const baseUrl = 'https://nokiantanssiasema.fi'

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedContentDate = new Date()
  const legalContentDate = new Date('2026-07-30')

  return [
    {
      url: baseUrl,
      lastModified: updatedContentDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/hinnasto`,
      lastModified: updatedContentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: legalContentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-use`,
      lastModified: legalContentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
