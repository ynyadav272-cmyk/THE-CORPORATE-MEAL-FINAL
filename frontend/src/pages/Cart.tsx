import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useCart } from '../hooks/useCart'
import { api } from '../api/axiosClient'
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from 'lucide-react'

export default function Cart() {
  const { cart, isLoading, updateQuantity, removeFromCart } = useCart()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [checkingOut, setCheckingOut] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleCheckout() {
    setError(null)
    setCheckingOut(true)
    try {
      const { data } = await api.post('/orders/checkout')
      queryClient.setQueryData(['cart'], { items: [], itemCount: 0, subtotal: 0 })
      navigate(`/orders/${data.data.id}`)
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Checkout failed. Please try again.')
    } finally {
      setCheckingOut(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />)}
      </div>
    )
  }

  const items = cart?.items ?? []

  if (items.length === 0) {
    return (
      <div className="text-center py-20 space-y-3">
        <div className="w-14 h-14 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
          <ShoppingCart size={24} />
        </div>
        <h1 className="text-xl font-semibold text-gray-900">Your cart is empty</h1>
        <p className="text-gray-500 text-sm">Browse the menu and add something high-protein.</p>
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
    <div className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-black text-gray-900">Your Cart</h1>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.mealId}
            className="flex items-center gap-4 bg-white border border-gray-200 rounded-2xl p-4"
          >
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 shrink-0 overflow-hidden flex items-center justify-center text-3xl">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              ) : '🍱'}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
              <p className="text-sm text-gray-500">₹{item.unitPrice} each</p>
              {!item.isActive && (
                <p className="text-xs text-red-600 mt-0.5">No longer available — please remove</p>
              )}
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
              <button
                onClick={() => updateQuantity.mutate({ mealId: item.mealId, quantity: item.quantity - 1 })}
                disabled={item.quantity <= 1 || updateQuantity.isPending}
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-600 disabled:opacity-30"
              >
                <Minus size={14} />
              </button>
              <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity.mutate({ mealId: item.mealId, quantity: item.quantity + 1 })}
                disabled={updateQuantity.isPending}
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand-600"
              >
                <Plus size={14} />
              </button>
            </div>

            <span className="w-20 text-right font-bold text-gray-900">₹{item.lineTotal}</span>

            <button
              onClick={() => removeFromCart.mutate(item.mealId)}
              className="text-gray-400 hover:text-red-600 shrink-0"
              aria-label="Remove"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between text-lg">
          <span className="text-gray-600">Subtotal ({cart?.itemCount} items)</span>
          <span className="font-black text-gray-900">₹{cart?.subtotal}</span>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          onClick={handleCheckout}
          disabled={checkingOut || items.some((i) => !i.isActive)}
          className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white font-bold py-3 rounded-xl transition"
        >
          {checkingOut ? 'Placing order…' : (
            <>
              Checkout <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
