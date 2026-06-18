import { useState } from 'react'
import Sidebar from './Sidebar'
import Footer from './Footer'

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="bg-background text-on-background min-h-screen overflow-x-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-20 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-sm px-4 h-16 flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors"
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined text-on-surface">menu</span>
        </button>
        <span className="text-headline-sm font-bold text-primary">Heartlytics</span>
      </div>

      <main className="md:pl-64 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[64px] pt-20 md:pt-12 pb-12">
          {children}
        </div>
        <Footer />
      </main>
    </div>
  )
}
