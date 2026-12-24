import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Events from './pages/Events.jsx'
import Registrations from './pages/Registrations.jsx'

const pages = {
  dashboard: Dashboard,
  events: Events,
  registrations: Registrations,
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const Page = pages[activePage]

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main className="page-container">
        <Page />
      </main>
      <footer className="site-footer">
        <span>Campus Event Registration System</span>
        <span>Name: Your Name &nbsp;|&nbsp; Roll No: Your Roll Number</span>
      </footer>
    </div>
  )
}

export default App
