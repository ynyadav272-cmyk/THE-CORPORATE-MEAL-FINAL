import { Link } from 'react-router-dom'
import { useWishlist } from '../hooks/useWishlist'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'

export default function Wishlist() {
  const { wishlist, isLoading, removeFromWishlist, moveToCart } = useWishlist()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse" />)}
      </div>
    )
  }

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-20 space-y-3">
        <div className="w-14 h-14 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
          <Heart size={24} />
        </div>
        <h1 className="text-xl font-semibold text-gray-900">Your wishlist is empty</h1>
        <p className="text-gray-500 text-sm">Tap the heart on any meal to save it for later.</p>
        <Link
          to="/menu"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-2.5 rounded-lg mt-2"
        >
          Explore menu
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gray-900">Your Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div key={item.mealId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-50 via-brand-100 to-brand-200 flex items-center justify-center overflow-hidden">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-6xl">🍱</span>
              )}
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-gray-900">{item.name}</h3>
                <span className="font-black text-gray-900 shrink-0">₹{item.price}</span>
              </div>
              {item.description && <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>}
              {!item.isActive && (
                <p className="text-xs text-red-600">No longer available</p>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => moveToCart.mutate(item.mealId)}
                  disabled={!item.isActive || moveToCart.isPending}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-2 rounded-lg text-sm transition"
                >
                  <ShoppingCart size={14} /> Move to cart
                </button>
                <button
                  onClick={() => removeFromWishlist.mutate(item.mealId)}
                  className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-red-600 border border-gray-200 rounded-lg shrink-0"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
