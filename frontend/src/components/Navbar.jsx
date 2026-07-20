import logo from "../assets/logo.png";
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated } = useAuth()

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#fdfdfd] border-b border-gray-200 shadow-[0px_10px_30px_rgba(29,53,87,0.08)]">
      <div className="flex justify-between items-center px-[64px] h-20 w-full max-w-[1440px] mx-auto">

        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Heartlytics Logo"
            className="h-14 w-19"
          />
          <span className="text-2xl font-bold tracking-tight leading-none flex items-center">
            <span className="text-[#B7102A]">Heart</span>
            <span className="text-[#0B1F44]">lytics</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-primary font-bold border-b-2 border-primary pb-1 text-label-md transition-all duration-300">
            Features
          </a>
          <Link to={isAuthenticated ? '/predict' : '/login'} className="text-on-surface-variant font-medium text-label-md hover:scale-105 transition-transform duration-300">
            Prediction
          </Link>
          <Link to={isAuthenticated ? '/history' : '/login'} className="text-on-surface-variant font-medium text-label-md hover:scale-105 transition-transform duration-300">
            History
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <Link to="/dashboard" className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-label-md hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-on-surface-variant font-medium text-label-md hover:text-primary transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-label-md hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
