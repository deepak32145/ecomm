import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const [adminOpen, setAdminOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-400 tracking-tight">
          ShopNow
        </Link>

        <div className="flex items-center gap-5">
          <Link to="/" className="text-sm hover:text-indigo-400 transition">
            Home
          </Link>

          {user ? (
            <>
              <Link to="/cart" className="relative text-sm hover:text-indigo-400 transition">
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              <Link to="/orders" className="text-sm hover:text-indigo-400 transition">
                My Orders
              </Link>

              {user.role === 'admin' && (
                <div className="relative">
                  <button
                    onClick={() => setAdminOpen((o) => !o)}
                    className="text-sm hover:text-indigo-400 transition flex items-center gap-1"
                  >
                    Admin ▾
                  </button>
                  {adminOpen && (
                    <div
                      className="absolute right-0 top-full mt-1 bg-white text-gray-800 shadow-xl rounded-xl z-50 min-w-[160px] py-1"
                      onMouseLeave={() => setAdminOpen(false)}
                    >
                      <Link
                        to="/admin/products"
                        onClick={() => setAdminOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        Manage Products
                      </Link>
                      <Link
                        to="/admin/orders"
                        onClick={() => setAdminOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        Manage Orders
                      </Link>
                    </div>
                  )}
                </div>
              )}

              <span className="text-xs text-gray-400 hidden sm:block truncate max-w-[140px]">
                {user.email}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1.5 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
