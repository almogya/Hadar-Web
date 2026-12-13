import { ReactNode, useEffect, useRef } from "react";

interface FolioProps {
  /** Mark drawn on the top (lit) sheet. Defaults to the HY monogram. */
  mark?: ReactNode;
  /** Small mono captions floating around the object (hero only). */
  tags?: { idx: string; label: string }[];
  compact?: boolean;
  /** Follow the pointer with a gentle tilt (desktop, motion allowed). */
  interactive?: boolean;
  className?: string;
}

/* Etchings on each sheet — viewBox 300×400 */
const DotGrid = () => (
  <svg viewBox="0 0 300 400" aria-hidden="true">
    <defs>
      <pattern id="folio-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.5" />
      </pattern>
    </defs>
    <rect width="300" height="400" fill="url(#folio-dots)" />
  </svg>
);

const Network = () => (
  <svg viewBox="0 0 300 400" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <g opacity="0.55">
      <path d="M48 72 150 120 252 64M150 120 96 232 196 284 252 196 150 120M96 232 52 330M196 284 238 352M252 196 150 120" />
    </g>
    {[
      [48, 72],
      [252, 64],
      [96, 232],
      [196, 284],
      [252, 196],
      [52, 330],
      [238, 352],
    ].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="rgba(11,12,14,0.9)" />
    ))}
    <circle cx="150" cy="120" r="5" fill="hsl(var(--signal))" stroke="none" />
  </svg>
);

const Document = () => (
  <svg viewBox="0 0 300 400" fill="currentColor" aria-hidden="true">
    <rect x="36" y="44" width="120" height="8" rx="4" opacity="0.7" />
    <rect x="36" y="64" width="76" height="5" rx="2.5" opacity="0.35" />
    {Array.from({ length: 11 }).map((_, i) => (
      <rect key={i} x="36" y={104 + i * 20} width={i % 4 === 3 ? 150 : 228} height="4" rx="2" opacity="0.28" />
    ))}
    <text x="36" y="356" fontFamily="'Instrument Serif', serif" fontSize="40" opacity="0.6">§</text>
    <rect x="72" y="342" width="60" height="4" rx="2" opacity="0.3" />
  </svg>
);

const Monogram = () => (
  <svg viewBox="0 0 300 400" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1" opacity="0.7">
      <path d="M24 44V24h20M256 24h20v20M276 356v20h-20M44 376H24v-20" />
    </g>
    <circle cx="150" cy="200" r="86" stroke="currentColor" strokeOpacity="0.35" />
    <circle cx="150" cy="200" r="104" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="2 6" />
    <text
      x="150"
      y="228"
      textAnchor="middle"
      fontFamily="'Instrument Serif', Georgia, serif"
      fontSize="92"
      fill="rgba(237,234,228,0.92)"
      letterSpacing="2"
    >
      HY
    </text>
    <circle cx="211" cy="139" r="5" fill="hsl(var(--signal))" />
  </svg>
);

const Folio = ({ mark, tags, compact = false, interactive = false, className = "" }: FolioProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    // Intro: let the sheets separate once, after first paint.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-ready", "")));

    // Pause the idle float while off-screen.
    const io = new IntersectionObserver(([entry]) => {
      const float = el.querySelector<HTMLElement>(".folio-float");
      const shadow = el.querySelector<HTMLElement>(".folio-shadow");
      if (float) float.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      if (shadow) shadow.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
    });
    io.observe(el);

    let cleanupPointer = () => {};
    const allowTilt =
      interactive &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (allowTilt) {
      let frame = 0;
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          el.style.setProperty("--tilt-x", `${(-ny * 7).toFixed(2)}deg`);
          el.style.setProperty("--tilt-y", `${(nx * 9).toFixed(2)}deg`);
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanupPointer = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onMove);
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      cleanupPointer();
    };
  }, [interactive]);

  const sheets: { content: ReactNode; cls?: string }[] = [
    { content: <DotGrid />, cls: "is-base" },
    { content: <Network /> },
    { content: <Document /> },
    {
      content: mark ? <div className="absolute inset-0 grid place-items-center text-[rgba(237,234,228,0.9)]">{mark}</div> : <Monogram />,
      cls: "is-top",
    },
  ];

  return (
    <div ref={ref} className={`folio ${compact ? "is-compact" : ""} ${className}`} aria-hidden="true">
      <div className="folio-glow" />
      <div className="folio-shadow" />
      <div className="folio-float">
        <div className="folio-rig">
          {sheets.map((s, i) => (
            <div key={i} className={`folio-sheet ${s.cls ?? ""}`} style={{ ["--i" as string]: i }}>
              {s.content}
            </div>
          ))}
        </div>
      </div>
      {tags?.map((t, i) => (
        <span
          key={t.idx}
          className="folio-tag hidden md:flex"
          style={
            i === 0
              ? { top: "12%", insetInlineStart: "4%" }
              : i === 1
                ? { top: "46%", insetInlineEnd: "-2%" }
                : { bottom: "14%", insetInlineStart: "10%" }
          }
        >
          <b>{t.idx}</b>
          {t.label}
        </span>
      ))}
    </div>
  );
};

export default Folio;
