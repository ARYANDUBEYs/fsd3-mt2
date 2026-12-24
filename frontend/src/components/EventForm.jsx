import { useState } from 'react'
import { createEvent } from '../services/event.service.js'

const initialForm = {
  title: '',
  description: '',
  category: 'Workshop',
  venue: '',
  eventDate: '',
  maxParticipants: '',
}

function EventForm({ onCreated }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await createEvent({ ...form, maxParticipants: Number(form.maxParticipants) })
      setForm(initialForm)
      onCreated()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <div><h2>Add an event</h2><p>Share something happening on campus</p></div>
      </div>
      <div className="card-body">
        {error && <div className="notice error" role="alert">{error}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Event title</label>
            <input id="title" name="title" value={form.title} onChange={updateField} required maxLength="100" placeholder="e.g. Design Thinking Workshop" />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={updateField} required placeholder="What should participants know?" />
          </div>
          <div className="field">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={updateField} required>
              {['Workshop', 'Seminar', 'Hackathon', 'Competition'].map((category) => <option key={category}>{category}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="venue">Venue</label>
            <input id="venue" name="venue" value={form.venue} onChange={updateField} required placeholder="e.g. Innovation Lab" />
          </div>
          <div className="form-two">
            <div className="field">
              <label htmlFor="eventDate">Date and time</label>
              <input id="eventDate" name="eventDate" type="datetime-local" value={form.eventDate} onChange={updateField} required />
            </div>
            <div className="field">
              <label htmlFor="maxParticipants">Capacity</label>
              <input id="maxParticipants" name="maxParticipants" type="number" min="1" value={form.maxParticipants} onChange={updateField} required placeholder="100" />
            </div>
          </div>
          <button className="primary-button full-button" type="submit" disabled={saving}>{saving ? 'Adding event…' : '＋ Add event'}</button>
        </form>
      </div>
    </section>
  )
}

export default EventForm
