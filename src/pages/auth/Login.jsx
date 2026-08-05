import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import Icon from '../../components/common/Icon'
import { useAuth } from '../../context/AuthContext'
import { ApiError } from '../../services/api'

const highlights = [
  { icon: 'bookOpen', label: 'Curated tax & GST paths' },
  { icon: 'award', label: 'Track completion & certificates' },
  { icon: 'shield', label: 'Firm-only secure access' },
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
    <div className="relative flex min-h-dvh items-center overflow-hidden bg-brand-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="login-grid absolute inset-0 opacity-70" />
        <div className="animate-float-slow absolute -top-28 -left-20 h-[28rem] w-[28rem] rounded-full bg-primary-600/25 blur-3xl" />
        <div className="animate-float-delayed absolute top-[28%] -right-28 h-[32rem] w-[32rem] rounded-full bg-orange-500/20 blur-3xl" />
        <div className="animate-pulse-soft absolute bottom-0 left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.18),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.12),transparent_40%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-14 xl:gap-16">
        {/* Left brand panel — vertically centered as one block */}
        <section className="hidden text-white lg:block">
          <div className="mx-auto flex max-w-lg flex-col justify-center space-y-8">
            <div className="animate-fade-up flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-lg font-bold shadow-lg shadow-orange-500/35 ring-1 ring-white/20">
                S
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.2em]">SSA LEARNING</p>
                <p className="text-xs text-slate-400">Internal Learning Platform</p>
              </div>
            </div>

            <div className="space-y-5">
              <p className="animate-fade-up-delay-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Secure access for firm members
              </p>

              <h1 className="animate-fade-up-delay-1 text-4xl leading-[1.12] font-extrabold tracking-tight xl:text-[2.75rem] flex ">
                Grow skills.
                <span className="mt-1 block bg-gradient-to-r from-primary-500 to-sky-300 bg-clip-text text-transparent">
                  Stay compliant.
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 max-w-md text-[0.95rem] leading-relaxed text-slate-300">
                Sign in to access curated courses, GST &amp; tax learning paths,
                and your team&apos;s progress — all in one place.
              </p>
            </div>

            <ul className="animate-fade-up-delay-3 space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-3.5 py-2.5 text-sm text-slate-200 backdrop-blur-sm transition duration-300 hover:border-white/15 hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-600/20 text-primary-500 ring-1 ring-primary-500/20">
                    <Icon name={item.icon} size="sm" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>

            <p className="animate-fade-up-delay-3 text-xs text-slate-500">
              For authorized employees of the firm only.
            </p>
          </div>
        </section>

      
        <section className="flex w-full items-center justify-center lg:justify-end">
          <div className="animate-card-in w-full max-w-[26rem]">
            <div className="rounded-[1.5rem] border border-white/15 bg-white/95 px-6 py-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-8 sm:py-8">
              <div className="mb-6 flex items-center gap-3 lg:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-base font-bold text-white shadow-md shadow-orange-500/30">
                  S
                </div>
                <div>
                  <p className="text-sm font-bold tracking-wide text-slate-900">
                    SSA LEARNING
                  </p>
                  <p className="text-xs text-slate-500">Sign in to continue</p>
                </div>
              </div>

              <div className="mb-5">
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary-600 uppercase">
                  Member login
                </p>
                <h2 className="text-[1.5rem] font-bold tracking-tight text-slate-900 sm:text-[1.65rem]">
                  Welcome back
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your work credentials to access the LMS.
                </p>
              </div>

              <form className="space-y-3.5" onSubmit={handleSubmit}>
                <label className="group block space-y-1.5">
                  <span className="text-sm font-medium text-slate-700">Email</span>
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@firm.com"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 outline-none transition duration-300 group-hover:border-slate-300 focus:border-primary-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                  />
                </label>

                <label className="group block space-y-1.5">
                  <span className="text-sm font-medium text-slate-700">Password</span>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 pr-14 text-sm text-slate-900 outline-none transition duration-300 group-hover:border-slate-300 focus:border-primary-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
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
                  className="mt-1 h-11 w-full rounded-xl shadow-lg shadow-primary-600/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-600/30 active:translate-y-0"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Signing in...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      Sign in
                      <Icon name="arrowRight" size="sm" />
                    </span>
                  )}
                </Button>
              </form>

              <div className="mt-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                <p className="text-[10px] tracking-wide text-slate-400 uppercase">
                  Authorized only
                </p>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
              </div>

              <p className="mt-3 text-center text-xs text-slate-400">
                Need access? Contact your LMS administrator.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
