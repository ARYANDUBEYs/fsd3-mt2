import { useState } from 'react'
import { createRegistration } from '../services/registration.service.js'

const initialForm = { studentName: '', rollNumber: '', email: '', department: '', eventId: '' }

function RegistrationForm({ events, onRegistered }) {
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
      await createRegistration(form)
      setForm(initialForm)
      onRegistered()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <div><h2>Student registration</h2><p>Save a seat at an upcoming event</p></div>
      </div>
      <div className="card-body">
        {error && <div className="notice error" role="alert">{error}</div>}
        {events.length === 0 && <div className="notice error">Create an event before registering a student.</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field"><label htmlFor="studentName">Student name</label><input id="studentName" name="studentName" value={form.studentName} onChange={updateField} required placeholder="Full name" /></div>
          <div className="form-two">
            <div className="field"><label htmlFor="rollNumber">Roll number</label><input id="rollNumber" name="rollNumber" value={form.rollNumber} onChange={updateField} required placeholder="e.g. CSE14-001" /></div>
            <div className="field"><label htmlFor="department">Department</label><input id="department" name="department" value={form.department} onChange={updateField} required placeholder="e.g. CSE" /></div>
          </div>
          <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" value={form.email} onChange={updateField} required placeholder="student@college.edu" /></div>
          <div className="field">
            <label htmlFor="eventId">Select event</label>
            <select id="eventId" name="eventId" value={form.eventId} onChange={updateField} required disabled={events.length === 0}>
              <option value="">Choose an event</option>
              {events.map((event) => <option key={event._id} value={event._id}>{event.title} — {new Date(event.eventDate).toLocaleDateString()}</option>)}
            </select>
          </div>
          <button className="primary-button full-button" type="submit" disabled={saving || events.length === 0}>{saving ? 'Registering…' : 'Register student'}</button>
        </form>
      </div>
    </section>
  )
}

export default RegistrationForm
