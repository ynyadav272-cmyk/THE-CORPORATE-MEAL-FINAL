import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Menu from './pages/Menu'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Orders from './pages/Orders'
import OrderDetail from './pages/OrderDetail'
import { useAuthStore } from './store/authStore'
import { useCart } from './hooks/useCart'
import { useWishlist } from './hooks/useWishlist'
import { LogOut, UtensilsCrossed, Search, User, ShoppingCart, Heart } from 'lucide-react'

const CATEGORY_TABS = [
  { label: 'All Meals',  href: '/menu' },
  { label: 'LITE',       href: '/menu?tier=LITE' },
  { label: 'PRO',        href: '/menu?tier=PRO' },
  { label: 'ELITE',      href: '/menu?tier=ELITE' },
  { label: 'Beverages',  href: '/menu?category=BEVERAGE' },
]

function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-brand-900 via-accent-700 to-brand-900 text-white text-xs text-center py-2 px-4">
      🔥 Free delivery on your first week &mdash;{' '}
      <Link to="/signup" className="underline font-semibold text-accent-200 hover:text-white">
        Start free trial →
      </Link>
    </div>
  )
}

function IconLink({ to, count, label, children }: { to: string; count: number; label: string; children: React.ReactNode }) {
  return (
    <Link to={to} aria-label={label} className="relative flex items-center text-gray-600 hover:text-brand-700 transition">
      {children}
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
          {count > 9 ? '9+' : count}
        </span>
      )}
    </Link>
  )
}

function Nav() {
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const [term, setTerm] = useState('')

  const { cart } = useCart()
  const { wishlist } = useWishlist()

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = term.trim()
    navigate(q ? `/menu?q=${encodeURIComponent(q)}` : '/menu')
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Main nav row */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-black text-brand-700 text-lg shrink-0">
          <UtensilsCrossed size={22} />
          The Corporate Meal
        </Link>

        {/* Search bar — hidden on mobile */}
        <form
          onSubmit={submitSearch}
          className="hidden md:flex items-center gap-2 flex-1 max-w-sm bg-gray-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-400 rounded-lg px-3 py-2 transition"
        >
          <Search size={15} className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search meals & drinks…"
            className="bg-transparent text-sm w-full outline-none text-gray-700 placeholder-gray-400"
          />
        </form>

        <nav className="flex items-center gap-4 text-sm shrink-0">
          {user ? (
            <>
              <Link to="/dashboard" className="hidden lg:inline text-gray-700 hover:text-brand-700 font-medium">Dashboard</Link>
              <Link to="/menu"      className="hidden lg:inline text-gray-700 hover:text-brand-700 font-medium">Menu</Link>
              <IconLink to="/wishlist" count={wishlist.length} label="Wishlist">
                <Heart size={19} />
              </IconLink>
              <IconLink to="/cart" count={cart?.itemCount ?? 0} label="Cart">
                <ShoppingCart size={19} />
              </IconLink>
              <span className="hidden sm:inline text-gray-400 text-xs">{user.email}</span>
              <button
                onClick={logout}
                className="flex items-center gap-1 text-gray-500 hover:text-red-600 transition"
                title="Log out"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/menu"   className="hidden sm:inline text-gray-700 hover:text-brand-700 font-medium">Menu</Link>
              <Link to="/login"  className="flex items-center gap-1 text-gray-700 hover:text-brand-700 font-medium">
                <User size={15} /> Login
              </Link>
              <Link
                to="/signup"
                className="bg-accent-400 hover:bg-accent-500 text-brand-900 font-bold px-4 py-2 rounded-lg transition shadow-sm shadow-accent-900/20"
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Category strip — shown everywhere except the home page */}
      {!isHome && (
        <div className="border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto">
            {CATEGORY_TABS.map((tab) => (
              <Link
                key={tab.label}
                to={tab.href}
                className="shrink-0 text-sm font-medium px-4 py-2.5 text-gray-600 hover:text-brand-700 hover:bg-brand-50 transition whitespace-nowrap"
              >
                {tab.label}
              </Link>
            ))}
            {user && (
              <Link
                to="/orders"
                className="shrink-0 text-sm font-medium px-4 py-2.5 text-brand-600 hover:text-brand-700 hover:bg-brand-50 transition whitespace-nowrap ml-auto"
              >
                My Orders
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AnnouncementBar />
      <Nav />

      <main className={`flex-1 ${isHome ? '' : 'max-w-6xl w-full mx-auto px-4 py-8'}`}>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/signup"    element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password"  element={<ResetPassword />} />
          <Route path="/menu"      element={<Menu />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cart"      element={<Cart />} />
          <Route path="/wishlist"  element={<Wishlist />} />
          <Route path="/orders"    element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="*"          element={<div className="text-center py-20 text-gray-500">404 — page not found</div>} />
        </Routes>
      </main>

      {!isHome && (
        <footer className="text-center text-xs text-gray-400 py-4 border-t border-gray-100">
          © {new Date().getFullYear()} The Corporate Meal
        </footer>
      )}
    </div>
  )
}
