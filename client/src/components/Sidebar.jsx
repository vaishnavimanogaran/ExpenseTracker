const ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'transactions', label: 'Transactions', icon: '💳' },
  { id: 'reports', label: 'Reports', icon: '📊' },
  { id: 'ai', label: 'AI Advice', icon: '🤖' },
  { id: 'alerts', label: 'Live Alerts', icon: '🔔' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function Sidebar({ page, setPage, open, onClose, onLogout }) {
  const go = (id) => { setPage(id); onClose(); };
  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand"><span className="brand-mark">₹</span> SpendWise</div>
        <nav>
          {ITEMS.map((i) => (
            <button key={i.id} className={`nav-item ${page === i.id ? 'active' : ''}`} onClick={() => go(i.id)}>
              <span>{i.icon}</span> {i.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <button className="nav-item" onClick={onLogout}><span>🚪</span> Log out</button>
        </div>
      </aside>
    </>
  );
}
