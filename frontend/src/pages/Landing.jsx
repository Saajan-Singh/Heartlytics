import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.getElementById('navbar')
      if (nav) {
        if (window.scrollY > 30) {
          nav.classList.add('py-1')
        } else {
          nav.classList.remove('py-1')
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#0A0A0A] overflow-x-hidden">

      {/* Navigation */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 py-3">
          <div className="flex items-center justify-between bg-white border border-red-100 rounded-full px-8 py-2.5 shadow-lg">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#B7102A] rounded-full flex items-center justify-center">
                <iconify-icon icon="lucide:heart-pulse" className="text-white text-2xl"></iconify-icon>
              </div>
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-[#B7102A]">Heart</span><span className="text-[#0B1F44]">lytics</span>
              </span>
            </Link>

            {/* Links */}
            <div className="hidden lg:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold hover:text-[#B7102A] transition-colors">Features</a>
              <a href="#how" className="text-sm font-semibold hover:text-[#B7102A] transition-colors">How It Works</a>
              <a href="#stats" className="text-sm font-semibold hover:text-[#B7102A] transition-colors">About</a>
              <a href="#cta" className="text-sm font-semibold hover:text-[#B7102A] transition-colors">Contact</a>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <Link to="/dashboard" className="bg-[#B7102A] text-white px-6 py-2 rounded-full text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-semibold text-[#0B1F44] hover:opacity-70">Login</Link>
                  <Link to="/register" className="bg-[#B7102A] text-white px-6 py-2 rounded-full text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-md">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 bg-white liquid-wave-bottom min-h-screen xl:h-screen flex items-center">
        {/* Background Decorative */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#B7102A]/10 to-transparent pointer-events-none" />

        <div className="max-w-[1500px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Hero Text */}
          <div className="elastic-entrance z-10 lg:col-span-7">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3.5 py-1 rounded-full bg-[#B7102A]/10 backdrop-blur-sm border border-[#B7102A]/15 text-[#B7102A] text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5">
                <iconify-icon icon="lucide:shield-check"></iconify-icon> HIPAA Compliant
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#B7102A]/10 backdrop-blur-sm border border-[#B7102A]/15 text-[#B7102A] text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5">
                <iconify-icon icon="lucide:sparkles"></iconify-icon> AI-Powered Prediction
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-bold text-[#0B1F44] tracking-tighter leading-[0.98] mb-4">
              Predict Heart Disease <br />Before It Happens.
            </h1>

            <p className="text-[#0B1F44]/70 text-lg max-w-xl mb-6 leading-relaxed">
              Heartlytics uses advanced Artificial Intelligence to analyze your cardiovascular health and provide accurate heart disease risk assessments in seconds.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to={isAuthenticated ? '/predict' : '/register'}
                className="bg-[#B7102A] text-white px-8 py-4 rounded-full text-base font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Get Started Free <iconify-icon icon="lucide:arrow-right"></iconify-icon>
              </Link>
              <a
                href="#features"
                className="border-2 border-[#0B1F44]/20 text-[#0B1F44] px-8 py-4 rounded-full text-base font-bold hover:bg-[#0B1F44]/5 transition-all"
              >
                Learn More
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-8 opacity-95">
              <div className="flex items-center gap-2 text-[#0B1F44]">
                <iconify-icon icon="lucide:check-circle-2" className="text-xl text-[#B7102A]"></iconify-icon>
                <span className="text-sm font-semibold">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1F44]">
                <iconify-icon icon="lucide:lock" className="text-xl text-[#B7102A]"></iconify-icon>
                <span className="text-sm font-semibold">Secure Data</span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1F44]">
                <iconify-icon icon="lucide:zap" className="text-xl text-[#B7102A]"></iconify-icon>
                <span className="text-sm font-semibold">Instant Results</span>
              </div>
            </div>
          </div>

          {/* Hero Visual / Dashboard Illustration */}
          <div className="relative hidden lg:block h-[500px] elastic-entrance lg:col-span-5" style={{ animationDelay: '0.2s' }}>
            {/* Main Dashboard Frame */}
            <div className="absolute inset-0 landing-glass-card rounded-[32px] overflow-hidden border border-white/30 shadow-2xl">
              <div className="p-5 flex flex-col h-full">
                {/* Header of Dashboard */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-[10px] font-mono text-[#0B1F44]/50 tracking-widest uppercase">Health.Analysis.v2.4</span>
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {/* Left Side: Data */}
                  <div className="space-y-4">
                    <div className="bg-[#FDFDFD] rounded-xl p-4 border border-[#0B1F44]/10 shadow-sm">
                      <span className="text-[10px] text-[#0B1F44]/45 uppercase tracking-widest font-bold">Heart Rate (BPM)</span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-3xl font-bold text-[#0B1F44]">72</span>
                        <span className="text-green-400 text-xs flex items-center font-bold">
                          <iconify-icon icon="lucide:trending-down" className="mr-0.5"></iconify-icon> 2%
                        </span>
                      </div>
                      <div className="h-10 w-full mt-1.5">
                        <svg viewBox="0 0 100 30" className="w-full h-full">
                          <path d="M0 15 Q 10 0, 20 15 T 40 15 T 60 15 T 80 15 T 100 15" fill="none" stroke="#F87171" strokeWidth="2" className="ecg-line" />
                        </svg>
                      </div>
                    </div>
                    <div className="bg-[#FDFDFD] rounded-xl p-4 border border-[#0B1F44]/10 shadow-sm">
                      <span className="text-[10px] text-[#0B1F44]/45 uppercase tracking-widest font-bold">Risk Profile</span>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="relative w-14 h-14">
                          <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                            <path className="text-[#0B1F44]/10" stroke="currentColor" strokeWidth="4" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="text-[#B7102A]" stroke="currentColor" strokeWidth="4" stroke-dasharray="12, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-bold text-[#0B1F44]">12%</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-[#0B1F44] font-bold">Low Risk</p>
                          <p className="text-[10px] text-[#0B1F44]/50 mt-0.5">Next 5 years</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: AI Heart Scanning */}
                  <div className="bg-white/5 rounded-xl border border-[#0B1F44]/10 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-sm">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#B7102A]/10 to-transparent" />
                    <div className="relative z-10 w-full h-full flex flex-col items-center">
                      <span className="text-[10px] text-[#0B1F44]/45 uppercase tracking-widest font-bold self-start mb-2">3D Scan</span>
                      <div className="flex-1 flex items-center justify-center animate-float">
                        <iconify-icon icon="mdi:heart-flash" className="text-7xl text-[#B7102A] drop-shadow-[0_0_15px_rgba(183,16,42,0.25)]"></iconify-icon>
                      </div>
                      <div className="w-full h-1 bg-[#0B1F44]/10 rounded-full mt-2">
                        <div className="h-full bg-[#B7102A] rounded-full w-2/3" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Accent Cards */}
            <div className="absolute -top-8 -right-8 w-44 animate-float-slow landing-glass-card rounded-2xl p-4 shadow-2xl border border-[#0B1F44]/10">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center">
                  <iconify-icon icon="lucide:shield-check" className="text-green-500 text-sm"></iconify-icon>
                </div>
                <span className="text-[9px] text-[#0B1F44]/50 uppercase font-bold tracking-widest">Confidence</span>
              </div>
              <p className="text-2xl font-bold text-[#0B1F44]">98.4%</p>
            </div>

            <div className="absolute -bottom-8 -left-8 w-52 animate-float landing-glass-card rounded-2xl p-4 shadow-2xl border border-[#0B1F44]/10" style={{ animationDelay: '1s' }}>
              <p className="text-[9px] text-[#0B1F44]/50 uppercase font-bold tracking-widest mb-2.5">Latest Scan</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#0B1F44]/70">Blood Pressure</span>
                  <span className="text-xs font-bold text-[#0B1F44]">120/80</span>
                </div>
                <div className="w-full h-1 bg-[#0B1F44]/10 rounded-full">
                  <div className="h-full bg-blue-400 rounded-full w-4/5" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#0B1F44]/70">Cholesterol</span>
                  <span className="text-xs font-bold text-[#0B1F44]">190 mg/dL</span>
                </div>
                <div className="w-full h-1 bg-[#0B1F44]/10 rounded-full">
                  <div className="h-full bg-yellow-400 rounded-full w-3/5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative -mt-16 bg-[#FDFDFD] pt-32 pb-24 liquid-wave-top">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#B7102A] text-xs uppercase tracking-[0.3em] font-bold mb-3 block">Next-Gen Diagnostics</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F44] tracking-tight mb-4">Intelligence for the Heart.</h2>
            <p className="text-[#0B1F44]/60 text-base max-w-2xl mx-auto leading-relaxed">Built by leading cardiologists and AI researchers to democratize advanced heart health monitoring.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="landing-glass-card p-10 rounded-[24px] group hover:scale-105 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#B7102A]/20 flex items-center justify-center mb-6 group-hover:bg-[#B7102A] transition-colors">
                <iconify-icon icon="lucide:brain-circuit" className="text-3xl text-[#B7102A] group-hover:text-white transition-colors"></iconify-icon>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F44] mb-3">AI Prediction</h3>
              <p className="text-[#0B1F44]/65 text-sm leading-relaxed mb-5">
                Our proprietary neural network analyzes over 150 cardiovascular markers to predict risks with clinical-grade accuracy before symptoms appear.
              </p>
              <div className="flex items-center gap-2 text-[#B7102A] font-bold text-sm">
                Explore AI Models <iconify-icon icon="lucide:arrow-right-circle"></iconify-icon>
              </div>
            </div>

            {/* Card 2 */}
            <div className="landing-glass-card p-10 rounded-[24px] group hover:scale-105 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#B7102A]/20 flex items-center justify-center mb-6 group-hover:bg-[#B7102A] transition-colors">
                <iconify-icon icon="lucide:activity" className="text-3xl text-[#B7102A] group-hover:text-white transition-colors"></iconify-icon>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F44] mb-3">Tailored Insights</h3>
              <p className="text-[#0B1F44]/65 text-sm leading-relaxed mb-5">
                Get personalized lifestyle adjustments, dietary suggestions, and exercise routines based specifically on your metabolic and heart health profile.
              </p>
              <div className="flex items-center gap-2 text-[#B7102A] font-bold text-sm">
                View Samples <iconify-icon icon="lucide:arrow-right-circle"></iconify-icon>
              </div>
            </div>

            {/* Card 3 */}
            <div className="landing-glass-card p-10 rounded-[24px] group hover:scale-105 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#B7102A]/20 flex items-center justify-center mb-6 group-hover:bg-[#B7102A] transition-colors">
                <iconify-icon icon="lucide:shield-check" className="text-3xl text-[#B7102A] group-hover:text-white transition-colors"></iconify-icon>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F44] mb-3">Secure Infrastructure</h3>
              <p className="text-[#0B1F44]/65 text-sm leading-relaxed mb-5">
                Bank-level encryption and full HIPAA compliance ensure your sensitive medical data remains private and protected at all times.
              </p>
              <div className="flex items-center gap-2 text-[#B7102A] font-bold text-sm">
                Security Protocol <iconify-icon icon="lucide:arrow-right-circle"></iconify-icon>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="bg-white py-24 border-t border-[#0B1F44]/10">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div className="space-y-3">
              <p className="text-5xl lg:text-6xl font-extrabold text-[#0B1F44] tracking-tighter">95%+</p>
              <p className="text-[10px] text-[#B7102A] uppercase tracking-[0.3em] font-bold">Prediction Accuracy</p>
            </div>
            <div className="space-y-3">
              <p className="text-5xl lg:text-6xl font-extrabold text-[#0B1F44] tracking-tighter">2M+</p>
              <p className="text-[10px] text-[#B7102A] uppercase tracking-[0.3em] font-bold">Scans Conducted</p>
            </div>
            <div className="space-y-3">
              <p className="text-5xl lg:text-6xl font-extrabold text-[#0B1F44] tracking-tighter">500+</p>
              <p className="text-[10px] text-[#B7102A] uppercase tracking-[0.3em] font-bold">Medical Partners</p>
            </div>
            <div className="space-y-3">
              <p className="text-5xl lg:text-6xl font-extrabold text-[#0B1F44] tracking-tighter">Instant</p>
              <p className="text-[10px] text-[#B7102A] uppercase tracking-[0.3em] font-bold">Processing Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility Logo Ticker */}
      <section className="bg-white py-16 overflow-hidden">
        <div className="max-w-[1500px] mx-auto px-6">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-10">Trusted by World-Class Institutions</p>
          <div className="flex justify-between items-center opacity-40 grayscale gap-12 flex-wrap">
            <iconify-icon icon="simple-icons:mayoclinic" className="text-4xl"></iconify-icon>
            <iconify-icon icon="simple-icons:pfizer" className="text-4xl"></iconify-icon>
            <iconify-icon icon="simple-icons:moderna" className="text-4xl"></iconify-icon>
            <iconify-icon icon="simple-icons:merck" className="text-4xl"></iconify-icon>
            <iconify-icon icon="simple-icons:johnsonandjohnson" className="text-4xl"></iconify-icon>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="cta" className="relative py-32 bg-[#FDFDFD] overflow-hidden">
        {/* Background blobs */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#B7102A]/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-[#0B1F44] tracking-tight mb-8 leading-tight">
            Ready to Assess Your <span className="text-[#B7102A]">Heart Health?</span>
          </h2>
          <p className="text-[#0B1F44]/60 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of proactive users who are taking charge of their cardiovascular future with AI-driven insights.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to={isAuthenticated ? '/predict' : '/register'}
              className="bg-[#B7102A] text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              Start Free Assessment
            </Link>
            <a
              href="#features"
              className="bg-white border border-[#0B1F44]/15 text-[#0B1F44] px-10 py-5 rounded-full text-xl font-bold hover:bg-[#0B1F44]/5 transition-all"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-12 border-t border-[#0B1F44]/10">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#B7102A] rounded-full flex items-center justify-center">
                  <iconify-icon icon="lucide:heart-pulse" className="text-white text-lg"></iconify-icon>
                </div>
                <span className="text-xl font-bold tracking-tight text-[#B7102A]">
                  Heart<span className="text-[#0B1F44]">lytics</span>
                </span>
              </div>
              <p className="text-[#0B1F44]/55 text-sm leading-relaxed">
                Pioneering the future of cardiovascular health through advanced machine learning and data science.
              </p>
            </div>

            <div>
              <h4 className="text-[#0B1F44] font-bold mb-4 text-base">Product</h4>
              <ul className="space-y-3 text-sm text-[#0B1F44]/55">
                <li><a href="#features" className="hover:text-[#B7102A] transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">API Integration</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#0B1F44] font-bold mb-4 text-base">Company</h4>
              <ul className="space-y-3 text-sm text-[#0B1F44]/55">
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">Medical Blog</a></li>
                <li><a href="#" className="hover:text-[#B7102A] transition-colors">Press Kit</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#0B1F44] font-bold mb-4 text-base">Newsletter</h4>
              <p className="text-[#0B1F44]/55 text-sm mb-3">Weekly insights on heart health.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-[#FDFDFD] border border-[#0B1F44]/10 rounded-full px-4 py-2 text-sm text-[#0B1F44] w-full focus:outline-none focus:border-[#B7102A]"
                />
                <button className="bg-[#B7102A] text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                  <iconify-icon icon="lucide:send"></iconify-icon>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#0B1F44]/10">
            <p className="text-[10px] text-[#0B1F44]/40 uppercase tracking-[0.2em]">
              © 2024 Heartlytics AI Corp. All rights reserved. Registered ISO 27001.
            </p>
            <div className="flex gap-6 mt-6 md:mt-0">
              <a href="#" className="text-[#0B1F44]/40 hover:text-[#B7102A] transition-colors"><iconify-icon icon="simple-icons:x" className="text-xl"></iconify-icon></a>
              <a href="#" className="text-[#0B1F44]/40 hover:text-[#B7102A] transition-colors"><iconify-icon icon="simple-icons:linkedin" className="text-xl"></iconify-icon></a>
              <a href="#" className="text-[#0B1F44]/40 hover:text-[#B7102A] transition-colors"><iconify-icon icon="simple-icons:github" className="text-xl"></iconify-icon></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
