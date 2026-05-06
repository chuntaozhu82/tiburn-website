'use client'

import { useState, useEffect } from 'react'
import { Eye, Truck, Check, X, Search, Clock, Loader2, Package, MapPin, Mail, CreditCard, XCircle } from 'lucide-react'

interface OrderItem {
  productId: string
  name: string
  quantity: number
  price: number
}

interface CustomerInfo {
  name: string
  email: string
  address: string
  phone: string
  city?: string
  country?: string
  postalCode?: string
}

interface Order {
  id: string
  orderNumber: string
  status: string
  total: number
  items: OrderItem[]
  customerInfo: CustomerInfo
  paymentIntent?: string
  createdAt: string
  updatedAt: string
}

const statusConfig: Record<string, { color: string; bgColor: string; label: string }> = {
  pending:   { color: 'text-yellow-700', bgColor: 'bg-yellow-100', label: 'Pending' },
  paid:      { color: 'text-blue-700',   bgColor: 'bg-blue-100',   label: 'Paid' },
  shipped:   { color: 'text-purple-700', bgColor: 'bg-purple-100', label: 'Shipped' },
  completed: { color: 'text-green-700',  bgColor: 'bg-green-100',  label: 'Completed' },
  cancelled: { color: 'text-red-700',    bgColor: 'bg-red-100',    label: 'Cancelled' },
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    fetchOrders()
  }, [])

  async function fetchOrders() {
    try {
      const res = await fetch('/api/admin/orders')
      if (res.ok) {
        const data = await res.json()
        setOrders(data)
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(orderId: string, newStatus: string) {
    setUpdating(orderId)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (res.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
        if (selectedOrder?.id === orderId) {
          setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null)
        }
      }
    } catch (error) {
      console.error('Failed to update order:', error)
    } finally {
      setUpdating(null)
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = !searchTerm ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerInfo.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    all:       orders.length,
    pending:   orders.filter(o => o.status === 'pending').length,
    paid:      orders.filter(o => o.status === 'paid').length,
    shipped:   orders.filter(o => o.status === 'shipped').length,
    completed: orders.filter(o => o.status === 'completed').length,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-Rajdhani text-3xl font-bold text-gray-900">Orders</h1>
        <p className="mt-1 text-sm text-gray-500">Manage and fulfill customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-5">
        {[
          { key: 'all', label: 'Total Orders', value: statusCounts.all, color: 'text-gray-900' },
          { key: 'pending', label: 'Pending', value: statusCounts.pending, color: 'text-yellow-600' },
          { key: 'paid', label: 'Paid', value: statusCounts.paid, color: 'text-blue-600' },
          { key: 'shipped', label: 'Shipped', value: statusCounts.shipped, color: 'text-purple-600' },
          { key: 'completed', label: 'Completed', value: statusCounts.completed, color: 'text-green-600' },
        ].map(stat => (
          <div
            key={stat.key}
            onClick={() => setFilterStatus(stat.key)}
            className={`rounded-xl border p-4 cursor-pointer transition-colors ${
              filterStatus === stat.key ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <p className={`mt-1 font-Rajdhani text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search by order #, customer name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-11 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="shipped">Shipped</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Clock className="h-12 w-12 mb-3" />
            <p className="text-lg font-medium">No orders found</p>
            <p className="text-sm">Orders will appear here when customers place them.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map(order => {
                const config = statusConfig[order.status] || { color: 'text-gray-700', bgColor: 'bg-gray-100', label: order.status }
                const isUpdating = updating === order.id
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900 font-mono text-sm">{order.orderNumber}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.customerInfo.name}</p>
                        <p className="text-xs text-gray-500">{order.customerInfo.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">${order.total.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.bgColor} ${config.color}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {isUpdating ? (
                          <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                        ) : (
                          <>
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            {order.status === 'paid' && (
                              <button
                                onClick={() => updateStatus(order.id, 'shipped')}
                                className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                                title="Mark as Shipped"
                              >
                                <Truck className="h-4 w-4" />
                              </button>
                            )}
                            {order.status === 'pending' && (
                              <button
                                onClick={() => updateStatus(order.id, 'shipped')}
                                className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                                title="Mark as Shipped"
                              >
                                <Truck className="h-4 w-4" />
                              </button>
                            )}
                            {order.status === 'shipped' && (
                              <button
                                onClick={() => updateStatus(order.id, 'completed')}
                                className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                                title="Mark as Completed"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                            )}
                            {(order.status === 'pending' || order.status === 'paid') && (
                              <button
                                onClick={() => updateStatus(order.id, 'cancelled')}
                                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                title="Cancel Order"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}>
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <div>
                <h2 className="font-Rajdhani text-xl font-bold text-gray-900">Order Details</h2>
                <p className="text-sm font-mono text-gray-500">{selectedOrder.orderNumber}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${(statusConfig[selectedOrder.status] || { color: 'text-gray-700', bgColor: 'bg-gray-100' }).bgColor} ${(statusConfig[selectedOrder.status] || { color: 'text-gray-700', bgColor: 'bg-gray-100' }).color}`}>
                  {(statusConfig[selectedOrder.status] || { label: selectedOrder.status }).label}
                </span>
                <button onClick={() => setSelectedOrder(null)} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Customer Info */}
              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  <Mail className="h-4 w-4" />
                  Customer Information
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">Name</p>
                    <p className="font-medium text-gray-900">{selectedOrder.customerInfo.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">{selectedOrder.customerInfo.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="font-medium text-gray-900">{selectedOrder.customerInfo.phone || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Order Date</p>
                    <p className="font-medium text-gray-900">{new Date(selectedOrder.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  <MapPin className="h-4 w-4" />
                  Shipping Address
                </h3>
                <p className="text-gray-900">{selectedOrder.customerInfo.address}</p>
                {(selectedOrder.customerInfo.city || selectedOrder.customerInfo.country) && (
                  <p className="text-gray-600">
                    {[selectedOrder.customerInfo.city, selectedOrder.customerInfo.postalCode, selectedOrder.customerInfo.country].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              {/* Order Items */}
              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  <Package className="h-4 w-4" />
                  Items ({selectedOrder.items.length})
                </h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-700">Total</p>
                  <p className="font-Rajdhani text-xl font-bold text-gray-900">${selectedOrder.total.toFixed(2)}</p>
                </div>
              </div>

              {/* Payment Info */}
              {selectedOrder.paymentIntent && (
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    <CreditCard className="h-4 w-4" />
                    Payment
                  </h3>
                  <p className="font-mono text-sm text-gray-600">{selectedOrder.paymentIntent}</p>
                </div>
              )}

              {/* Status Actions */}
              {(selectedOrder.status === 'pending' || selectedOrder.status === 'paid' || selectedOrder.status === 'shipped') && (
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">Update Status</h3>
                  <div className="flex flex-wrap gap-3">
                    {(selectedOrder.status === 'pending' || selectedOrder.status === 'paid') && (
                      <button
                        onClick={() => updateStatus(selectedOrder.id, 'shipped')}
                        disabled={!!updating}
                        className="inline-flex items-center gap-2 rounded-xl bg-purple-500 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-600 disabled:opacity-50"
                      >
                        <Truck className="h-4 w-4" />
                        Mark as Shipped
                      </button>
                    )}
                    {selectedOrder.status === 'shipped' && (
                      <button
                        onClick={() => updateStatus(selectedOrder.id, 'completed')}
                        disabled={!!updating}
                        className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 disabled:opacity-50"
                      >
                        <Check className="h-4 w-4" />
                        Mark as Completed
                      </button>
                    )}
                    {(selectedOrder.status === 'pending' || selectedOrder.status === 'paid') && (
                      <button
                        onClick={() => {
                          if (confirm('Cancel this order?')) updateStatus(selectedOrder.id, 'cancelled')
                        }}
                        disabled={!!updating}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <X className="h-4 w-4" />
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
