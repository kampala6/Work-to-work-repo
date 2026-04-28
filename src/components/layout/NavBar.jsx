export function NavBar({ onBook }) {
  return (
    <nav>
      <div className="logo">
        <div className="logo-dot" />
        DEC<span>I</span>BEL
      </div>
      <ul>
        <li><a href="#djs">DJs</a></li>
        <li><a href="#videos">Videos</a></li>
        <li><a href="#events">Events</a></li>
        <li><a href="#reviews">Reviews</a></li>
      </ul>
      <button type="button" className="nav-cta" onClick={() => onBook('')}>Book a DJ</button>
    </nav>
  );
}


