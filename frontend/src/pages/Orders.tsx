import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '../api/axiosClient'
import { Package, ChevronRight } from 'lucide-react'

interface OrderSummary {
  id: number
  status: string
  totalAmount: number
  createdAt: string
  items: { mealName: string; quantity: number }[]
}

export default function Orders() {
  const ordersQuery = useQuery({
    queryKey: ['orders'],
    queryFn: async () => (await api.get('/orders')).data.data as OrderSummary[],
  })

  if (ordersQuery.isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
      </div>
    )
  }

  const orders = ordersQuery.data ?? []

  if (orders.length === 0) {
    return (
      <div className="text-center py-20 space-y-3">
        <div className="w-14 h-14 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
          <Package size={24} />
        </div>
        <h1 className="text-xl font-semibold text-gray-900">No orders yet</h1>
        <p className="text-gray-500 text-sm">Your placed orders will show up here.</p>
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
      <h1 className="text-3xl font-black text-gray-900">Your Orders</h1>

      <div className="space-y-3">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="flex items-center gap-4 bg-white border border-gray-200 rounded-2xl p-4 hover:border-brand-300 hover:shadow-sm transition"
          >
            <div className="w-11 h-11 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <Package size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 truncate">
                {order.items.map((i) => `${i.mealName} x${i.quantity}`).join(', ')}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <span className="font-black text-gray-900 shrink-0">₹{order.totalAmount}</span>
            <ChevronRight size={18} className="text-gray-300 shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  )
}
