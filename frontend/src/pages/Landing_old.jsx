import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import heartImage from "../assets/heart.png";

export default function Landing() {
  const canvasRef = useRef(null)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let particles = []
    let animationId

    function resize() {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = canvas.width / 2 + (Math.random() - 0.5) * 600
        this.y = canvas.height / 2 + (Math.random() - 0.5) * 600
        this.vx = (Math.random() - 0.5) * 0.8
        this.vy = (Math.random() - 0.5) * 0.8
        this.size = Math.random() * 3 + 1
        this.alpha = Math.random() * 0.4 + 0.1
        this.life = Math.random() * 100 + 100
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        this.life--
        if (this.life <= 0) this.reset()
      }
      draw() {
        ctx.fillStyle = `rgba(183, 16, 42, ${this.alpha})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function init() {
      resize()
      particles = Array.from({ length: 80 }, () => new Particle())
      animate()
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      animationId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resize)
    init()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="bg-background text-on-surface min-h-screen">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden px-[64px] max-w-[1440px] mx-auto">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-full opacity-40 md:opacity-100 pointer-events-none z-0">
            <div className="w-full h-full transform scale-125 md:scale-150 origin-center translate-x-[15%]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full relative z-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed rounded-full text-on-primary-fixed-variant text-label-sm mb-6">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                Next-Gen Clinical AI
              </div>

              <h1 className="text-headline-xl text-on-surface leading-tight mb-6">
                Predict Heart Disease Risk{' '}
                <span className="text-primary">Before</span>{' '}
                It Becomes a Problem
              </h1>

              <p className="text-body-lg text-on-surface-variant mb-8 max-w-lg">
                Heartlytics uses advanced machine learning and clinical health indicators to provide
                personalized heart disease risk assessments in seconds.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to={isAuthenticated ? '/predict' : '/register'}
                  className="bg-primary text-on-primary px-8 py-4 rounded-full text-label-md font-bold hover:scale-105 transition-all duration-300 shadow-xl shadow-primary/25"
                >
                  Get Started
                </Link>
                <a
                  href="#features"
                  className="border-2 border-secondary text-secondary px-8 py-4 rounded-full text-label-md font-bold hover:bg-secondary/5 transition-all duration-300"
                >
                  Learn More
                </a>
              </div>
            </div>

            <div className="relative h-[650px] w-full flex items-center justify-center">

              {/* Background Glow */}
              <div className="absolute w-[450px] h-[450px] bg-primary/10 rounded-full blur-3xl" />

              {/* Heart Image */}
              <img
                src={heartImage}
                alt="Heart"
                className="relative z-20 w-[420px] drop-shadow-[0_0_40px_rgba(183,16,42,0.4)] animate-float"
              />

              {/* Risk Score */}
              <div className="absolute top-12 left-8 glass-card glass-edge px-6 py-4 rounded-2xl z-30 animate-floatSlow">
                <p className="text-xs text-on-surface-variant">Risk Score</p>
                <h3 className="text-2xl font-bold text-primary">18%</h3>
              </div>

              {/* Heart Rate */}
              <div className="absolute top-20 right-10 glass-card glass-edge px-6 py-4 rounded-2xl z-30 animate-floatSlow2">
                <p className="text-xs text-on-surface-variant">Heart Rate</p>
                <h3 className="text-2xl font-bold text-secondary">72 BPM</h3>
              </div>

              {/* Confidence */}
              <div className="absolute bottom-28 left-0 glass-card glass-edge px-6 py-4 rounded-2xl z-30 animate-floatSlow">
                <p className="text-xs text-on-surface-variant">Confidence</p>
                <h3 className="text-2xl font-bold text-green-600">89%</h3>
              </div>

              {/* Prediction */}
              <div className="absolute bottom-12 right-0 glass-card glass-edge px-6 py-4 rounded-2xl z-30 animate-floatSlow2">
                <p className="text-xs text-on-surface-variant">Prediction</p>
                <h3 className="text-lg font-bold text-primary">
                  Low Risk
                </h3>
              </div>

            </div>
          </div>
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" />
        </section>

        {/* Stats Row */}
        <section className="py-12 bg-surface-container-low/50">
          <div className="px-[64px] max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: 'verified', title: '98%', desc: 'AI Prediction Accuracy', bg: 'bg-tertiary-container/10' },
                { icon: 'security', title: 'Secure', desc: 'Encrypted Clinical Data', bg: 'bg-secondary-container/20' },
                { icon: 'timer', title: '2-Second', desc: 'Instant Health Insights', bg: 'bg-primary-container/10' },
              ].map((stat, i) => (
                <div key={i} className="glass-card glass-edge p-8 rounded-2xl flex items-center gap-6 group hover:-translate-y-1 transition-transform">
                  <div className={`w-16 h-16 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[32px]">{stat.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-headline-md font-bold text-on-surface">{stat.title}</h3>
                    <p className="text-body-md text-on-surface-variant">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-[64px] max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline-lg text-on-surface mb-4">Precision Heart Monitoring</h2>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Our platform combines state-of-the-art neural networks with clinical expertise to offer a comprehensive heart health ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* AI Risk Prediction */}
            <div className="md:col-span-2 glass-card glass-edge p-10 rounded-[2rem] relative group overflow-hidden h-[400px]">
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-white">neurology</span>
                </div>
                <h3 className="text-headline-md font-bold mb-4">AI Risk Prediction</h3>
                <p className="text-body-md text-on-surface-variant max-w-md">
                  Our neural architecture analyzes over 50 physiological markers to detect subtle patterns indicative of cardiovascular risk before they manifest as symptoms.
                </p>
              </div>
            </div>

            {/* Security */}
            <div className="glass-card glass-edge p-10 rounded-[2rem] group hover:bg-secondary/5 transition-colors">
              <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/20">
                <span className="material-symbols-outlined text-white">lock</span>
              </div>
              <h3 className="text-headline-md font-bold mb-4">Secure Accounts</h3>
              <p className="text-body-md text-on-surface-variant">
                HIPAA-compliant data protection ensures your most sensitive medical information remains private and encrypted at all times.
              </p>
            </div>

            {/* History Tracking */}
            <div className="glass-card glass-edge p-10 rounded-[2rem] group">
              <div className="w-14 h-14 bg-tertiary rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-tertiary/20">
                <span className="material-symbols-outlined text-white">monitoring</span>
              </div>
              <h3 className="text-headline-md font-bold mb-4">History Tracking</h3>
              <p className="text-body-md text-on-surface-variant">
                Monitor your heart's evolution over months or years with interactive longitudinal data visualization and trend analysis.
              </p>
            </div>

            {/* Personalized Insights */}
            <div className="md:col-span-2 glass-card glass-edge p-10 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center bg-gradient-to-br from-white/40 to-surface-container-high/20">
              <div className="w-full md:w-1/2">
                <h3 className="text-headline-md font-bold mb-4 flex items-center gap-2">
                  Personalized Insights
                  <span className="material-symbols-outlined text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </h3>
                <p className="text-body-md text-on-surface-variant mb-6">
                  Receive dietary, exercise, and lifestyle recommendations tailored specifically to your unique cardiovascular profile.
                </p>
                <Link to={isAuthenticated ? '/predict' : '/register'} className="text-primary font-bold text-label-md flex items-center gap-2 hover:translate-x-1 transition-transform">
                  Try Prediction <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
              <div className="w-full md:w-1/2 h-48 bg-surface-container-highest rounded-2xl overflow-hidden relative border border-white/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary/20 text-[80px]">monitor_heart</span>
              </div>
            </div>

            {/* Fast Results */}
            <div className="glass-card glass-edge p-10 rounded-[2rem] group hover:border-primary/30 transition-colors">
              <div className="w-14 h-14 bg-primary-container/20 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-[32px]">bolt</span>
              </div>
              <h3 className="text-headline-md font-bold mb-4">Fast Results</h3>
              <p className="text-body-md text-on-surface-variant">
                No more waiting for lab results. Get immediate, actionable risk assessments the moment your health data is synchronized.
              </p>
            </div>

            {/* Enterprise Security */}
            <div className="md:col-span-2 glass-card glass-edge p-10 rounded-[2rem] group bg-on-background text-on-primary overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-headline-md font-bold mb-4">Enterprise Medical Security</h3>
                <p className="text-body-md opacity-70 max-w-xl">
                  We partner with leading hospitals and research centers, implementing hardware-level encryption and blockchain-based data integrity for every clinical record.
                </p>
              </div>
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/20 blur-[100px]" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-[64px] max-w-[1440px] mx-auto">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-center text-on-primary relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            <div className="relative z-10">
              <h2 className="text-headline-xl mb-6">Take Control of Your Heart Health Today</h2>
              <p className="text-body-lg mb-10 opacity-90 max-w-2xl mx-auto">
                Join thousands of proactive individuals and healthcare professionals using AI to build a healthier future.
              </p>
              <Link
                to={isAuthenticated ? '/predict' : '/register'}
                className="inline-block bg-white text-primary px-10 py-5 rounded-full text-headline-md font-bold hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                Start Free Prediction
              </Link>
              <p className="mt-8 text-label-sm opacity-60">No credit card required. Clinical grade accuracy.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-outline-variant bg-surface-container-lowest">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-[64px] max-w-[1440px] mx-auto">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              <span className="text-headline-sm font-bold text-primary">Heartlytics</span>
            </div>
            <p className="text-body-md text-on-surface-variant mb-6">
              Clinical Excellence meets Future-Tech. Empowering doctors and patients with real-time AI insights.
            </p>
          </div>
          {[
            { title: 'Solutions', items: ['Risk Analysis', 'For Clinics', 'API Access', 'Research'] },
            { title: 'Resources', items: ['Whitepapers', 'Documentation', 'Case Studies', 'Clinical Trials'] },
            { title: 'Company', items: ['About Us', 'Privacy Policy', 'Terms of Service', 'Careers'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-label-md font-bold mb-6 text-on-surface">{col.title}</h4>
              <ul className="space-y-4">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-outline-variant px-[64px] max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body-md text-on-surface-variant opacity-70">© 2024 Heartlytics AI. Clinical Excellence meets Future-Tech.</p>
          <div className="flex gap-6">
            <span className="text-label-sm text-on-surface-variant">Designed with Integrity</span>
            <span className="text-label-sm text-on-surface-variant">Validated by Science</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
