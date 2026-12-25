import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'

export default function Signup() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { data } = await api.post('/auth/signup', { fullName, email, phone, password })
      if (!data?.success) {
        setError(data?.message ?? 'Signup failed')
        return
      }
      const t = data.data
      setAuth(
        { accessToken: t.accessToken, refreshToken: t.refreshToken },
        { id: t.user.id, email: t.user.email, fullName: t.user.fullName, role: t.user.role }
      )
      navigate('/dashboard')
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Signup failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-semibold mb-1">Create your account</h1>
      <p className="text-gray-600 mb-6 text-sm">2 minutes. Then pick a plan.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Full name" type="text" value={fullName} onChange={setFullName} required />
        <Field label="Work email" type="email" value={email} onChange={setEmail} required />
        <Field label="Phone (optional)" type="tel" value={phone} onChange={setPhone} />
        <Field label="Password (min 8 chars)" type="password" value={password} onChange={setPassword} required />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white py-2.5 rounded font-medium"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-700 hover:underline">Log in</Link>
      </p>
    </div>
  )
}

function Field({
  label, type, value, onChange, required,
}: { label: string; type: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
    </div>
  )
}
