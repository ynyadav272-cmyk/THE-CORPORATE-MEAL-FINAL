import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '../api/axiosClient'
import { CheckCircle2, Package } from 'lucide-react'

interface OrderItem {
  mealId: number
  mealName: string
  unitPrice: number
  quantity: number
  lineTotal: number
}

interface OrderDetailData {
  id: number
  status: string
  totalAmount: number
  createdAt: string
  items: OrderItem[]
}

export default function OrderDetail() {
  const { id } = useParams()

  const orderQuery = useQuery({
    queryKey: ['order', id],
    queryFn: async () => (await api.get(`/orders/${id}`)).data.data as OrderDetailData,
  })

  if (orderQuery.isLoading) {
    return <div className="h-64 bg-gray-100 rounded-2xl animate-pulse max-w-2xl mx-auto" />
  }

  if (orderQuery.error || !orderQuery.data) {
    return (
      <div className="text-center py-20 space-y-3">
        <h1 className="text-xl font-semibold text-gray-900">Order not found</h1>
        <Link to="/orders" className="text-brand-600 hover:underline text-sm">Back to orders</Link>
      </div>
    )
  }

  const order = orderQuery.data

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
          <CheckCircle2 size={28} />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Order placed!</h1>
        <p className="text-gray-500 text-sm">
          Order #{order.id} · {new Date(order.createdAt).toLocaleString()}
        </p>
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-brand-50 text-brand-700 uppercase tracking-wide">
          {order.status}
        </span>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Package size={16} /> Order summary
        </h2>

        <div className="divide-y divide-gray-100">
          {order.items.map((item) => (
            <div key={item.mealId} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-medium text-gray-900">{item.mealName}</p>
                <p className="text-gray-500">₹{item.unitPrice} x {item.quantity}</p>
              </div>
              <span className="font-bold text-gray-900">₹{item.lineTotal}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-lg">
          <span className="text-gray-600">Total</span>
          <span className="font-black text-gray-900">₹{order.totalAmount}</span>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link to="/orders" className="text-sm text-brand-600 hover:underline">View all orders</Link>
        <span className="text-gray-300">·</span>
        <Link to="/menu" className="text-sm text-brand-600 hover:underline">Continue browsing</Link>
      </div>
    </div>
  )
}
