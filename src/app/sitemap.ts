import { MetadataRoute } from 'next'

const baseUrl = 'https://nokiantanssiasema.fi'

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedContentDate = new Date()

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
      url: `${baseUrl}/aloita-tanssi`,
      lastModified: updatedContentDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/aikataulu`,
      lastModified: updatedContentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ajankohtaista`,
      lastModified: updatedContentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]
}
