import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/forgot-password', { email })
      setMessage(response.data.message || 'If an account with that email exists, a password reset link has been sent.')
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred. Please try again.')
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

        {/* FORGOT PASSWORD FORM */}
        <section className="glass-card p-8 rounded-xl animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-headline-md text-on-surface font-bold">Recover Password</h2>
            <p className="text-label-md text-on-surface-variant">Enter your email to request a secure reset link</p>
          </div>

          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="forgot-email" className="text-label-md text-on-surface-variant block">Professional Email</label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.smith@clinic.com"
                className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 cta-button rounded-xl text-on-primary text-label-md font-bold uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  Processing...
                </>
              ) : (
                <>
                  Send Reset Link
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant text-center">
            <p className="text-body-md text-on-surface-variant">
              Remember your credentials?{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                Sign In Here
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
