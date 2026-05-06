import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

async function getAuthenticatedUser(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return null
  return verifyToken(token)
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser(req)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        series: { include: { translations: true } },
        translations: true,
      },
    })

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('GET product error:', error)
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser(req)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()

    // Destructure all fields
    const {
      // Basic
      price,
      seriesId,
      slug,
      featured,
      published,
      // Translations
      translations,
      // Images & Links
      images,
      amazonLinks,
      tiktokLink,
      // Specs
      specs,
    } = body

    // Find series
    let seriesIdToUse = seriesId
    if (seriesId) {
      const series = await prisma.series.findUnique({ where: { slug: seriesId } })
      if (!series) {
        return NextResponse.json({ error: 'Series not found' }, { status: 404 })
      }
      seriesIdToUse = series.id
    }

    // Update translations if provided
    if (translations && Array.isArray(translations)) {
      for (const t of translations) {
        await prisma.productTranslation.upsert({
          where: { productId_locale: { productId: id, locale: t.locale } },
          update: {
            name: t.name || '',
            tagline: t.tagline || '',
            description: t.description || '',
            features: t.features || '',
          },
          create: {
            productId: id,
            locale: t.locale,
            name: t.name || '',
            tagline: t.tagline || '',
            description: t.description || '',
            features: t.features || '',
          },
        })
      }
    }

    // Build update data
    const updateData: Record<string, unknown> = {}
    if (price !== undefined) updateData.price = price
    if (seriesIdToUse) updateData.seriesId = seriesIdToUse
    if (featured !== undefined) updateData.featured = featured
    if (published !== undefined) updateData.published = published
    if (slug !== undefined) updateData.slug = slug
    if (images !== undefined) updateData.images = typeof images === 'string' ? images : JSON.stringify(images)
    if (amazonLinks !== undefined) updateData.amazonLinks = typeof amazonLinks === 'string' ? amazonLinks : JSON.stringify(amazonLinks)
    if (tiktokLink !== undefined) updateData.tiktokLink = tiktokLink
    if (specs !== undefined) updateData.specs = typeof specs === 'string' ? specs : JSON.stringify(specs)

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        series: { include: { translations: true } },
        translations: true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('PUT product error:', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser(req)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    await prisma.product.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE product error:', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
