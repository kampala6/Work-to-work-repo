export function DjSection({ djs, onBook }) {
  return (
    <div id="djs">
      <div className="section-label">Discover</div>
      <div className="section-title">Featured DJs</div>
      <div className="dj-grid">
        {djs.map((dj) => (
          <div className="dj-card" key={dj.name}>
            <div className="dj-photo-placeholder" style={{ color: `${dj.color}33`, fontSize: '7rem' }}>{dj.initials}</div>
            <div className="dj-overlay" />
            <div className="dj-rating">&#9733; {dj.rating}</div>
            <div className="dj-info">
              <div className="dj-genre">{dj.genre}</div>
              <div className="dj-name">{dj.name}</div>
              <div className="dj-location">{dj.location}</div>
              <div className="dj-tags">{dj.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="dj-actions">
                <button type="button" className="btn-sm primary" onClick={() => onBook(dj.name)}>Book</button>
                <button type="button" className="btn-sm outline">Profile</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


