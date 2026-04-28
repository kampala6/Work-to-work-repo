export function HeroSection({ waveBars, onRegister, onBrowse }) {
  return (
    <div className="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-glow2" />
      <div className="hero-label">The DJ Discovery Platform</div>
      <h1>DROP<br /><em>THE</em><br />BEAT</h1>
      <p className="hero-sub">Discover world-class DJs. Book them for your event. Watch them work. Read the reviews. All in one place.</p>
      <div className="hero-ctas">
        <button type="button" className="btn-primary" onClick={onRegister}>Register as DJ</button>
        <button type="button" className="btn-ghost" onClick={onBrowse}>Browse DJs</button>
      </div>
      <div className="waveform" id="heroWave">
        {waveBars.map((bar) => (
          <span
            key={bar.id}
            style={{ '--h': `${bar.height}px`, '--d': `${bar.duration}s`, animationDelay: `${bar.delay}s` }}
          />
        ))}
      </div>
    </div>
  );
}


