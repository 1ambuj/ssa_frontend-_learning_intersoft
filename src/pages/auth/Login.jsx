import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import Icon from '../../components/common/Icon'
import { useAuth } from '../../context/AuthContext'
import { ApiError } from '../../services/api'

const highlights = [
  { icon: 'bookOpen', label: 'GST, Tax & Audit learning paths' },
  { icon: 'award', label: 'Track progress and certificates' },
  { icon: 'shield', label: 'Secure access for SSA members' },
]

export default function LoginPage() {
  const { login, isAuthenticated, loading, user, bootstrapping } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  if (bootstrapping) {
    return null
  }

  if (isAuthenticated) {
    const fallback =
      user?.role === 'admin' ? '/admin/course-categories' : '/employee/dashboard'
    return <Navigate to={location.state?.from || fallback} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const data = await login(email.trim(), password)
      const destination =
        location.state?.from ||
        (data.role === 'admin' ? '/admin/course-categories' : '/employee/dashboard')
      navigate(destination, { replace: true })
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Unable to sign in. Please try again.',
      )
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left brand panel */}
      <section className="login-brand-panel relative hidden overflow-hidden text-white lg:flex">
        <div className="login-brand-grid absolute inset-0" />

        <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-base font-bold">
              S
            </div>
            <div>
              <p className="text-sm font-bold tracking-[0.16em]">SSA LEARNING</p>
              <p className="text-xs text-slate-400">Internal Learning Platform</p>
            </div>
          </div>

          <div className="max-w-md space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl leading-tight font-bold tracking-tight xl:text-[2.75rem]">
                Grow skills.
                <span className="mt-1 block text-primary-500">Stay compliant.</span>
              </h1>
              <p className="text-base leading-relaxed text-slate-400">
                Access curated courses, tax learning paths, and your team&apos;s
                progress — all in one place.
              </p>
            </div>

            <ul className="space-y-4">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 text-sm text-slate-300"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-400 ring-1 ring-white/10">
                    <Icon name={item.icon} size="sm" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-slate-500">For authorized employees only</p>
        </div>
      </section>

      {/* Right form */}
      <section className="flex items-center justify-center bg-slate-50 px-5 py-10 sm:px-8">
        <div className="w-full max-w-[24rem]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-sm font-bold text-white">
              S
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">SSA LEARNING</p>
              <p className="text-xs text-slate-500">Sign in to continue</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter your work credentials to continue.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@firm.com"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 pr-14 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </label>

              {error ? (
                <div className="animate-shake rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              <Button
                type="submit"
                size="lg"
                className="h-11 w-full rounded-xl"
                disabled={loading}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Signing in...
                  </span>
                ) : (
                  'Sign in'
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              Need access? Contact your LMS administrator.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
