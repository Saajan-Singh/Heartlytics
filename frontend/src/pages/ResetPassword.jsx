import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import api from '../services/api'

export default function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  
  const navigate = useNavigate()

  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length > 5) strength += 25
    if (password.length > 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const strengthPercent = getPasswordStrength(newPassword)
  const strengthLabel = strengthPercent <= 25 ? 'Weak' : strengthPercent <= 50 ? 'Moderate' : strengthPercent <= 75 ? 'Good' : 'Clinical Grade'
  const strengthColor = strengthPercent <= 25 ? 'bg-error' : strengthPercent <= 50 ? 'bg-secondary' : strengthPercent <= 75 ? 'bg-tertiary' : 'bg-primary'
  const strengthTextColor = strengthPercent <= 25 ? 'text-error' : strengthPercent <= 50 ? 'text-secondary' : strengthPercent <= 75 ? 'text-tertiary' : 'text-primary font-bold'

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!token) {
      setError('Invalid reset link. Token is missing.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Security key mismatch. Please verify passwords match.')
      return
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      const response = await api.post('/reset-password', {
        token,
        new_password: newPassword
      })
      setMessage(response.data.message || 'Password has been reset successfully. Redirecting to login...')
      setTimeout(() => {
        navigate('/login')
      }, 3000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Reset failed. Token might be expired or invalid.')
    } finally {
      setLoading(false)
    }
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

        {/* Success Display */}
        {message && (
          <div className="mb-4 p-4 rounded-xl bg-green-50 text-green-800 border border-green-200 text-label-md font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-green-600">check_circle</span>
            {message}
          </div>
        )}

        {/* RESET PASSWORD FORM */}
        <section className="glass-card p-8 rounded-xl animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-headline-md text-on-surface font-bold">New Credentials</h2>
            <p className="text-label-md text-on-surface-variant">Please choose a strong security password</p>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="new-password" className="text-label-md text-on-surface-variant block">Create Password</label>
              <div className="relative">
                <input
                  id="new-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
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
              {newPassword && (
                <>
                  <div className="strength-meter mt-2">
                    <div className={`strength-fill ${strengthColor}`} style={{ width: `${strengthPercent}%` }} />
                  </div>
                  <span className={`text-label-sm ${strengthTextColor}`}>Strength: {strengthLabel}</span>
                </>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="confirm-password" className="text-label-md text-on-surface-variant block">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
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

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 cta-button rounded-xl text-on-primary text-label-md font-bold uppercase tracking-widest shadow-lg mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  Updating Password...
                </>
              ) : (
                <>
                  Update Password
                  <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant text-center">
            <p className="text-body-md text-on-surface-variant">
              Back to{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </section>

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
