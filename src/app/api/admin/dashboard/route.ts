import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('admin_token')?.value
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    // Fetch real stats
    const [
      totalProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue,
      recentOrders,
      topProducts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: 'pending' } }),
      prisma.order.count({ where: { status: 'completed' } }),
      prisma.order.count({ where: { status: 'cancelled' } }),
      prisma.order.aggregate({
        _sum: { total: true },
        where: { status: { in: ['paid', 'shipped', 'completed'] } },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.orderItem.groupBy({
        by: ['productId'],
        _sum: { quantity: true },
        orderBy: { _sum: { quantity: 'desc' } },
        take: 5,
      }),
    ])

    // Fetch product names for top products
    const topProductsWithNames = await Promise.all(
      topProducts.map(async (tp) => {
        const product = await prisma.product.findUnique({
          where: { id: tp.productId },
          include: { translations: { where: { locale: 'en' } } },
        })
        return {
          productId: tp.productId,
          name: product?.translations[0]?.name || 'Unknown',
          totalQuantity: tp._sum.quantity || 0,
        }
      })
    )

    // Parse order items and customer info
    const recentOrdersWithDetails = recentOrders.map(order => {
      let items: Record<string, unknown>[] = []
      let customer: Record<string, unknown> = {}
      try {
        items = JSON.parse(order.items)
        customer = JSON.parse(order.customerInfo)
      } catch {}
      return {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        total: order.total,
        items,
        customer,
        createdAt: order.createdAt,
      }
    })

    return NextResponse.json({
      stats: {
        totalProducts,
        totalOrders,
        pendingOrders,
        completedOrders,
        cancelledOrders,
        totalRevenue: totalRevenue._sum.total || 0,
      },
      recentOrders: recentOrdersWithDetails,
      topProducts: topProductsWithNames,
    })
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
