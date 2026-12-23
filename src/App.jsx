import { useMemo, useState } from 'react'
import {
  Activity, AlertTriangle, Bell, CheckCircle2, ChevronDown, ChevronRight,
  CircleHelp, Clock3, Download, Leaf, MapPin, Menu, MoreHorizontal,
  Plus, Search, Settings, ShieldCheck, Trash2, Truck, X
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import { alerts, bins, weeklyData } from './data'

function StatusPill({ status }) {
  return <span className={`status-pill ${status.toLowerCase()}`}><span />{status}</span>
}

function StatCard({ icon: Icon, label, value, note, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <div className="stat-copy">
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{note}</span>
      </div>
    </article>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All bins')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [notice, setNotice] = useState('')

  const filteredBins = useMemo(() => bins.filter((bin) => {
    const matchesQuery = `${bin.id} ${bin.location} ${bin.area}`.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = filter === 'All bins' || bin.status === filter
    return matchesQuery && matchesFilter
  }), [query, filter])

  const navItems = [
    { label: 'Overview', icon: Activity },
    { label: 'Bin Monitoring', icon: Trash2 },
    { label: 'Alerts', icon: Bell, count: 3 },
    { label: 'Collections', icon: Truck },
  ]

  const handleExport = () => {
    const header = ['Bin ID', 'Location', 'Area', 'Fill level (%)', 'Status', 'Last update']
    const rows = bins.map((b) => [b.id, b.location, b.area, b.level, b.status, b.updated])
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    link.download = 'ecotrack-bin-report.csv'
    link.click()
    URL.revokeObjectURL(link.href)
    setNotice('Bin report exported successfully.')
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={22} /></div>
          <div><strong>EcoTrack</strong><span>SMART WASTE SYSTEM</span></div>
          <button className="mobile-close icon-button" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch">
          <span className="workspace-avatar">C</span>
          <span><strong>Campus Operations</strong><small>Administrator</small></span>
          <ChevronDown size={15} />
        </button>

        <div className="nav-label">MENU</div>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-link ${activeNav === label ? 'active' : ''}`} onClick={() => { setActiveNav(label); setMobileMenu(false) }}>
              <Icon size={18} /><span>{label}</span>{count && <b>{count}</b>}
            </button>
          ))}
        </nav>

        <div className="nav-label tools-label">PREFERENCES</div>
        <nav className="main-nav">
          <button className={`nav-link ${activeNav === 'Settings' ? 'active' : ''}`} onClick={() => setActiveNav('Settings')}><Settings size={18} /><span>Settings</span></button>
          <button className={`nav-link ${activeNav === 'Help & Support' ? 'active' : ''}`} onClick={() => setActiveNav('Help & Support')}><CircleHelp size={18} /><span>Help & Support</span></button>
        </nav>

        <div className="sidebar-bottom">
          <div className="eco-card">
            <div className="eco-card-icon"><ShieldCheck size={18} /></div>
            <strong>Cleaner spaces start here.</strong>
            <p>Monitor smart bins and keep your campus clean.</p>
            <span>ECOTRACK DEMO</span>
          </div>
          <div className="profile">
            <div className="profile-avatar">M</div>
            <div><strong>Megha</strong><small>Admin account</small></div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" onClick={() => setMobileMenu(false)} aria-label="Close navigation" />}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{activeNav}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="system-status"><span /> All systems operational</div>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice('You have 3 active bin alerts.')}>
              <Bell size={19} /><i />
            </button>
            <div className="top-date">Tuesday, 23 December 2026</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> LIVE MONITORING OVERVIEW</div>
              <h1>Good afternoon, Megha <span>✦</span></h1>
              <p>Here’s what’s happening across your waste management network.</p>
            </div>
            <button className="primary-button" onClick={handleExport}><Download size={16} /> Export report</button>
          </section>

          {notice && <div className="notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}

          <section className="stats-grid">
            <StatCard icon={Trash2} label="Total smart bins" value="24" note="Across 4 campus zones" tone="green" />
            <StatCard icon={Activity} label="Average fill level" value="62.4%" note="Across all monitored bins" tone="blue" />
            <StatCard icon={AlertTriangle} label="Bins need attention" value="03" note="Above 75% capacity" tone="orange" />
            <StatCard icon={Truck} label="Collections today" value="12" note="8 more scheduled" tone="purple" />
          </section>

          <section className="content-grid">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div><h2>Waste collection activity</h2><p>Weekly collection volume across all zones</p></div>
                <button className="select-button">This week <ChevronDown size={14} /></button>
              </div>
              <div className="chart-legend"><span><i className="legend-green" /> Collected (kg)</span><span><i className="legend-dash" /> Daily target</span></div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                    <defs><linearGradient id="collectionFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#16a36a" stopOpacity={0.2} /><stop offset="100%" stopColor="#16a36a" stopOpacity={0.01} /></linearGradient></defs>
                    <CartesianGrid stroke="#edf1ef" strokeDasharray="4 5" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#89938f', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#89938f', fontSize: 12 }} />
                    <Tooltip contentStyle={{ border: '1px solid #e8eeeb', borderRadius: 12, boxShadow: '0 8px 25px #14251a12' }} />
                    <Area type="monotone" dataKey="collected" name="Collected (kg)" stroke="#159b65" strokeWidth={2.5} fill="url(#collectionFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-footer"><span><strong>277 kg</strong> collected this week</span><span className="positive-change">↑ 8.2% <small>vs last week</small></span></div>
            </article>

            <article className="panel alerts-panel">
              <div className="panel-heading">
                <div><h2>Recent alerts</h2><p>Items that need your attention</p></div>
                <button className="text-button" onClick={() => setActiveNav('Alerts')}>View all</button>
              </div>
              <div className="alerts-list">
                {alerts.map((alert) => (
                  <div className="alert-item" key={alert.id}>
                    <div className={`alert-icon ${alert.severity}`}><AlertTriangle size={17} /></div>
                    <div className="alert-copy"><strong>{alert.title}</strong><p>{alert.detail}</p><span><Clock3 size={12} /> {alert.time}</span></div>
                    <ChevronRight className="alert-chevron" size={16} />
                  </div>
                ))}
              </div>
              <div className="alert-summary"><span className="summary-dot" /> 3 active alerts <span>·</span> <span className="summary-muted">Last checked just now</span></div>
            </article>
          </section>

          <section className="panel bins-panel">
            <div className="panel-heading bins-heading">
              <div><h2>Smart bin monitoring</h2><p>Live status of bins across your locations <span className="live-tag"><i /> LIVE</span></p></div>
              <button className="outline-button" onClick={() => setNotice('Add-bin setup will be available when backend integration is added.')}><Plus size={15} /> Add new bin</button>
            </div>
            <div className="table-toolbar">
              <div className="search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search bin or location..." /></div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter bins">
                <option>All bins</option><option>Normal</option><option>Warning</option><option>Critical</option>
              </select>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>BIN DETAILS</th><th>LOCATION</th><th>FILL LEVEL</th><th>STATUS</th><th>LAST UPDATE</th><th /></tr></thead>
                <tbody>
                  {filteredBins.map((bin) => (
                    <tr key={bin.id}>
                      <td><div className="bin-id"><span className="bin-mini-icon"><Trash2 size={15} /></span><span><strong>{bin.id}</strong><small>{bin.type}</small></span></div></td>
                      <td><div className="location-cell"><strong>{bin.location}</strong><small>{bin.area}</small></div></td>
                      <td><div className="level-cell"><div className="level-track"><span className={bin.level >= 80 ? 'high' : bin.level >= 70 ? 'medium' : ''} style={{ width: `${bin.level}%` }} /></div><strong>{bin.level}%</strong></div></td>
                      <td><StatusPill status={bin.status} /></td>
                      <td className="update-cell">{bin.updated}</td>
                      <td><button className="row-more" aria-label={`More options for ${bin.id}`} onClick={() => setNotice(`${bin.id}: ${bin.level}% full at ${bin.location}.`)}><MoreHorizontal size={18} /></button></td>
                    </tr>
                  ))}
                  {filteredBins.length === 0 && <tr><td colSpan="6" className="empty-state">No bins match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="table-bottom"><span>Showing <strong>{filteredBins.length}</strong> of <strong>24</strong> bins</span><button className="text-button" onClick={() => { setFilter('All bins'); setQuery('') }}>View all bins <ChevronRight size={14} /></button></div>
          </section>

          <footer className="footer"><span>© 2026 EcoTrack · Smart Waste Management</span><span><span className="footer-dot" /> Dashboard preview · Sample data</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App