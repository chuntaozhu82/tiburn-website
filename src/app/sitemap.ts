import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

const BASE_URL = 'https://www.tiburn.com'
const LOCALES = ['zh', 'en', 'ja', 'ko']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products: { slug: string; updatedAt: Date }[] = []

  try {
    products = await prisma.product.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true }
    })
  } catch (e) {
    console.warn('⚠️ Sitemap: Database not available, using static pages only')
  }

  const staticPages: MetadataRoute.Sitemap = []

  // Static pages for each locale
  for (const locale of LOCALES) {
    staticPages.push(
      {
        url: `${BASE_URL}/${locale}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 1,
      },
      {
        url: `${BASE_URL}/${locale}/products`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/${locale}/about`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: `${BASE_URL}/${locale}/contact`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: `${BASE_URL}/${locale}/cart`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      }
    )

    // Product pages
    for (const product of products) {
      staticPages.push({
        url: `${BASE_URL}/${locale}/products/${product.slug}`,
        lastModified: new Date(product.updatedAt),
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }
  }

  return staticPages
}
