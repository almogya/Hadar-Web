/**
 * "On the map" mark: a dotted map tile with a pulsing Signal Lime pin on the
 * office (Givatayim). Decorative; theme-aware through the colour tokens.
 */
const MapMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 220 160" fill="none" className={className} aria-hidden="true">
    <defs>
      <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="5" cy="5" r="0.9" fill="hsl(var(--foreground) / 0.22)" />
      </pattern>
      <clipPath id="map-clip">
        <rect x="1" y="1" width="218" height="158" rx="18" />
      </clipPath>
    </defs>
    <rect x="1" y="1" width="218" height="158" rx="18" fill="url(#map-dots)" stroke="hsl(var(--foreground) / 0.14)" />
    <g clipPath="url(#map-clip)" stroke="hsl(var(--foreground) / 0.16)" strokeWidth="1.2">
      <path d="M-10 118 C 40 96, 70 104, 110 78 S 180 40, 230 52" />
      <path d="M30 -10 C 46 40, 84 58, 110 78 S 150 130, 140 170" />
      <path d="M-10 40 C 30 52, 60 30, 96 36" strokeDasharray="2 5" />
    </g>
    <circle className="map-ping" cx="110" cy="78" r="6" stroke="hsl(var(--signal))" strokeWidth="1.5" />
    <circle className="map-ping is-late" cx="110" cy="78" r="6" stroke="hsl(var(--signal))" strokeWidth="1.5" />
    <circle cx="110" cy="78" r="6.5" fill="hsl(var(--signal))" />
    <circle cx="110" cy="78" r="2.2" fill="#0B0C0E" />
    <text x="16" y="146" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.06em" fill="hsl(var(--foreground) / 0.5)" direction="ltr">
      32.07°N · 34.81°E
    </text>
  </svg>
);

export default MapMark;
