export function VideoSection({ videos }) {
  return (
    <div id="videos">
      <div className="section-label">Live Sets</div>
      <div className="section-title">Watch Them Work</div>
      <div className="video-grid">
        {videos.map((video) => (
          <div className="video-card" key={video.title}>
            <div className="video-thumb">
              <div className="video-thumb-placeholder">
                <div className="video-bars">
                  {video.bars.map((height, i) => (
                    <span key={`${video.title}-${height}-${i}`} style={{ '--h': `${height}%`, '--d': `${0.4 + i * 0.06}s`, animationDelay: `${i * 0.05}s` }} />
                  ))}
                </div>
              </div>
              <button type="button" className="play-btn" aria-label={`Play ${video.title}`}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="white"><polygon points="5,2 16,9 5,16" /></svg>
              </button>
            </div>
            <div className="video-meta">
              <div className="video-dj">{video.dj}</div>
              <div className="video-title">{video.title}</div>
              <div className="video-stats">
                <span>{video.views} views</span>
                <span>{video.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


