'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Package,
  ShoppingCart,
  Clock,
  TrendingUp,
  DollarSign,
  CheckCircle,
  XCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react'

interface DashboardData {
  stats: {
    totalProducts: number
    totalOrders: number
    pendingOrders: number
    completedOrders: number
    cancelledOrders: number
    totalRevenue: number
  }
  recentOrders: Array<{
    id: string
    orderNumber: string
    status: string
    total: number
    customer: { name?: string; email?: string }
    items: Array<{ name: string; quantity: number; price: number }>
    createdAt: string
  }>
  topProducts: Array<{
    productId: string
    name: string
    totalQuantity: number
  }>
}

const statusConfig: Record<string, { label: string; color: string }> = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-700' },
  paid:      { label: 'Paid',      color: 'bg-blue-100 text-blue-700' },
  shipped:   { label: 'Shipped',   color: 'bg-purple-100 text-purple-700' },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700' },
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(setData)
      .catch(() => setError('Failed to load dashboard data'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
        {error || 'Failed to load dashboard'}
      </div>
    )
  }

  const { stats, recentOrders, topProducts } = data

  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts.toString(),
      icon: Package,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders.toString(),
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      label: 'Revenue (USD)',
      value: `$${stats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ]

  const miniStats = [
    { label: 'Completed', value: stats.completedOrders, icon: CheckCircle, color: 'text-green-600' },
    { label: 'Cancelled', value: stats.cancelledOrders, icon: XCircle, color: 'text-red-600' },
    { label: 'Top Product Sales', value: topProducts[0]?.totalQuantity ?? 0, icon: TrendingUp, color: 'text-purple-600' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-Rajdhani text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here&apos;s what&apos;s happening with your store.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(card => (
          <div key={card.label} className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{card.label}</p>
                <p className="mt-2 font-Rajdhani text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.bg}`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mini Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {miniStats.map(ms => (
          <div key={ms.label} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4">
            <ms.icon className={`h-5 w-5 ${ms.color}`} />
            <div>
              <p className="text-xs text-gray-500">{ms.label}</p>
              <p className="font-Rajdhani text-xl font-bold text-gray-900">{ms.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="font-Rajdhani text-lg font-bold text-gray-900">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-orange-500 hover:text-orange-600">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Order ID', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-400">
                      No orders yet
                    </td>
                  </tr>
                ) : recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-mono font-medium text-gray-900">
                      {order.orderNumber}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
                      {order.customer?.name || '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusConfig[order.status]?.color || 'bg-gray-100 text-gray-600'}`}>
                        {statusConfig[order.status]?.label || order.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="font-Rajdhani text-lg font-bold text-gray-900">Top Selling</h2>
            <Link href="/admin/products" className="text-sm text-orange-500 hover:text-orange-600">
              Manage →
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {topProducts.length === 0 ? (
              <p className="px-6 py-8 text-center text-sm text-gray-400">No sales data yet</p>
            ) : topProducts.map((product, i) => (
              <div key={product.productId} className="flex items-center gap-3 px-6 py-3">
                <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  i === 0 ? 'bg-yellow-100 text-yellow-700' :
                  i === 1 ? 'bg-gray-100 text-gray-600' :
                  i === 2 ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-50 text-gray-500'
                }`}>
                  {i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-400">{product.totalQuantity} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/products" className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-orange-400 hover:shadow-md">
          <Package className="h-8 w-8 text-orange-500" />
          <h3 className="mt-4 font-semibold text-gray-900">Manage Products</h3>
          <p className="mt-1 text-sm text-gray-500">Add, edit, or remove products</p>
          <span className="mt-3 inline-flex items-center text-sm text-orange-500 opacity-0 transition-opacity group-hover:opacity-100">
            Go to products <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </span>
        </Link>
        <Link href="/admin/orders" className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-orange-400 hover:shadow-md">
          <ShoppingCart className="h-8 w-8 text-orange-500" />
          <h3 className="mt-4 font-semibold text-gray-900">Process Orders</h3>
          <p className="mt-1 text-sm text-gray-500">Review and fulfill customer orders</p>
          {stats.pendingOrders > 0 && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
              {stats.pendingOrders} pending
            </span>
          )}
          <span className="mt-3 inline-flex items-center text-sm text-orange-500 opacity-0 transition-opacity group-hover:opacity-100">
            Go to orders <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </span>
        </Link>
        <Link href="/zh/admin/content" className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-orange-400 hover:shadow-md">
          <TrendingUp className="h-8 w-8 text-orange-500" />
          <h3 className="mt-4 font-semibold text-gray-900">Edit Content</h3>
          <p className="mt-1 text-sm text-gray-500">Update banners and page content</p>
          <span className="mt-3 inline-flex items-center text-sm text-orange-500 opacity-0 transition-opacity group-hover:opacity-100">
            Go to content <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </div>
  )
}
