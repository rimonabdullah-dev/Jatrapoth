import './RouteLine.css';

// Decorative bus-route drawings from the design.
export function RouteDots({ stops = 1, className = '' }) {
  return (
    <div className={`route-dots ${className}`} aria-hidden="true">
      <span className="route-dots-start" />
      {Array.from({ length: stops }, (_, i) => <span key={i} className="route-dots-stop" />)}
      <span className="route-dots-end" />
    </div>
  );
}

export function RouteMap({ className = '' }) {
  return (
    <svg className={`route-map ${className}`} viewBox="0 0 320 168" aria-hidden="true">
      <path d="M10 156 H92 Q108 156 108 140 V100 Q108 84 124 84 H200 Q216 84 216 68 V28 Q216 12 232 12 H310" />
      <circle className="route-map-start" cx="10" cy="156" r="8" />
      <circle cx="108" cy="118" r="5" />
      <circle cx="164" cy="84" r="5" />
      <circle className="route-map-end" cx="310" cy="12" r="8" />
    </svg>
  );
}
