import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api/orders'

const Cart = () => {
  const { cart, removeFromCart, updateQty, clearCart, totalAmount } = useCart()
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleOrder = async () => {
    if (!address.trim()) {
      setError('Please enter a delivery address')
      return
    }
    setLoading(true)
    setError('')
    try {
      const products = cart.map((item) => ({ productId: item.productId, qty: item.qty }))
      await createOrder({ products, address, paymentMethod })
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">🛒</p>
        <p className="text-gray-500 text-lg mb-6">Your cart is empty</p>
        <button
          onClick={() => navigate('/')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg transition font-medium"
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h1>
      <div className="md:flex gap-6">
        {/* Items */}
        <div className="md:flex-1 space-y-3">
          {cart.map((item) => (
            <div key={item.productId} className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center">
              <img
                src={item.image || 'https://placehold.co/80?text=?'}
                alt={item.title}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 truncate">{item.title}</h3>
                <p className="text-indigo-600 font-bold mt-1">₹{item.price}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQty(item.productId, item.qty - 1)}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-sm transition"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, Math.min(item.stock, item.qty + 1))}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-sm transition"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-red-500 hover:text-red-600 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-bold text-gray-800 flex-shrink-0">
                ₹{(item.price * item.qty).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="md:w-80 mt-4 md:mt-0">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
            </div>

            <div className="border-t pt-3 flex justify-between font-bold text-gray-800 text-lg mb-4">
              <span>Total</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no., Street, City, PIN code..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
            >
              <option value="COD">Cash on Delivery</option>
              <option value="Online">Online Payment</option>
            </select>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-2 rounded-lg text-sm mb-3">
                {error}
              </div>
            )}

            <button
              onClick={handleOrder}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
