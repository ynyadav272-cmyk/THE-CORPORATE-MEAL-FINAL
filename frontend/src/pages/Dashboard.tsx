import { useQuery } from '@tanstack/react-query'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'
import { CalendarCheck, Flame, Star, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)

  const meQuery = useQuery({
    queryKey: ['me'],
    queryFn: async () => (await api.get('/users/me')).data,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Hi {user?.fullName?.split(' ')[0] ?? 'there'} 👋</h1>
        <p className="text-gray-600">Your healthy lunch dashboard.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card icon={<CalendarCheck className="text-brand-600" />} label="Active plan" value="No active plan" />
        <Card icon={<Flame className="text-orange-500" />} label="Meals this week" value="0 / 5" />
        <Card icon={<Star className="text-yellow-500" />} label="Avg rating you gave" value="—" />
        <Card icon={<Wallet className="text-blue-500" />} label="Wallet balance" value="₹0" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-lg mb-1">Get started</h2>
        <p className="text-gray-600 mb-4 text-sm">
          You don't have an active subscription yet. Browse this week's menu and pick a plan.
        </p>
        <Link
          to="/menu"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded text-sm font-medium"
        >
          Explore menu
        </Link>
      </div>

      {meQuery.isLoading && <p className="text-sm text-gray-500">Loading profile…</p>}
      {meQuery.error && <p className="text-sm text-red-600">Couldn't load profile.</p>}
      {meQuery.data?.data && (
        <details className="bg-gray-50 border border-gray-200 rounded p-3 text-xs text-gray-600">
          <summary className="cursor-pointer">Developer: /users/me response</summary>
          <pre className="mt-2 overflow-x-auto">{JSON.stringify(meQuery.data.data, null, 2)}</pre>
        </details>
      )}
    </div>
  )
}

function Card({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">{icon}</div>
      <div>
        <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  )
}
