import { useState, useEffect } from 'react'
import { getMyOrders } from '../api/orders'

const STATUS_STYLES = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const MyOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data.orders))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">📦</p>
        <p className="text-gray-500 text-lg">No orders yet.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-gray-400 font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Payment: {order.paymentMethod}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-600'}`}>
                {order.status}
              </span>
            </div>

            <div className="divide-y divide-gray-50">
              {order.products.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  {item.image && (
                    <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{item.title}</p>
                    <p className="text-xs text-gray-400">Qty: {item.qty} × ₹{item.price}</p>
                  </div>
                  <p className="text-sm font-bold text-gray-800">₹{(item.qty * item.price).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t mt-3 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-xs text-gray-500 flex-1">📍 {order.address}</p>
              <p className="font-bold text-gray-800 text-right">Total: ₹{order.totalAmount.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyOrders
