import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// ─── Brand Logo (matches homepage branding) ───────────────────────────────────

function BrandLogo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 select-none"
      aria-label="Heartlytics home"
    >
      {/* Red circular badge — identical to Logo.jsx on homepage */}
      <span
        className="w-14 h-14 bg-[#B7102A] rounded-full flex items-center justify-center flex-shrink-0"
        aria-hidden="true"
      >
        <iconify-icon
          icon="lucide:heart-pulse"
          class="text-white text-3xl"
        />
      </span>
      {/* Wordmark */}
      <span className="text-3xl font-bold tracking-tight leading-none">
        <span className="text-[#B7102A]">Heart</span>
        <span className="text-[#0B1F44]">lytics</span>
      </span>
    </Link>
  )
}

// ─── Dashboard Preview (right panel) ─────────────────────────────────────────

function DashboardPreview() {
  return (
    <section
      className="relative hidden lg:flex lg:items-center lg:justify-center rounded-[2rem] overflow-hidden p-8 h-full"
      style={{ background: '#fdf2f3' }}
      aria-label="Heartlytics health analysis preview"
    >
      {/* Top label + heading */}
      <div className="absolute left-10 top-10 max-w-sm">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm">
          <span
            className="material-symbols-outlined text-[14px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
          AI-powered prediction
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-on-surface leading-tight">
          Understand your heart.<br />Protect your future.
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-on-surface-variant text-sm">
          Clinical-grade insights from advanced cardiovascular analysis, delivered in seconds.
        </p>
      </div>

      {/* Dashboard mock card */}
      <div className="relative mt-36 w-full max-w-xl bg-white rounded-3xl p-6 shadow-2xl ring-1 ring-black/5">
        {/* Window chrome dots */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2" aria-hidden="true">
            <span className="block w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="block w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="block w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
            Health overview
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Heart Rate card */}
          <article className="rounded-2xl p-5" style={{ background: '#fdf2f3' }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Heart rate
                </p>
                <p className="mt-2 text-4xl font-bold text-on-surface">
                  72 <span className="text-sm font-medium text-on-surface-variant">BPM</span>
                </p>
              </div>
              <span className="rounded-xl bg-white p-2 text-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">monitor_heart</span>
              </span>
            </div>
            {/* ECG line */}
            <svg
              className="mt-5 h-10 w-full text-primary"
              viewBox="0 0 240 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 23h35l10-17 18 32 16-25 15 10h35l9-17 18 32 16-25 15 10h49"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </article>

          {/* Overall Status — spans 2 rows */}
          <article className="row-span-2 flex flex-col items-center justify-center rounded-2xl bg-primary p-5 text-white">
            <div className="flex w-24 h-24 items-center justify-center rounded-full bg-white text-primary shadow-lg">
              <span
                className="material-symbols-outlined text-[48px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                favorite
              </span>
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-white/70">
              Overall status
            </p>
            <p className="mt-1 text-2xl font-bold">Healthy</p>
            <p className="mt-2 text-center text-sm text-white/75">
              Your indicators are within the optimal range.
            </p>
          </article>

          {/* Risk Profile card */}
          <article className="rounded-2xl p-5" style={{ background: '#fdf2f3' }}>
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              Risk profile
            </p>
            <div className="mt-4 flex items-center gap-4">
              <div
                className="flex w-16 h-16 items-center justify-center rounded-full text-sm font-bold text-on-surface"
                style={{
                  border: '7px solid #f3d5d9',
                  borderTopColor: '#b7102a',
                }}
              >
                12%
              </div>
              <div>
                <p className="font-bold text-on-surface">Low Risk</p>
                <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                  Predicted for next 5 years
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Floating Confidence badge */}
        <div className="absolute -right-6 -top-10 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/5">
          <div className="flex items-center gap-2" style={{ color: '#16a34a' }}>
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified
            </span>
            <span className="text-xs font-bold uppercase tracking-widest">Confidence</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-on-surface">98.4%</p>
        </div>
      </div>
    </section>
  )
}

// ─── Main Auth Page ───────────────────────────────────────────────────────────

export default function Auth({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Login fields
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Register fields
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirm, setRegConfirm] = useState('')

  const { login, register } = useAuth()
  const navigate = useNavigate()

  // ── Password strength ──────────────────────────────────────────────────────
  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length > 5) strength += 25
    if (password.length > 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const strengthPercent = getPasswordStrength(regPassword)
  const strengthLabel =
    strengthPercent <= 25 ? 'Weak' :
    strengthPercent <= 50 ? 'Moderate' :
    strengthPercent <= 75 ? 'Good' : 'Clinical Grade'
  const strengthColor =
    strengthPercent <= 25 ? 'bg-error' :
    strengthPercent <= 50 ? 'bg-secondary' :
    strengthPercent <= 75 ? 'bg-tertiary' : 'bg-primary'
  const strengthTextColor =
    strengthPercent <= 25 ? 'text-error' :
    strengthPercent <= 50 ? 'text-secondary' :
    strengthPercent <= 75 ? 'text-tertiary' : 'text-primary font-bold'

  // ── Handlers (unchanged from original) ────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(loginEmail, loginPassword)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Authentication failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    if (regPassword !== regConfirm) {
      setError('Security key mismatch. Please verify passwords match.')
      return
    }

    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      await register(regName, regEmail, regPassword)
      setMode('login')
      setLoginEmail(regEmail)
      setError('')
      alert('Registration successful! Please sign in with your credentials.')
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (newMode) => {
    setError('')
    setMode(newMode)
  }

  // ── Shared styles ──────────────────────────────────────────────────────────
  const inputCls =
    'w-full h-11 px-4 bg-white border border-gray-200 rounded-xl text-sm text-on-surface ' +
    'focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 ' +
    'transition-all duration-200 placeholder:text-gray-400'

  const submitBtnCls =
    'w-full h-12 rounded-full bg-primary text-white text-base font-bold ' +
    'flex items-center justify-center gap-2 ' +
    'hover:opacity-90 active:scale-[0.98] transition-all duration-200 ' +
    'shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <main className="h-screen overflow-hidden bg-background p-3 sm:p-4">
      <div className="mx-auto grid h-full max-w-[1500px] lg:grid-cols-[minmax(0,0.9fr)_minmax(560px,1.1fr)] lg:gap-4">

        {/* ══════════════════════════════════════════
            LEFT PANEL — Auth card
        ══════════════════════════════════════════ */}
        <section className="flex h-full flex-col px-1 sm:px-4 lg:px-8 overflow-y-auto">

          {/* Logo */}
          <header className="flex h-14 shrink-0 items-center justify-center">
            <BrandLogo />
          </header>

          {/* Centered auth card */}
          <div className="flex flex-1 items-center justify-center py-2">
            <div className="w-full max-w-lg">

              {/* Error banner */}
              {error && (
                <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm font-medium flex items-center gap-2 animate-fade-in-up">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  {error}
                </div>
              )}

              {/* Card */}
              <div className="w-full rounded-3xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">

                {/* Card header */}
                <div className="text-center px-6 pt-5 pb-3">
                  <h1 className="text-2xl font-bold tracking-tight text-on-surface">
                    Your heart health, in your hands.
                  </h1>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
                    Securely access your AI-powered cardiovascular insights.
                  </p>
                </div>

                {/* Card body */}
                <div className="px-6 pb-5">

                  {/* Tab switcher */}
                  <div className="flex h-10 w-full rounded-full bg-gray-100 p-1 mb-4">
                    <button
                      type="button"
                      id="tab-login"
                      onClick={() => switchMode('login')}
                      className={`flex-1 h-full rounded-full text-sm font-semibold transition-all duration-200 ${
                        mode === 'login'
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      id="tab-signup"
                      onClick={() => switchMode('register')}
                      className={`flex-1 h-full rounded-full text-sm font-semibold transition-all duration-200 ${
                        mode === 'register'
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* ── LOGIN FORM ────────────────────────────── */}
                  {mode === 'login' && (
                    <form onSubmit={handleLogin} className="space-y-3.5 animate-fade-in-up">

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="login-email" className="text-sm font-medium text-on-surface block">
                          Email
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={inputCls}
                        />
                      </div>

                      {/* Password */}
                      <div className="space-y-1.5">
                        <label htmlFor="login-password" className="text-sm font-medium text-on-surface block">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="login-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className={`${inputCls} pr-12`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            title={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[20px]">
                              {showPassword ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Remember me + Forgot password */}
                      <div className="flex items-center justify-between">
                        <label htmlFor="remember" className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            id="remember"
                            className="w-4 h-4 rounded border-gray-300 accent-primary"
                          />
                          <span className="text-sm text-on-surface-variant">Remember me</span>
                        </label>
                        <Link
                          to="/forgot-password"
                          className="text-sm font-semibold text-primary hover:underline"
                        >
                          Forgot password?
                        </Link>
                      </div>

                      {/* Submit */}
                      <button type="submit" disabled={loading} className={submitBtnCls}>
                        {loading ? (
                          <>
                            <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                            Authenticating...
                          </>
                        ) : (
                          <>
                            Login
                            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                          </>
                        )}
                      </button>

                      {/* "or continue with" separator */}
                      <div className="relative flex items-center my-1">
                        <div className="flex-1 border-t border-gray-200" />
                        <span className="mx-4 text-xs text-on-surface-variant whitespace-nowrap">
                          or continue with
                        </span>
                        <div className="flex-1 border-t border-gray-200" />
                      </div>

                      {/* Social buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          className="h-11 rounded-full border border-gray-200 bg-white text-sm font-semibold text-on-surface hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                          <span className="font-bold text-base leading-none">G</span> Google
                        </button>
                        <button
                          type="button"
                          className="h-11 rounded-full border border-gray-200 bg-white text-sm font-semibold text-on-surface hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                          <span className="material-symbols-outlined text-[18px]">phone_iphone</span> Apple
                        </button>
                      </div>

                      {/* Switch to sign-up */}
                      <p className="text-center text-sm text-on-surface-variant">
                        Don&apos;t have an account?{' '}
                        <button
                          type="button"
                          onClick={() => switchMode('register')}
                          className="font-bold text-primary hover:underline"
                        >
                          Sign up
                        </button>
                      </p>
                    </form>
                  )}

                  {/* ── REGISTER FORM ─────────────────────────── */}
                  {mode === 'register' && (
                    <form onSubmit={handleRegister} className="space-y-2.5 animate-fade-in-up">

                      {/* Full Name */}
                      <div className="space-y-1">
                        <label htmlFor="reg-name" className="text-xs font-medium text-on-surface block">
                          Full Name
                        </label>
                        <input
                          id="reg-name"
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Alex Morgan"
                          autoComplete="name"
                          className={inputCls}
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label htmlFor="reg-email" className="text-xs font-medium text-on-surface block">
                          Email
                        </label>
                        <input
                          id="reg-email"
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={inputCls}
                        />
                      </div>

                      {/* Password + strength meter */}
                      <div className="space-y-1">
                        <label htmlFor="reg-password" className="text-xs font-medium text-on-surface block">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="reg-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="Minimum 8 characters"
                            autoComplete="new-password"
                            className={`${inputCls} pr-12`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {showPassword ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                        </div>
                        {regPassword && (
                          <div className="flex flex-col gap-1">
                            <div className="grid grid-cols-4 gap-1" aria-label={`Password strength: ${strengthLabel}`}>
                              {[25, 50, 75, 100].map((threshold) => (
                                <span
                                  key={threshold}
                                  className={`h-1 rounded-full transition-colors duration-300 ${
                                    strengthPercent >= threshold ? strengthColor : 'bg-gray-200'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className={`text-xs ${strengthTextColor}`}>
                              Strength: {strengthLabel}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Confirm Password */}
                      <div className="space-y-1">
                        <label htmlFor="reg-confirm" className="text-xs font-medium text-on-surface block">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <input
                            id="reg-confirm"
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            value={regConfirm}
                            onChange={(e) => setRegConfirm(e.target.value)}
                            placeholder="Verify your password"
                            autoComplete="new-password"
                            className={`${inputCls} pr-12`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {showConfirmPassword ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Terms checkbox */}
                      <label htmlFor="terms" className="flex items-start gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          id="terms"
                          required
                          className="mt-0.5 w-3.5 h-3.5 rounded border-gray-300 accent-primary"
                        />
                        <span className="text-xs text-on-surface-variant leading-snug">
                          I agree to the{' '}
                          <a href="#" className="font-semibold text-primary hover:underline">Terms</a>
                          {' '}and{' '}
                          <a href="#" className="font-semibold text-primary hover:underline">Privacy Policy</a>.
                        </span>
                      </label>

                      {/* Submit */}
                      <button type="submit" disabled={loading} className={submitBtnCls}>
                        {loading ? (
                          <>
                            <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                            Creating Account...
                          </>
                        ) : (
                          <>
                            Create Account
                            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                          </>
                        )}
                      </button>

                      {/* Switch to login */}
                      <p className="text-center text-xs text-on-surface-variant">
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => switchMode('login')}
                          className="font-bold text-primary hover:underline"
                        >
                          Log in
                        </button>
                      </p>
                    </form>
                  )}




                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-3 text-xs text-on-surface-variant">
            <span>© 2026 Heartlytics</span>
            <a href="#" className="hover:text-on-surface transition-colors">Privacy</a>
            <a href="#" className="hover:text-on-surface transition-colors">Terms</a>
            <a href="#" className="hover:text-on-surface transition-colors">Support</a>
          </footer>
        </section>

        {/* ══════════════════════════════════════════
            RIGHT PANEL — Dashboard preview
        ══════════════════════════════════════════ */}
        <DashboardPreview />

      </div>
    </main>
  )
}
