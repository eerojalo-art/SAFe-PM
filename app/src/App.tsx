import { useMemo, useState } from 'react'
import { Activity, AlertTriangle, LayoutGrid, ListFilter, Plus, Search, ShieldCheck } from 'lucide-react'
import { calculateWsjf } from './wsjf'
import './App.css'

type Feature = {
  id: number
  title: string
  epic: string
  status: 'In progress' | 'Ready' | 'Done' | 'Blocked'
  pi: string
  value: number
  criticality: number
  risk: number
  size: number
  owner: string
}

const features: Feature[] = [
  { id: 1042, title: 'Unified release readiness dashboard', epic: 'Release governance', status: 'In progress', pi: 'PI-2026.Q4', value: 20, criticality: 13, risk: 13, size: 5, owner: 'EJ' },
  { id: 1038, title: 'Automated PI objective tracking', epic: 'Planning operations', status: 'Ready', pi: 'PI-2026.Q4', value: 13, criticality: 8, risk: 13, size: 5, owner: 'RK' },
  { id: 1031, title: 'Portfolio dependency heatmap', epic: 'Portfolio visibility', status: 'Blocked', pi: 'PI-2026.Q4', value: 13, criticality: 13, risk: 8, size: 8, owner: 'MS' },
  { id: 1027, title: 'ROAM risk escalation workflow', epic: 'Risk management', status: 'Done', pi: 'PI-2026.Q4', value: 8, criticality: 13, risk: 13, size: 8, owner: 'EJ' },
  { id: 1019, title: 'WSJF scoring and audit trail', epic: 'Planning operations', status: 'In progress', pi: 'PI-2026.Q4', value: 13, criticality: 8, risk: 5, size: 3, owner: 'AK' },
]

const wsjf = (feature: Feature) => calculateWsjf(feature)

function App() {
  const [view, setView] = useState<'Portfolio' | 'Backlog'>('Portfolio')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => features
    .filter((feature) => `${feature.title} ${feature.epic} ${feature.owner}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => wsjf(b) - wsjf(a)), [query])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">S</span><span>SAFe PM</span></div>
        <nav aria-label="Primary navigation">
          <button className={view === 'Portfolio' ? 'nav-item active' : 'nav-item'} onClick={() => setView('Portfolio')}><LayoutGrid size={18} />Portfolio</button>
          <button className={view === 'Backlog' ? 'nav-item active' : 'nav-item'} onClick={() => setView('Backlog')}><ListFilter size={18} />Backlog</button>
          <button className="nav-item"><Activity size={18} />Dependencies</button>
          <button className="nav-item"><AlertTriangle size={18} />ROAM risks</button>
        </nav>
        <div className="project-chip"><span>PROJECT</span><strong>#1011</strong><small>eerojalo-art/SAFe-PM</small></div>
      </aside>

      <main>
        <header className="topbar">
          <div><p className="eyebrow">PROGRAM INCREMENT</p><h1>PI-2026.Q4</h1></div>
          <div className="header-actions"><button className="icon-button" aria-label="Search"><Search size={18} /></button><button className="primary-button"><Plus size={17} />Add work</button></div>
        </header>

        <div className="content">
          <section className="health-row" aria-label="PI health summary">
            <article className="health-card"><div className="health-label"><span className="status-dot green"></span>PI health</div><strong>GREEN</strong><p>Delivery is on track</p></article>
            <article className="metric-card"><span>Features</span><strong>18</strong><p>12 open · 6 closed</p></article>
            <article className="metric-card"><span>Objective confidence</span><strong>82%</strong><div className="progress"><i style={{ width: '82%' }} /></div></article>
            <article className="metric-card"><span>Active risks</span><strong>3</strong><p>1 owned · 2 mitigated</p></article>
          </section>

          <section className="backlog-panel">
            <div className="panel-header">
              <div><p className="eyebrow">WSJF PRIORITY QUEUE</p><h2>Feature backlog</h2></div>
              <div className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter features" aria-label="Filter features" /></div>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Rank</th><th>Feature</th><th>Epic</th><th>Status</th><th>Owner</th><th>WSJF</th></tr></thead>
                <tbody>{filtered.map((feature, index) => (
                  <tr key={feature.id}><td className="rank">{String(index + 1).padStart(2, '0')}</td><td><strong>{feature.title}</strong><small>#{feature.id} · {feature.pi}</small></td><td>{feature.epic}</td><td><span className={`status ${feature.status.toLowerCase().replace(' ', '-')}`}>{feature.status}</span></td><td><span className="avatar">{feature.owner}</span></td><td className="score">{wsjf(feature).toFixed(1)}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          <section className="bottom-grid">
            <article className="risks-panel"><div className="section-title"><div><p className="eyebrow">ROAM</p><h3>Active risks</h3></div><ShieldCheck size={20} /></div><div className="risk-row"><span className="risk-key owned">O</span><div><strong>Dependency delivery variance</strong><small>Owned · #1008</small></div><button aria-label="Open risk">Open</button></div><div className="risk-row"><span className="risk-key mitigated">M</span><div><strong>Capacity shortfall in platform team</strong><small>Mitigated · #1014</small></div><button aria-label="Open risk">Open</button></div></article>
            <article className="capacity-panel"><div className="section-title"><div><p className="eyebrow">CAPACITY</p><h3>Team load</h3></div><span>82%</span></div><div className="load-bars"><div><span>Platform</span><i><b style={{ width: '88%' }} /></i><strong>88%</strong></div><div><span>Experience</span><i><b style={{ width: '74%' }} /></i><strong>74%</strong></div><div><span>Operations</span><i><b style={{ width: '61%' }} /></i><strong>61%</strong></div></div></article>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
