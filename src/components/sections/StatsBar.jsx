import { useEffect, useRef, useState } from 'react';

const STATS = [
  { label: 'DJs Registered', target: 847 },
  { label: 'Mixes Uploaded', target: 2340 },
  { label: 'Events This Month', target: 94 },
  { label: 'Bookings Made', target: 12500 },
];

export function StatsBar() {
  const [values, setValues] = useState(STATS.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current || hasAnimated) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || hasAnimated) return;
        setHasAnimated(true);
      });
    }, { threshold: 0.3 });

    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return undefined;

    const duration = 2000;
    const interval = 16;
    const steps = duration / interval;
    let frame = 0;

    const timer = setInterval(() => {
      frame += 1;
      setValues(STATS.map((stat) => Math.min(stat.target, Math.floor((stat.target / steps) * frame))));
      if (frame >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  return (
    <div className="stats-bar" ref={rootRef}>
      {STATS.map((stat, index) => (
        <div key={stat.label}>
          <div className="stat-num">{values[index].toLocaleString()}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}


