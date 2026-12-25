import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api/axiosClient'
import { useAuthStore } from '../store/authStore'

export default function Login() {
  const [params] = useSearchParams()
  const sessionExpired = params.get('reason') === 'session_expired'

  const [email, setEmail] = useState('')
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
      const { data } = await api.post('/auth/login', { email, password })
      if (!data?.success) {
        setError(data?.message ?? 'Login failed')
        return
      }
      const t = data.data
      setAuth(
        { accessToken: t.accessToken, refreshToken: t.refreshToken },
        { id: t.user.id, email: t.user.email, fullName: t.user.fullName, role: t.user.role }
      )
      navigate('/dashboard')
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Could not log in. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
      <p className="text-gray-600 mb-6 text-sm">Log in to manage your subscription.</p>

      {sessionExpired && (
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-2 mb-4">
          Your session expired. Please log in again to continue.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email" type="email" value={email} onChange={setEmail} required />
        <div>
          <Field label="Password" type="password" value={password} onChange={setPassword} required />
          <div className="text-right mt-1.5">
            <Link to="/forgot-password" className="text-xs text-brand-600 hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white py-2.5 rounded font-medium"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4 text-center">
        No account yet?{' '}
        <Link to="/signup" className="text-brand-700 hover:underline">Sign up</Link>
      </p>

      <p className="text-xs text-gray-400 mt-6 text-center">
        Demo admin: <code className="bg-gray-100 px-1">admin@corporatemeal.test</code> / <code className="bg-gray-100 px-1">admin123</code>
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
