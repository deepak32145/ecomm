import { useState, useEffect } from 'react'
import { getAllOrders, updateOrderStatus } from '../../api/orders'

const STATUS_STYLES = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(null)

  useEffect(() => {
    getAllOrders()
      .then(({ data }) => setOrders(data.orders))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId)
    try {
      const { data } = await updateOrderStatus(orderId, status)
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data.order : o)))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status')
    } finally {
      setUpdating(null)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        All Orders <span className="text-base font-normal text-gray-400">({orders.length})</span>
      </h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-500 py-20">No orders yet.</div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-sm font-medium text-gray-700 mt-0.5">{order.user?.email || 'Unknown'}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleString('en-IN')} · {order.paymentMethod}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-600'}`}>
                    {order.status}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    disabled={updating === order._id}
                    className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {order.products.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-2">
                    {item.image && (
                      <img src={item.image} alt={item.title} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                    )}
                    <span className="flex-1 text-sm text-gray-700 truncate">{item.title}</span>
                    <span className="text-xs text-gray-400">×{item.qty}</span>
                    <span className="text-sm font-semibold text-gray-800">₹{(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t mt-3 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <p className="text-xs text-gray-500">📍 {order.address}</p>
                <p className="font-bold text-gray-800">Total: ₹{order.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminOrders
