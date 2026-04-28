import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://dripped.africa', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: 'https://dripped.africa/shop', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: 'https://dripped.africa/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    ...[1,2,3,4,5,6,7,8].map(id => ({
      url: `https://dripped.africa/shop/${id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
