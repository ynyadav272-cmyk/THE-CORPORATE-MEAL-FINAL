import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/axiosClient'
import { MailCheck } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { data } = await api.post('/auth/forgot-password', { email })
      setDevResetUrl(data?.data?.resetUrl ?? null)
      setSent(true)
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
          <MailCheck size={24} />
        </div>
        <h1 className="text-xl font-semibold">Check your email</h1>
        <p className="text-gray-600 text-sm">
          If <span className="font-medium text-gray-800">{email}</span> is registered, we've sent a link to reset your password.
          The link expires in 30 minutes.
        </p>

        {devResetUrl && (
          <div className="text-left bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 space-y-1">
            <p className="font-semibold">Dev mode — no email provider configured yet:</p>
            <a href={devResetUrl} className="underline break-all text-amber-900">
              {devResetUrl}
            </a>
          </div>
        )}

        <Link to="/login" className="inline-block text-sm text-brand-700 hover:underline pt-2">
          Back to login
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10">
      <h1 className="text-2xl font-semibold mb-1">Forgot password?</h1>
      <p className="text-gray-600 mb-6 text-sm">
        Enter the email on your account and we'll send you a reset link.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white py-2.5 rounded font-medium"
        >
          {loading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4 text-center">
        Remembered it?{' '}
        <Link to="/login" className="text-brand-700 hover:underline">Back to login</Link>
      </p>
    </div>
  )
}
