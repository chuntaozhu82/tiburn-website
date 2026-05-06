import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const series = searchParams.get('series')

    const products = await prisma.product.findMany({
      where: {
        published: true,
        ...(series && series !== 'all' ? { series: { slug: series } } : {})
      },
      include: {
        series: {
          include: { translations: true }
        },
        translations: true
      },
      orderBy: [
        { featured: 'desc' },
        { createdAt: 'desc' }
      ]
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('GET products error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
