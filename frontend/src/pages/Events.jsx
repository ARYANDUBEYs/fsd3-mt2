import { useCallback, useEffect, useState } from 'react'
import EventForm from '../components/EventForm.jsx'
import EventList from '../components/EventList.jsx'
import { deleteEvent, getEvents } from '../services/event.service.js'

function Events() {
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadEvents = useCallback(async () => {
    try {
      const eventData = await getEvents()
      setEvents(eventData)
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    getEvents()
      .then((eventData) => { if (active) setEvents(eventData) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this event?')) return
    setError('')
    try {
      await deleteEvent(id)
      await loadEvents()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">Make it happen</p><h1>Manage events</h1><p className="page-subtitle">Create and manage what’s happening on campus.</p></div></div>
      {error && <div className="notice error" role="alert">{error}</div>}
      <div className="content-grid">
        <EventList events={events} loading={loading} onDelete={handleDelete} />
        <EventForm onCreated={loadEvents} />
      </div>
    </>
  )
}

export default Events
