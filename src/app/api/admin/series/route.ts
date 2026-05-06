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

    const series = await prisma.series.findMany({
      include: { translations: true },
      orderBy: { createdAt: 'asc' }
    })

    return NextResponse.json(series)
  } catch (error) {
    console.error('GET series error:', error)
    return NextResponse.json({ error: 'Failed to fetch series' }, { status: 500 })
  }
}
