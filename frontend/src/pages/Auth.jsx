import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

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

  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length > 5) strength += 25
    if (password.length > 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const strengthPercent = getPasswordStrength(regPassword)
  const strengthLabel = strengthPercent <= 25 ? 'Weak' : strengthPercent <= 50 ? 'Moderate' : strengthPercent <= 75 ? 'Good' : 'Clinical Grade'
  const strengthColor = strengthPercent <= 25 ? 'bg-error' : strengthPercent <= 50 ? 'bg-secondary' : strengthPercent <= 75 ? 'bg-tertiary' : 'bg-primary'
  const strengthTextColor = strengthPercent <= 25 ? 'text-error' : strengthPercent <= 50 ? 'text-secondary' : strengthPercent <= 75 ? 'text-tertiary' : 'text-primary font-bold'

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

  return (
    <div className="flex items-center justify-center p-[20px] md:p-0 min-h-screen"
      style={{ background: 'radial-gradient(circle at top right, #e7eeff, #f9f9ff 50%)' }}
    >
      {/* Background Decorations */}
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <main className="w-full max-w-[480px] z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg mb-4">
            <span className="material-symbols-outlined text-on-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              monitor_heart
            </span>
          </div>
          <h1 className="text-headline-md font-bold text-primary tracking-tight">Heartlytics</h1>
          <p className="text-body-md text-on-surface-variant">Clinical AI Interface</p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-4 rounded-xl bg-error-container text-on-error-container text-label-md font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            {error}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <section className="glass-card p-8 rounded-xl animate-fade-in-up">
            <div className="mb-6">
              <h2 className="text-headline-md text-on-surface font-bold">Welcome Back</h2>
              <p className="text-label-md text-on-surface-variant">Please enter your clinical credentials</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="login-email" className="text-label-md text-on-surface-variant block">Professional Email</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="dr.smith@clinic.com"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label htmlFor="login-password" className="text-label-md text-on-surface-variant block">Security Password</label>
                  <Link to="/forgot-password" className="text-label-sm text-secondary hover:underline">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2 py-2">
                <input type="checkbox" id="remember" className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary" />
                <label htmlFor="remember" className="text-label-md text-on-surface-variant">Remember device for 30 days</label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 cta-button rounded-xl text-on-primary text-label-md font-bold uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    Authenticating...
                  </>
                ) : (
                  <>
                    Authenticate
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-outline-variant text-center">
              <p className="text-body-md text-on-surface-variant">
                New clinical provider?{' '}
                <button onClick={() => switchMode('register')} className="text-primary font-bold hover:underline">
                  Create Portal Account
                </button>
              </p>
            </div>
          </section>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <section className="glass-card p-8 rounded-xl animate-fade-in-up">
            <div className="mb-6">
              <h2 className="text-headline-md text-on-surface font-bold">Clinical Registration</h2>
              <p className="text-label-md text-on-surface-variant">Join the future of heart diagnostics</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="reg-name" className="text-label-md text-on-surface-variant block">Full Clinical Name</label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Dr. Jordan Henderson"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-email" className="text-label-md text-on-surface-variant block">Work Email</label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="medical@heartlytics.ai"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-password" className="text-label-md text-on-surface-variant block">Create Password</label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {regPassword && (
                  <>
                    <div className="strength-meter mt-2">
                      <div className={`strength-fill ${strengthColor}`} style={{ width: `${strengthPercent}%` }} />
                    </div>
                    <span className={`text-label-sm ${strengthTextColor}`}>Strength: {strengthLabel}</span>
                  </>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-confirm" className="text-label-md text-on-surface-variant block">Confirm Password</label>
                <div className="relative">
                  <input
                    id="reg-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    placeholder="Verify your security key"
                    className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showConfirmPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-label-sm text-on-surface-variant leading-tight">
                  By registering, you agree to our{' '}
                  <a href="#" className="text-secondary font-semibold">Terms of Clinical Excellence</a> and{' '}
                  <a href="#" className="text-secondary font-semibold">Privacy Policy</a>.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 cta-button rounded-xl text-on-primary text-label-md font-bold uppercase tracking-widest shadow-lg mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    Registering...
                  </>
                ) : (
                  <>
                    Register Facility
                    <span className="material-symbols-outlined text-[18px]">app_registration</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-outline-variant text-center">
              <p className="text-body-md text-on-surface-variant">
                Already registered?{' '}
                <button onClick={() => switchMode('login')} className="text-primary font-bold hover:underline">
                  Sign In Here
                </button>
              </p>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center">
          <p className="text-label-sm text-on-surface-variant/60">
            © 2024 Heartlytics AI. Clinical Excellence meets Future-Tech.<br />
            HIPAA Compliant System • SOC2 Certified
          </p>
          <Link to="/" className="text-label-sm text-primary mt-4 inline-block hover:underline">← Back to Home</Link>
        </footer>
      </main>
    </div>
  )
}
