import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSingleProduct } from '../api/products'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [selectedImg, setSelectedImg] = useState(0)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    getSingleProduct(id)
      .then(({ data }) => setProduct(data.product))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const handleAdd = () => {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (!product) {
    return <div className="text-center text-gray-500 py-20">Product not found.</div>
  }

  return (
    <div className="max-w-5xl mx-auto">
      <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-gray-700 mb-4 block">
        ← Back
      </button>
      <div className="bg-white rounded-2xl shadow-md overflow-hidden md:flex">
        {/* Images */}
        <div className="md:w-1/2 p-6">
          <img
            src={product.images?.[selectedImg]?.url || 'https://placehold.co/400x300?text=No+Image'}
            alt={product.title}
            className="w-full h-80 object-contain rounded-xl bg-gray-50"
          />
          {product.images?.length > 1 && (
            <div className="flex gap-2 mt-4">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img.url}
                  alt=""
                  onClick={() => setSelectedImg(i)}
                  className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 transition ${
                    selectedImg === i ? 'border-indigo-500' : 'border-transparent hover:border-gray-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="md:w-1/2 p-6 flex flex-col justify-center">
          <span className="text-xs text-indigo-600 font-medium uppercase tracking-wide">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">{product.title}</h1>
          <p className="text-gray-500 mt-3 leading-relaxed text-sm">{product.about}</p>

          <div className="flex items-center gap-4 mt-6">
            <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${
                product.stock > 0
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="mt-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-gray-700">Qty:</span>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition font-medium"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 font-medium">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition font-medium"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={handleAdd}
                className={`w-full py-3 rounded-xl font-medium transition ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-4">Sold: {product.sold || 0} units</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
