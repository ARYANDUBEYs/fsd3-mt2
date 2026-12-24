import { useEffect, useState } from 'react'
import { getEvents } from '../services/event.service.js'
import { getRegistrations } from '../services/registration.service.js'

function Dashboard() {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()])
        setEvents(eventData)
        setRegistrations(registrationData)
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }
    loadDashboard()
  }, [])

  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">Campus overview</p><h1>Dashboard</h1><p className="page-subtitle">A snapshot of events and student participation.</p></div>
      </div>
      {error && <div className="notice error" role="alert">{error} Check that the backend and MongoDB are running.</div>}
      <div className="stats-grid">
        <section className="card stat-card"><div className="stat-icon">✦</div><div><p className="stat-value">{loading ? '—' : events.length}</p><p className="stat-label">Total events</p></div></section>
        <section className="card stat-card"><div className="stat-icon green">♙</div><div><p className="stat-value">{loading ? '—' : registrations.length}</p><p className="stat-label">Student registrations</p></div></section>
      </div>
      <section className="card">
        <div className="card-header"><div><h2>Upcoming events</h2><p>Latest events in your campus calendar</p></div></div>
        <div className="card-body">
          {loading ? <div className="loading-state">Loading dashboard…</div> : events.length === 0 ? <div className="empty-state"><div className="empty-icon">✦</div>No events to show yet.</div> : (
            <div className="event-stack">
              {[...events].sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate)).slice(0, 4).map((event) => (
                <div className="event-row" key={event._id}><div><p className="event-title">{event.title}</p><p className="event-meta">{new Date(event.eventDate).toLocaleString()} · {event.venue}</p></div><span className="pill">{event.category}</span></div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Dashboard
