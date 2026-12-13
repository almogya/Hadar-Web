/**
 * One abstract line-glyph per practice area. Together they form a coherent
 * family (same grid, stroke and accent node) while giving every area its own
 * recognisable mark. No gavels, scales or columns.
 */
type GlyphKey =
  | "intellectual-property"
  | "trademarks"
  | "copyright-digital-content"
  | "technology-internet-law"
  | "ai-and-law"
  | "commercial-litigation"
  | "internet-defamation"
  | "terms-of-use"
  | "accessibility-compliance"
  | "user-blocking"
  | "default";

export const glyphKeyFromLink = (link: string): GlyphKey => {
  const slug = link.replace(/^.*\/practice-areas\//, "").replace(/\/$/, "");
  const known: GlyphKey[] = [
    "intellectual-property",
    "trademarks",
    "copyright-digital-content",
    "technology-internet-law",
    "ai-and-law",
    "commercial-litigation",
    "internet-defamation",
    "terms-of-use",
    "accessibility-compliance",
    "user-blocking",
  ];
  return (known as string[]).includes(slug) ? (slug as GlyphKey) : "default";
};

interface AreaGlyphProps {
  area: string;
  size?: number;
  className?: string;
  /** Draw the accent node (Signal Lime) — off for monochrome contexts. */
  accent?: boolean;
  strokeWidth?: number;
}

const AreaGlyph = ({ area, size = 56, className, accent = true, strokeWidth = 1.25 }: AreaGlyphProps) => {
  const key = glyphKeyFromLink(area);
  const node = accent ? "hsl(var(--accent))" : "currentColor";

  const shapes: Record<GlyphKey, JSX.Element> = {
    // Nested asset — three rotated planes around a core
    "intellectual-property": (
      <>
        <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" />
        <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)" opacity="0.7" />
        <rect x="26" y="26" width="12" height="12" transform="rotate(45 32 32)" opacity="0.45" />
        <circle cx="32" cy="32" r="2.4" fill={node} stroke="none" />
      </>
    ),
    // Registered ring — mark + registry orbit
    trademarks: (
      <>
        <circle cx="32" cy="32" r="20" />
        <circle cx="32" cy="32" r="12" opacity="0.6" />
        <path d="M32 6v6M32 52v6M6 32h6M52 32h6" opacity="0.5" />
        <circle cx="46.1" cy="17.9" r="3" fill={node} stroke="none" />
      </>
    ),
    // Open authorship arc with echoing copies
    "copyright-digital-content": (
      <>
        <path d="M45 19.5A18 18 0 1 0 45 44.5" />
        <path d="M40.5 24.5A11 11 0 1 0 40.5 39.5" opacity="0.6" />
        <path d="M50 22v20" opacity="0.35" strokeDasharray="2 3" />
        <circle cx="45" cy="19.5" r="2.6" fill={node} stroke="none" />
      </>
    ),
    // Network of jurisdictions
    "technology-internet-law": (
      <>
        <path d="M12 20 32 12l20 8M12 20l8 26 24 6M52 20l-8 32M20 46 32 32l12 20M32 12v20M12 20l20 12 20-12" opacity="0.75" />
        <circle cx="12" cy="20" r="2.2" />
        <circle cx="52" cy="20" r="2.2" />
        <circle cx="20" cy="46" r="2.2" />
        <circle cx="44" cy="52" r="2.2" />
        <circle cx="32" cy="12" r="2.2" />
        <circle cx="32" cy="32" r="3" fill={node} stroke="none" />
      </>
    ),
    // Lattice — learned structure
    "ai-and-law": (
      <>
        {[16, 32, 48].map((x) => [16, 32, 48].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />))}
        <path d="M16 16 32 32 48 16M16 48l16-16 16 16M16 32h32M32 16v32" opacity="0.55" />
        <rect x="8" y="8" width="48" height="48" rx="6" opacity="0.35" />
        <circle cx="32" cy="32" r="3.2" fill={node} stroke="none" />
      </>
    ),
    // Two positions facing an axis
    "commercial-litigation": (
      <>
        <path d="M10 16 26 22v26l-16-6z" />
        <path d="M54 16 38 22v26l16-6z" />
        <path d="M32 8v48" strokeDasharray="2 3" opacity="0.6" />
        <circle cx="32" cy="32" r="2.6" fill={node} stroke="none" />
      </>
    ),
    // A statement, interrupted
    "internet-defamation": (
      <>
        <path d="M12 14h40a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H30l-10 9v-9h-8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" />
        <path d="M18 24h28M18 32h16" opacity="0.55" />
        <path d="M40 30l8 8M48 30l-8 8" />
        <circle cx="44" cy="34" r="0" />
        <circle cx="52" cy="14" r="2.6" fill={node} stroke="none" />
      </>
    ),
    // Terms — a document with a folded clause
    "terms-of-use": (
      <>
        <path d="M16 8h24l10 10v38H16z" />
        <path d="M40 8v10h10" opacity="0.6" />
        <path d="M22 26h22M22 33h22M22 40h14" opacity="0.6" />
        <circle cx="22" cy="48" r="2.4" fill={node} stroke="none" />
      </>
    ),
    // Concentric reach
    "accessibility-compliance": (
      <>
        <circle cx="32" cy="32" r="22" opacity="0.45" />
        <circle cx="32" cy="32" r="14" />
        <circle cx="32" cy="32" r="6" opacity="0.7" />
        <path d="M32 6v10M32 48v10M6 32h10M48 32h10" opacity="0.5" />
        <circle cx="32" cy="32" r="2.4" fill={node} stroke="none" />
      </>
    ),
    // Profile frame with a severed edge
    "user-blocking": (
      <>
        <path d="M14 22V14h8M42 14h8v8M50 42v8h-8M22 50h-8v-8" />
        <circle cx="32" cy="27" r="7" />
        <path d="M20 46c2-7 7-10 12-10s10 3 12 10" opacity="0.7" />
        <path d="M12 52 52 12" opacity="0.45" />
        <circle cx="52" cy="12" r="2.6" fill={node} stroke="none" />
      </>
    ),
    default: (
      <>
        <rect x="12" y="12" width="40" height="40" rx="8" opacity="0.5" />
        <path d="M32 18v28M18 32h28" />
        <circle cx="32" cy="32" r="3" fill={node} stroke="none" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {shapes[key]}
    </svg>
  );
};

export default AreaGlyph;
