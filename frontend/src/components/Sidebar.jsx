import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const navItems = [
    { path: '/', label: 'Home', icon: 'home', filled: false },
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard', filled: true },
    { path: '/predict', label: 'New Prediction', icon: 'add_chart', filled: false },
    { path: '/history', label: 'History', icon: 'history', filled: false },
  ]

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleNavClick = () => {
    if (onClose) onClose()
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`fixed left-0 top-0 h-full w-64 z-40 bg-surface-container-low/90 backdrop-blur-2xl border-r border-white/10 shadow-xl flex flex-col p-4 gap-2 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}>
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors"
        >
          <span className="material-symbols-outlined text-[20px] text-on-surface-variant">close</span>
        </button>

        <div className="px-2 py-4 mb-6">
          <h1 className="text-headline-sm font-bold text-primary">Heartlytics</h1>
          <p className="text-[12px] text-on-surface-variant font-medium uppercase tracking-wider opacity-60 mt-1">
            Medical Portal
          </p>
        </div>

        <div className="flex-1 space-y-1">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:translate-x-1'
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={isActive(item.path) ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                <span className="text-label-md">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto pt-4 border-t border-outline-variant/20">
          <div className="flex items-center gap-3 px-4 py-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary-fixed-dim flex items-center justify-center overflow-hidden border-2 border-primary/10">
              <span className="material-symbols-outlined text-primary text-[24px]">person</span>
            </div>
            <div>
              <p className="text-label-md text-on-surface font-bold">
                {user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-[10px] text-on-surface-variant">Clinical AI Access</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-transform duration-200 hover:translate-x-1 w-full"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-label-md">Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
