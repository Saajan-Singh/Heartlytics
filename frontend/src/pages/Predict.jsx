import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import api from '../services/api'

const STEPS = [
  { id: 1, label: 'Demographics' },
  { id: 2, label: 'Vitals' },
  { id: 3, label: 'Diagnostics' },
]

const CP_OPTIONS = [
  { value: 0, label: 'Typical Angina' },
  { value: 1, label: 'Atypical Angina' },
  { value: 2, label: 'Non-anginal' },
  { value: 3, label: 'Asymptomatic' },
]

const THAL_OPTIONS = [
  { value: 0, label: 'Normal' },
  { value: 1, label: 'Fixed Defect' },
  { value: 2, label: 'Reversible Defect' },
  { value: 3, label: 'Thalassemia' },
]

export default function Predict() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const [form, setForm] = useState({
    age: '',
    sex: '',
    cp: '',
    trestbps: '',
    chol: '',
    thalch: '',
    exang: '',
    oldpeak: '',
    ca: '',
    thal: '',
  })

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const canNext = () => {
    if (step === 1) return form.age && form.sex !== '' && form.cp !== ''
    if (step === 2) return form.trestbps && form.chol && form.thalch
    if (step === 3) return form.exang !== '' && form.oldpeak !== '' && form.ca !== '' && form.thal !== ''
    return false
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const payload = {
        age: parseInt(form.age),
        sex: parseInt(form.sex),
        cp: parseInt(form.cp),
        trestbps: parseInt(form.trestbps),
        chol: parseInt(form.chol),
        thalch: parseInt(form.thalch),
        exang: parseInt(form.exang),
        oldpeak: parseFloat(form.oldpeak),
        ca: parseInt(form.ca),
        thal: parseInt(form.thal),
      }
      const res = await api.post('/predict', payload)
      setResult(res.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Prediction failed. Please verify input values.')
    } finally {
      setLoading(false)
    }
  }

  const riskColor = result?.['Risk Level'] === 'High' ? 'text-error' : result?.['Risk Level'] === 'Medium' ? 'text-secondary' : 'text-tertiary'
  const riskBg = result?.['Risk Level'] === 'High' ? 'bg-error-container' : result?.['Risk Level'] === 'Medium' ? 'bg-secondary-container' : 'bg-tertiary-fixed'
  const riskStroke = result?.['Risk Level'] === 'High' ? '#ba1a1a' : result?.['Risk Level'] === 'Medium' ? '#2b6485' : '#336366'
  const riskPercent = result ? Math.round(result.risk_score * 100) : 0
  const circumference = 2 * Math.PI * 80

  // If result is available, show the result screen
  if (result) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto">
          <header className="mb-10 text-center">
            <h2 className="text-headline-lg text-on-surface mb-2">Assessment Complete</h2>
            <p className="text-body-md text-on-surface-variant">AI cardiovascular risk analysis results</p>
          </header>

          <div className="glass-card p-10 rounded-2xl text-center mb-8">
            {/* Risk Score Ring */}
            <div className="flex justify-center mb-8">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#e7eeff" strokeWidth="12" />
                  <circle
                    cx="100" cy="100" r="80"
                    fill="none"
                    stroke={riskStroke}
                    strokeWidth="12"
                    strokeLinecap="round"
                    className="progress-ring__circle"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (riskPercent / 100) * circumference}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-4xl font-bold ${riskColor}`}>{riskPercent}%</span>
                  <span className="text-label-sm text-on-surface-variant">Risk Score</span>
                </div>
              </div>
            </div>

            {/* Risk Level Badge */}
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${riskBg} mb-6`}>
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {result['Risk Level'] === 'High' ? 'warning' : result['Risk Level'] === 'Medium' ? 'info' : 'check_circle'}
              </span>
              <span className="text-label-md font-bold">{result['Risk Level']} Risk</span>
            </div>

            <p className="text-body-md text-on-surface-variant max-w-md mx-auto mb-8">
              {result['Risk Level'] === 'High'
                ? 'Elevated cardiovascular risk detected. Immediate clinical consultation is strongly recommended.'
                : result['Risk Level'] === 'Medium'
                  ? 'Moderate risk indicators found. Regular monitoring and lifestyle modifications are advised.'
                  : 'Low risk profile. Maintain your current health regimen and schedule routine check-ups.'}
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => { setResult(null); setStep(1); setForm({ age: '', sex: '', cp: '', trestbps: '', chol: '', thalch: '', exang: '', oldpeak: '', ca: '', thal: '' }) }}
                className="bg-surface-container-high text-on-surface px-6 py-3 rounded-xl text-label-md flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <span className="material-symbols-outlined">refresh</span> New Assessment
              </button>
              <button
                onClick={() => navigate('/history')}
                className="bg-primary text-on-primary px-6 py-3 rounded-xl text-label-md flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined">history</span> View History
              </button>
            </div>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      {/* Header */}
      <header className="mb-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-headline-lg text-on-surface mb-2">Patient Cardiovascular Assessment</h2>
            <p className="text-body-md text-on-surface-variant">Fill in the clinical data for a comprehensive AI risk analysis.</p>
          </div>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-10 max-w-2xl mx-auto">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-label-md font-bold transition-all duration-300 ${
                step >= s.id
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                  : 'bg-surface-container text-on-surface-variant'
              }`}>
                {step > s.id ? (
                  <span className="material-symbols-outlined text-[18px]">check</span>
                ) : s.id}
              </div>
              <span className={`text-label-sm mt-2 ${step >= s.id ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-0.5 flex-1 mx-4 rounded-full transition-all duration-500 ${
                step > s.id ? 'bg-primary' : 'bg-surface-container'
              }`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-error-container text-on-error-container text-label-md font-medium flex items-center gap-2 max-w-2xl mx-auto">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {error}
        </div>
      )}

      {/* Form Steps */}
      <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
        {/* Step 1: Demographics */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Patient Age</label>
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => update('age', e.target.value)}
                  placeholder="Enter age"
                  min="18" max="120"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Biological Gender</label>
                <select
                  value={form.sex}
                  onChange={(e) => update('sex', e.target.value)}
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none bg-white"
                >
                  <option value="">Select gender</option>
                  <option value="1">Male</option>
                  <option value="0">Female</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block">Chest Pain Type</label>
              <div className="flex flex-wrap gap-3">
                {CP_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => update('cp', String(opt.value))}
                    className={`px-5 py-2.5 rounded-lg text-label-md font-medium transition-all duration-200 border ${
                      form.cp === String(opt.value)
                        ? 'bg-secondary-container text-on-secondary-container border-secondary'
                        : 'bg-white text-on-surface-variant border-outline-variant hover:border-secondary'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Vitals */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Resting Blood Pressure (mm Hg)</label>
                <input
                  type="number"
                  value={form.trestbps}
                  onChange={(e) => update('trestbps', e.target.value)}
                  placeholder="e.g., 120"
                  min="80" max="250"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Serum Cholesterol (mg/dl)</label>
                <input
                  type="number"
                  value={form.chol}
                  onChange={(e) => update('chol', e.target.value)}
                  placeholder="e.g., 200"
                  min="100" max="700"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block">Maximum Heart Rate Achieved (bpm)</label>
              <input
                type="number"
                value={form.thalch}
                onChange={(e) => update('thalch', e.target.value)}
                placeholder="e.g., 150"
                min="50" max="250"
                className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Step 3: Diagnostics */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Exercise Induced Angina</label>
                <div className="flex gap-3">
                  {[{ v: '1', l: 'Yes' }, { v: '0', l: 'No' }].map((opt) => (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => update('exang', opt.v)}
                      className={`flex-1 py-3 rounded-lg text-label-md font-medium transition-all border ${
                        form.exang === opt.v
                          ? 'bg-secondary-container text-on-secondary-container border-secondary'
                          : 'bg-white text-on-surface-variant border-outline-variant hover:border-secondary'
                      }`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">ST Depression (Oldpeak)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.oldpeak}
                  onChange={(e) => update('oldpeak', e.target.value)}
                  placeholder="e.g., 1.5"
                  min="0"
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Major Vessels (0-4)</label>
                <select
                  value={form.ca}
                  onChange={(e) => update('ca', e.target.value)}
                  className="w-full h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none bg-white"
                >
                  <option value="">Select count</option>
                  {[0, 1, 2, 3, 4].map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-on-surface-variant block">Thalassemia</label>
                <div className="flex flex-wrap gap-2">
                  {THAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => update('thal', String(opt.value))}
                      className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all border ${
                        form.thal === String(opt.value)
                          ? 'bg-secondary-container text-on-secondary-container border-secondary'
                          : 'bg-white text-on-surface-variant border-outline-variant hover:border-secondary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-10">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="bg-surface-container-high text-on-surface px-6 py-3 rounded-xl text-label-md flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined">arrow_back</span> Previous
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={() => canNext() && setStep(step + 1)}
              disabled={!canNext()}
              className="bg-primary text-on-primary px-8 py-3 rounded-xl text-label-md font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
            >
              Next Step <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canNext() || loading}
              className="bg-primary text-on-primary px-8 py-3 rounded-xl text-label-md font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  Analyzing...
                </>
              ) : (
                <>
                  Run Analysis <span className="material-symbols-outlined">biotech</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
