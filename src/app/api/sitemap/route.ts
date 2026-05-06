import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const BASE_URL = 'https://www.tiburn.com'
const LOCALES = ['zh', 'en', 'ja', 'ko']

export async function GET(_req: NextRequest) {
  try {
    const products = await prisma.product.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true }
    })

    let urls = ''

    // Static pages
    for (const locale of LOCALES) {
      urls += `
  <url>
    <loc>${BASE_URL}/${locale}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1</priority>
    <xhtml:link rel="alternate" hreflang="zh" href="${BASE_URL}/zh"/>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}/en"/>
    <xhtml:link rel="alternate" hreflang="ja" href="${BASE_URL}/ja"/>
    <xhtml:link rel="alternate" hreflang="ko" href="${BASE_URL}/ko"/>
  </url>
  <url>
    <loc>${BASE_URL}/${locale}/products</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
    }

    // Product pages
    for (const product of products) {
      const lastmod = new Date(product.updatedAt).toISOString().split('T')[0]
      for (const locale of LOCALES) {
        urls += `
  <url>
    <loc>${BASE_URL}/${locale}/products/${product.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${BASE_URL}/images/products/${product.slug}.jpg</image:loc>
      <image:title>${product.slug}</image:title>
    </image:image>
  </url>`
      }
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`

    return new NextResponse(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600'
      }
    })
  } catch (error) {
    console.error('Sitemap error:', error)
    return NextResponse.json({ error: 'Failed to generate sitemap' }, { status: 500 })
  }
}
