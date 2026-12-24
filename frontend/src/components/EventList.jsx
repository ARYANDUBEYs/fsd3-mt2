function EventList({ events, loading, onDelete }) {
  return (
    <section className="card">
      <div className="card-header">
        <div><h2>Campus events</h2><p>{events.length} {events.length === 1 ? 'event' : 'events'} in the system</p></div>
      </div>
      <div className="card-body">
        {loading ? <div className="loading-state">Loading events…</div> : events.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">✦</div>No events yet. Add the first campus event.</div>
        ) : (
          <div className="event-stack">
            {events.map((event) => (
              <article className="event-row" key={event._id}>
                <div>
                  <p className="event-title">{event.title}</p>
                  <p className="event-meta">{new Date(event.eventDate).toLocaleString()} · {event.venue}</p>
                  <p className="event-meta">{event.maxParticipants} seats · {event.description}</p>
                </div>
                <div style={{ display: 'grid', justifyItems: 'end', gap: 10 }}>
                  <span className="pill">{event.category}</span>
                  <button className="danger-button" type="button" onClick={() => onDelete(event._id)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default EventList
