import { NavLink, Outlet } from 'react-router-dom'
import { useLifeOS } from '../store/LifeOSContext'

const MODULES = [
  ['/', 'Today'],
  ['/work', 'Work'],
  ['/health', 'Health'],
  ['/finance', 'Finance'],
  ['/learn', 'Learn'],
  ['/study', 'Study'],
  ['/passions', 'Passions'],
  ['/relationships', 'Relationships'],
  ['/family', 'Family'],
  ['/adhoc', 'Adhoc'],
] as const

const META = [
  ['/news', 'News'],
  ['/reviews', 'Reviews'],
  ['/approvals', 'Approvals'],
  ['/chat', 'Chat'],
  ['/settings', 'Settings'],
] as const

export function AppShell() {
  const { state } = useLifeOS()
  const pending = state.approvals.filter((a) => a.status === 'pending').length
  return (
    <div className="app">
      <aside className="nav">
        <p className="brand">LifeOS</p>
        <p className="brand-sub">Kavya · personal only</p>
        <div className="sec">Day</div>
        {MODULES.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>
            {label}
          </NavLink>
        ))}
        <div className="sec">Layer</div>
        {META.map(([to, label]) => (
          <NavLink key={to} to={to}>
            {label}
            {to === '/approvals' && pending ? ` (${pending})` : ''}
          </NavLink>
        ))}
      </aside>
      <main className="main">
        <Outlet />
      </main>
      <nav className="mobile-nav">
        <NavLink to="/" end>
          Today
        </NavLink>
        <NavLink to="/health">Health</NavLink>
        <NavLink to="/finance">Finance</NavLink>
        <NavLink to="/learn">Learn</NavLink>
        <NavLink to="/news">News</NavLink>
        <NavLink to="/chat">Chat</NavLink>
      </nav>
    </div>
  )
}
