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

// GET /api/admin/content - List all content blocks
export async function GET(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const locale = searchParams.get('locale') || 'en'

    const blocks = await prisma.contentBlock.findMany({
      where: { locale },
      orderBy: { key: 'asc' },
    })

    return NextResponse.json(blocks)
  } catch (error) {
    console.error('GET /api/admin/content error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

// POST /api/admin/content - Create or update content block
export async function POST(req: NextRequest) {
  try {
    if (!getAdmin(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { key, locale, content } = body

    if (!key || !locale || content === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const block = await prisma.contentBlock.upsert({
      where: {
        key_locale: { key, locale },
      },
      update: { content },
      create: { key, locale, content },
    })

    return NextResponse.json(block)
  } catch (error) {
    console.error('POST /api/admin/content error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
