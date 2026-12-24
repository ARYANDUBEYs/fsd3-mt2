const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'The request could not be completed.')
  return data
}

export const getEvents = () => request('/events')

export const createEvent = (event) => request('/events', {
  method: 'POST',
  body: JSON.stringify(event),
})

export const deleteEvent = (id) => request(`/events/${encodeURIComponent(id)}`, {
  method: 'DELETE',
})
