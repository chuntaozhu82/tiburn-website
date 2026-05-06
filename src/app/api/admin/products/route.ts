import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

async function getAuthenticatedUser(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return null
  return verifyToken(token)
}

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const products = await prisma.product.findMany({
      include: {
        series: {
          include: { translations: true }
        },
        translations: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('GET products error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const {
      name,
      price = 0,
      seriesId,
      featured = false,
      published = true,
      images,
      specs,
      amazonLinks,
      tiktokLink,
      translations,
    } = body

    if (!name || !seriesId) {
      return NextResponse.json({ error: 'Name and series are required' }, { status: 400 })
    }

    // Find series by slug
    const series = await prisma.series.findUnique({ where: { slug: seriesId } })
    if (!series) {
      return NextResponse.json({ error: 'Series not found' }, { status: 404 })
    }

    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

    // Default images
    const defaultImages = JSON.stringify(['https://placehold.co/600x600/1a1a1a/f97316?text=Product+Image'])

    const product = await prisma.product.create({
      data: {
        slug,
        price,
        seriesId: series.id,
        featured,
        published,
        images: images ? (typeof images === 'string' ? images : JSON.stringify(images)) : defaultImages,
        specs: specs ? (typeof specs === 'string' ? specs : JSON.stringify(specs)) : JSON.stringify({}),
        amazonLinks: amazonLinks ? (typeof amazonLinks === 'string' ? amazonLinks : JSON.stringify(amazonLinks)) : JSON.stringify({}),
        tiktokLink: tiktokLink || '',
        translations: translations && Array.isArray(translations) ? {
          create: translations.map((t: { locale: string; name?: string; tagline?: string; description?: string; features?: string }) => ({
            locale: t.locale,
            name: t.name || name,
            tagline: t.tagline || '',
            description: t.description || '',
            features: t.features || '',
          })),
        } : {
          create: [
            { locale: 'en', name, tagline: '', description: '', features: '' },
            { locale: 'zh', name, tagline: '', description: '', features: '' },
            { locale: 'ja', name, tagline: '', description: '', features: '' },
            { locale: 'ko', name, tagline: '', description: '', features: '' },
          ],
        },
      },
      include: {
        series: { include: { translations: true } },
        translations: true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('POST product error:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
