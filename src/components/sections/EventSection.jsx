export function EventSection({ events }) {
  return (
    <div id="events">
      <div className="section-label">Upcoming</div>
      <div className="section-title">Events &amp; Gigs</div>
      <div className="events-list">
        {events.map((eventItem) => (
          <div className="event-row" key={`${eventItem.name}-${eventItem.day}`}>
            <div className="event-date">
              <div className="event-day">{eventItem.day}</div>
              <div className="event-month">{eventItem.month}</div>
            </div>
            <div>
              <div className="event-name">{eventItem.name}</div>
              <div className="event-venue">{eventItem.venue}</div>
            </div>
            <div className="event-djs">{eventItem.djs.map((dj) => <span className="event-dj-chip" key={`${eventItem.name}-${dj}`}>{dj}</span>)}</div>
            <div className="event-price">{eventItem.price}<small>per person</small></div>
            <button type="button" className="btn-sm primary">Get Tickets</button>
          </div>
        ))}
      </div>
    </div>
  );
}


