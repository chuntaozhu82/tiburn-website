import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { verifyToken } from '@/lib/auth'

const prisma = new PrismaClient()

// Helper: verify admin token from cookies
function getAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return null
  return verifyToken(token)
}

// GET /api/admin/banners - List all banners
export async function GET(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const banners = await prisma.banner.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    })

    return NextResponse.json(banners)
  } catch (error) {
    console.error('GET /api/admin/banners error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

// POST /api/admin/banners - Create banner
export async function POST(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { key, imageUrl, linkUrl, locale, order, active } = body

    if (!key || !imageUrl || !locale) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const banner = await prisma.banner.create({
      data: { key, imageUrl, linkUrl, locale, order: order || 0, active: active !== false },
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('POST /api/admin/banners error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

// PUT /api/admin/banners - Update banner
export async function PUT(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { id, imageUrl, linkUrl, order, active } = body

    if (!id) {
      return NextResponse.json({ error: 'Missing banner id' }, { status: 400 })
    }

    const updateData: Record<string, unknown> = {}
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl
    if (linkUrl !== undefined) updateData.linkUrl = linkUrl
    if (order !== undefined) updateData.order = order
    if (active !== undefined) updateData.active = active

    const banner = await prisma.banner.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('PUT /api/admin/banners error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

// DELETE /api/admin/banners - Delete banner
export async function DELETE(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Missing banner id' }, { status: 400 })
    }

    await prisma.banner.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/admin/banners error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
