import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AppLayout from '../components/AppLayout'
import Skeleton from '../components/Skeleton'
import api from '../services/api'

function StatCardSkeleton() {
  return (
    <div className="glass-card relative overflow-hidden p-6 rounded-2xl">
      <div className="flex justify-between items-start mb-4">
        <Skeleton className="w-10 h-10" />
      </div>
      <Skeleton className="w-28 h-4 mb-2" />
      <Skeleton className="w-16 h-7" />
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard')
        setStats(res.data)
      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const userName = stats?.user_name || user?.email?.split('@')[0] || 'Doctor'

  return (
    <AppLayout>
      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
          <div>
            {loading ? (
              <>
                <Skeleton className="w-64 h-8 mb-3" />
                <Skeleton className="w-80 h-5" />
              </>
            ) : (
              <>
                <h2 className="text-headline-lg text-on-surface">Welcome back, {userName}</h2>
                <p className="text-body-md text-on-surface-variant mt-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  System status: Optimized. Real-time AI analysis active.
                </p>
              </>
            )}
          </div>
          <div className="flex gap-4">
            <Link
              to="/predict"
              className="bg-primary text-on-primary px-6 py-2.5 rounded-xl text-label-md flex items-center gap-2 hover:scale-105 transition-transform shadow-[0px_4px_12px_rgba(183,16,42,0.3)]"
            >
              <span className="material-symbols-outlined">add</span> Run Prediction
            </Link>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[24px] mb-10">
        {loading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <div className="glass-card relative overflow-hidden p-6 rounded-2xl">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-secondary-container/30 rounded-lg">
                  <span className="material-symbols-outlined text-secondary">analytics</span>
                </div>
                {stats && stats.total_predictions > 0 && (
                  <span className="text-[12px] text-on-surface-variant font-bold bg-surface-container px-2 py-0.5 rounded-full">Active</span>
                )}
              </div>
              <h3 className="text-label-md text-on-surface-variant">Total Predictions</h3>
              <p className="text-headline-md text-on-surface mt-1">
                {stats?.total_predictions || 0}
              </p>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary/10">
                <div className="bg-secondary h-full transition-all duration-1000" style={{ width: stats?.total_predictions ? '75%' : '0%' }} />
              </div>
            </div>

            <div className="glass-card relative overflow-hidden p-6 rounded-2xl border-l-4 border-l-error">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-error-container/30 rounded-lg">
                  <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                </div>
                {stats?.high_risk > 0 && (
                  <span className="text-[12px] text-error font-bold">Priority</span>
                )}
              </div>
              <h3 className="text-label-md text-on-surface-variant">High Risk</h3>
              <p className="text-headline-md text-on-surface mt-1">
                {stats?.high_risk || 0}
              </p>
              {stats?.high_risk > 0 && (
                <p className="text-[11px] text-error mt-2">Requires clinical attention</p>
              )}
            </div>

            <div className="glass-card relative overflow-hidden p-6 rounded-2xl">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-tertiary-container/20 rounded-lg">
                  <span className="material-symbols-outlined text-tertiary">check_circle</span>
                </div>
              </div>
              <h3 className="text-label-md text-on-surface-variant">Low Risk</h3>
              <p className="text-headline-md text-on-surface mt-1">
                {stats?.low_risk || 0}
              </p>
              <p className="text-[11px] text-on-surface-variant mt-2">Stable medical history</p>
            </div>

            <div className="glass-card relative overflow-hidden p-6 rounded-2xl">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary-container/10 rounded-lg">
                  <span className="material-symbols-outlined text-primary">speed</span>
                </div>
              </div>
              <h3 className="text-label-md text-on-surface-variant">Avg Risk Score</h3>
              <p className="text-headline-md text-on-surface mt-1">
                {`${Math.round((stats?.average_risk_score || 0) * 100)}%`}
              </p>
              <div className="flex gap-1 mt-4">
                <div className={`h-1 flex-1 rounded-full ${(stats?.average_risk_score || 0) < 0.5 ? 'bg-tertiary' : 'bg-primary'}`} />
                <div className="h-1 flex-1 bg-surface-container rounded-full" />
                <div className="h-1 flex-1 bg-surface-container rounded-full" />
              </div>
            </div>
          </>
        )}
      </section>

      {/* Charts Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
        {/* Risk Trend */}
        <div className="lg:col-span-2 glass-card p-8 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-headline-md text-on-surface">Risk Trend Analysis</h3>
              <p className="text-label-md text-on-surface-variant">Patient probability overview</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[12px] font-medium text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-primary" /> High Risk
              </span>
              <span className="flex items-center gap-1 text-[12px] font-medium text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-secondary" /> Mean
              </span>
            </div>
          </div>
          {loading ? (
            <div className="h-[320px] flex items-center justify-center">
              <Skeleton className="w-full h-full" />
            </div>
          ) : (
            <>
              <div className="h-[320px] w-full flex items-end gap-1">
                <svg className="w-full h-full" viewBox="0 0 800 300" preserveAspectRatio="none">
                  <line x1="0" y1="50" x2="800" y2="50" stroke="#e7eeff" strokeWidth="1" />
                  <line x1="0" y1="150" x2="800" y2="150" stroke="#e7eeff" strokeWidth="1" />
                  <line x1="0" y1="250" x2="800" y2="250" stroke="#e7eeff" strokeWidth="1" />
                  <path
                    d="M0,250 C100,220 200,280 300,150 S500,50 600,180 S750,100 800,120"
                    fill="none" stroke="#b7102a" strokeWidth="4" strokeLinecap="round"
                  />
                  <path
                    d="M0,280 C100,260 200,270 300,230 S500,180 600,220 S750,240 800,235"
                    fill="none" stroke="#2b6485" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 4"
                  />
                </svg>
              </div>
              <div className="flex justify-between mt-4 text-[12px] font-medium text-on-surface-variant opacity-60">
                <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
              </div>
            </>
          )}
        </div>

        {/* Prediction History Bar */}
        <div className="lg:col-span-1 glass-card p-8 rounded-2xl">
          <h3 className="text-headline-md text-on-surface mb-1">Risk Breakdown</h3>
          <p className="text-label-md text-on-surface-variant mb-8">By risk category</p>
          {loading ? (
            <div className="space-y-6">
              <Skeleton className="w-full h-8" count={3} />
            </div>
          ) : (
            <div className="space-y-6">
              {[
                { label: 'Low Risk', count: stats?.low_risk || 0, color: 'bg-tertiary', pct: stats?.total_predictions ? ((stats?.low_risk || 0) / stats.total_predictions * 100) : 0 },
                { label: 'Medium Risk', count: stats?.medium_risk || 0, color: 'bg-secondary', pct: stats?.total_predictions ? ((stats?.medium_risk || 0) / stats.total_predictions * 100) : 0 },
                { label: 'High Risk', count: stats?.high_risk || 0, color: 'bg-primary', pct: stats?.total_predictions ? ((stats?.high_risk || 0) / stats.total_predictions * 100) : 0 },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between text-[12px] font-bold text-on-surface">
                    <span>{item.label}</span>
                    <span>{item.count} cases</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} transition-all duration-1000`} style={{ width: `${Math.max(item.pct, 2)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-12 p-4 bg-tertiary-fixed/30 border border-tertiary-fixed rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-tertiary text-[20px]">auto_awesome</span>
              <span className="text-label-md text-tertiary font-bold">AI Insight</span>
            </div>
            <p className="text-[13px] text-on-tertiary-fixed-variant leading-relaxed">
              {stats?.total_predictions > 0
                ? `You have ${stats.total_predictions} total predictions with an average risk score of ${Math.round((stats.average_risk_score || 0) * 100)}%.`
                : 'No predictions yet. Run your first prediction to see AI-powered insights here.'}
            </p>
          </div>
        </div>
      </section>

      {/* Latest Prediction */}
      {stats?.latest_prediction && (
        <section className="mt-10 glass-card rounded-2xl overflow-hidden">
          <div className="px-8 py-6 border-b border-outline-variant/20 flex justify-between items-center">
            <h3 className="text-headline-md text-on-surface">Latest Evaluation</h3>
            <Link to="/history" className="text-primary text-label-md hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-[12px] font-bold uppercase tracking-wider">
                  <th className="px-8 py-4">ID</th>
                  <th className="px-8 py-4">Risk Score</th>
                  <th className="px-8 py-4">Risk Level</th>
                  <th className="px-8 py-4">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-surface-container/50 transition-colors">
                  <td className="px-8 py-5 font-bold text-on-surface">#{stats.latest_prediction.id}</td>
                  <td className="px-8 py-5 text-on-surface">{Math.round(stats.latest_prediction.risk_score * 100)}%</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                      stats.latest_prediction.risk_level === 'High'
                        ? 'bg-error-container text-on-error-container'
                        : stats.latest_prediction.risk_level === 'Medium'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                    }`}>
                      {stats.latest_prediction.risk_level?.toUpperCase() || 'N/A'}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-on-surface-variant text-label-md">
                    {stats.latest_prediction.created_at
                      ? new Date(stats.latest_prediction.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                      : 'N/A'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </AppLayout>
  )
}
