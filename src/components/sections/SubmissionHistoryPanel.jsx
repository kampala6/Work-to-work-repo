function formatTimestamp(isoDate) {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? '-' : date.toLocaleString();
}

function ProfileSubmissionRow({ entry }) {
  const payload = entry.payload;

  return (
    <div className="history-item">
      <div className="history-head">
        <span className="history-badge">Profile</span>
        <span className="history-time">{formatTimestamp(entry.createdAt)}</span>
      </div>
      <div className="history-title">{payload.stageName} ({payload.realName})</div>
      <div className="history-meta">{payload.city} - {payload.email}</div>
      <div className="history-meta">Genres: {payload.genres.join(', ')}</div>
    </div>
  );
}

function BookingSubmissionRow({ entry }) {
  const payload = entry.payload;

  return (
    <div className="history-item">
      <div className="history-head">
        <span className="history-badge booking">Booking</span>
        <span className="history-time">{formatTimestamp(entry.createdAt)}</span>
      </div>
      <div className="history-title">{payload.eventName}</div>
      <div className="history-meta">{payload.djName} - {payload.eventType}</div>
      <div className="history-meta">{payload.eventDate} - {payload.venue}</div>
    </div>
  );
}

export function SubmissionHistoryPanel({ submissions, onClear }) {
  return (
    <section id="history">
      <div className="section-label">Activity</div>
      <div className="section-title">Submission History</div>

      <div className="history-toolbar">
        <span className="history-count">{submissions.length} saved submissions</span>
        <button type="button" className="btn-sm outline" onClick={onClear} disabled={!submissions.length}>Clear History</button>
      </div>

      {submissions.length === 0 && (
        <div className="history-empty">No submissions yet. Completed bookings and profiles appear here.</div>
      )}

      <div className="history-grid">
        {submissions.map((entry) => (
          entry.type === 'profile'
            ? <ProfileSubmissionRow key={entry.id} entry={entry} />
            : <BookingSubmissionRow key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}


