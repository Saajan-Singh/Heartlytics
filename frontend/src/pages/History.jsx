import { useState, useEffect } from 'react'
import AppLayout from '../components/AppLayout'
import Skeleton from '../components/Skeleton'
import api from '../services/api'

export default function History() {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 6

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/history')
        setPredictions(res.data)
      } catch (err) {
        console.error('Failed to fetch history:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchHistory()
  }, [])

  const getRiskLabel = (level) => {
    if (!level) return { label: 'Unknown', cls: 'bg-surface-container text-on-surface-variant' }
    switch (level) {
      case 'High': return { label: 'Critical', cls: 'bg-error-container text-on-error-container' }
      case 'Medium': return { label: 'Moderate', cls: 'bg-secondary-container text-on-secondary-container' }
      case 'Low': return { label: 'Stable', cls: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' }
      default: return { label: level, cls: 'bg-surface-container text-on-surface-variant' }
    }
  }

  const getBarColor = (level) => {
    switch (level) {
      case 'High': return 'bg-error'
      case 'Medium': return 'bg-secondary'
      case 'Low': return 'bg-tertiary'
      default: return 'bg-surface-container'
    }
  }

  // Filter and sort
  let filtered = [...predictions]
  if (filter !== 'all') {
    filtered = filtered.filter(p => p.risk_level === filter)
  }
  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(p =>
      `#HL-${p.id}`.toLowerCase().includes(q) ||
      p.risk_level?.toLowerCase().includes(q)
    )
  }
  if (sort === 'newest') {
    filtered.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
  } else if (sort === 'oldest') {
    filtered.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0))
  } else if (sort === 'risk-high') {
    filtered.sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0))
  } else if (sort === 'risk-low') {
    filtered.sort((a, b) => (a.risk_score || 0) - (b.risk_score || 0))
  }

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  // Stats for insight cards
  const highCount = predictions.filter(p => p.risk_level === 'High').length
  const stableCount = predictions.filter(p => p.risk_level === 'Low').length
  const stablePct = predictions.length > 0 ? Math.round(stableCount / predictions.length * 100) : 0

  const exportCSV = () => {
    if (predictions.length === 0) return
    const headers = ['Reference ID', 'Risk Score', 'Risk Level', 'Date']
    const rows = predictions.map(p => [
      `#HL-${p.id}`,
      `${Math.round((p.risk_score || 0) * 100)}%`,
      p.risk_level || 'N/A',
      p.created_at ? new Date(p.created_at).toLocaleString() : 'N/A'
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'heartlytics_history.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AppLayout>
      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
          <div>
            <h2 className="text-headline-lg text-on-surface mb-2">Patient History</h2>
            <p className="text-body-md text-on-surface-variant max-w-xl">
              Review and manage clinical diagnostic history. Our AI models analyze long-term trends to provide deeper cardiac health insights.
            </p>
          </div>
          <button
            onClick={exportCSV}
            className="bg-primary text-on-primary px-6 py-3 rounded-xl text-label-md flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 shrink-0"
          >
            <span className="material-symbols-outlined">download</span> Export CSV
          </button>
        </div>
      </header>

      {/* Search / Filter / Sort Bar */}
      <div className="glass-card p-4 rounded-2xl mb-6 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] relative">
          <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant text-[20px]">search</span>
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
            placeholder="Search patient ID or clinical notes..."
            className="w-full h-12 pl-10 pr-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-label-md text-on-surface-variant">Filter:</span>
          <select
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setCurrentPage(1) }}
            className="h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none bg-white"
          >
            <option value="all">All Risk Levels</option>
            <option value="High">Critical</option>
            <option value="Medium">Moderate</option>
            <option value="Low">Stable</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-label-md text-on-surface-variant">Sort:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-12 px-4 clinical-input border border-outline-variant rounded-lg text-body-md focus:outline-none bg-white"
          >
            <option value="newest">Date: Newest</option>
            <option value="oldest">Date: Oldest</option>
            <option value="risk-high">Risk: Highest</option>
            <option value="risk-low">Risk: Lowest</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden mb-6">
        {loading ? (
          <div className="p-8 space-y-4">
            {/* Skeleton table header */}
            <div className="flex gap-8 pb-4 border-b border-outline-variant/10">
              <Skeleton className="w-24 h-4" />
              <Skeleton className="w-32 h-4" />
              <Skeleton className="w-24 h-4" />
              <Skeleton className="w-20 h-4" />
            </div>
            {/* Skeleton table rows */}
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex gap-8 py-3">
                <Skeleton className="w-20 h-5" />
                <Skeleton className="w-28 h-5" />
                <Skeleton className="w-24 h-5" />
                <Skeleton className="w-16 h-5" />
              </div>
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div className="p-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] mb-4 block opacity-30">history</span>
            <p className="text-headline-md mb-2">No Records Found</p>
            <p className="text-body-md">
              {predictions.length === 0
                ? 'Run your first prediction to start building your diagnostic history.'
                : 'No records match your current filter criteria.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-[12px] font-bold uppercase tracking-wider">
                  <th className="px-8 py-4">Reference ID</th>
                  <th className="px-8 py-4">Date &amp; Time</th>
                  <th className="px-8 py-4">Risk Score</th>
                  <th className="px-8 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {paginated.map((p) => {
                  const risk = getRiskLabel(p.risk_level)
                  const pct = Math.round((p.risk_score || 0) * 100)
                  return (
                    <tr key={p.id} className="hover:bg-surface-container/50 transition-colors">
                      <td className="px-8 py-5">
                        <div>
                          <span className="font-bold text-on-surface">#HL-{p.id}</span>
                          <p className="text-[11px] text-on-surface-variant mt-0.5">MODEL V4.2 PRO</p>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-on-surface-variant text-label-md">
                        {p.created_at ? (
                          <div>
                            <div>{new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                            <div className="text-[11px] opacity-70">{new Date(p.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                          </div>
                        ) : 'N/A'}
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-surface-container rounded-full overflow-hidden">
                            <div className={`h-full ${getBarColor(p.risk_level)} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className={`text-label-md font-bold ${p.risk_level === 'High' ? 'text-error' : p.risk_level === 'Medium' ? 'text-secondary' : 'text-tertiary'}`}>
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${risk.cls}`}>
                          <span className={`w-2 h-2 rounded-full ${p.risk_level === 'High' ? 'bg-error' : p.risk_level === 'Medium' ? 'bg-secondary' : 'bg-tertiary'}`} />
                          {risk.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-8 py-4 border-t border-outline-variant/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-label-sm text-on-surface-variant">
              Showing {(currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} diagnostic records
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-30"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-label-md font-bold transition-all ${
                    currentPage === page
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-30"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Insight Cards */}
      {predictions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          <div className="glass-card p-8 rounded-2xl border-l-4 border-l-tertiary">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span className="text-label-sm text-tertiary font-bold uppercase tracking-wider">Trend Insight</span>
            </div>
            <h3 className="text-headline-md text-on-surface mb-2">
              {stablePct >= 70 ? 'Stability High' : stablePct >= 40 ? 'Mixed Results' : 'Attention Required'}
            </h3>
            <p className="text-body-md text-on-surface-variant">
              {stablePct}% of predictions have returned a &quot;Stable&quot; risk level, indicating {stablePct >= 70 ? 'consistent health management.' : 'areas needing attention.'}
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl border-l-4 border-l-error">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-error">warning</span>
              <span className="text-label-sm text-error font-bold uppercase tracking-wider">Urgent Alerts</span>
            </div>
            <h3 className="text-headline-md text-on-surface mb-2">{highCount} Critical Event{highCount !== 1 ? 's' : ''}</h3>
            <p className="text-body-md text-on-surface-variant">
              {highCount > 0
                ? 'Detected critical risk scores. Immediate specialist referral is recommended.'
                : 'No critical risk events detected. Continue regular monitoring.'}
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl border-l-4 border-l-secondary">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-secondary">bar_chart</span>
              <span className="text-label-sm text-secondary font-bold uppercase tracking-wider">Volume Stats</span>
            </div>
            <h3 className="text-headline-md text-on-surface mb-2">{predictions.length} Total</h3>
            <p className="text-body-md text-on-surface-variant">
              Total diagnostic predictions on record. System remains highly responsive with average processing &lt; 2s.
            </p>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
