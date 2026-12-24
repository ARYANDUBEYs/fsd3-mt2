const navigation = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'events', label: 'Manage Events' },
  { id: 'registrations', label: 'Registrations' },
]

function Navbar({ activePage, onNavigate }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate('dashboard') }}>
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>Campus Connect<small>EVENTS &amp; COMMUNITY</small></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              className={`nav-link${activePage === item.id ? ' active' : ''}`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
