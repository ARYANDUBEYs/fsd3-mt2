import { useCallback, useEffect, useState } from 'react'
import RegistrationForm from '../components/RegistrationForm.jsx'
import { getEvents } from '../services/event.service.js'
import { getRegistrations } from '../services/registration.service.js'

function Registrations() {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()])
      setEvents(eventData)
      setRegistrations(registrationData)
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    Promise.all([getEvents(), getRegistrations()])
      .then(([eventData, registrationData]) => {
        if (active) {
          setEvents(eventData)
          setRegistrations(registrationData)
        }
      })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">Join the community</p><h1>Registrations</h1><p className="page-subtitle">Enroll students and see which events they’re attending.</p></div></div>
      {error && <div className="notice error" role="alert">{error}</div>}
      <div className="content-grid">
        <section className="card">
          <div className="card-header"><div><h2>Registered students</h2><p>{registrations.length} total registrations</p></div></div>
          {loading ? <div className="loading-state">Loading registrations…</div> : registrations.length === 0 ? <div className="empty-state"><div className="empty-icon">♙</div>No students registered yet.</div> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Student</th><th>Roll number</th><th>Event</th><th>Department</th></tr></thead>
                <tbody>{registrations.map((registration) => (
                  <tr key={registration._id}>
                    <td><strong>{registration.studentName}</strong><br />{registration.email}</td>
                    <td>{registration.rollNumber}</td>
                    <td>{registration.eventId ? <><strong>{registration.eventId.title}</strong><br />{registration.eventId.category}</> : 'Event deleted'}</td>
                    <td>{registration.department}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>
        <RegistrationForm events={events} onRegistered={loadData} />
      </div>
    </>
  )
}

export default Registrations
