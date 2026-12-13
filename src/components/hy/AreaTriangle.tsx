import { useEffect, useRef } from "react";

interface AreaTriangleProps {
  /** [apex, inline-start corner, inline-end corner] — e.g. IP, defamation, internet. */
  labels: [string, string, string];
  rtl?: boolean;
  /** Follow the pointer with a gentle tilt (desktop, motion allowed). */
  interactive?: boolean;
  className?: string;
}

/* Geometry — viewBox 400×400. The apex sits top-centre; the two base corners
   are physical left/right, mapped to inline start/end by `rtl`. */
const APEX = [200, 66];
const LEFT = [38, 346];
const RIGHT = [362, 346];
const CENTRE = [200, 252.7];
const INRADIUS = 93;

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Closed triangle path with softened corners; starts at the first point. */
const roundedPath = (pts: number[][], r: number) => {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const l1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]);
    const l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const a = [r1(p1[0] + ((p0[0] - p1[0]) / l1) * r), r1(p1[1] + ((p0[1] - p1[1]) / l1) * r)];
    const b = [r1(p1[0] + ((p2[0] - p1[0]) / l2) * r), r1(p1[1] + ((p2[1] - p1[1]) / l2) * r)];
    d += `${i === 0 ? "M" : "L"}${a[0]} ${a[1]} Q${p1[0]} ${p1[1]} ${b[0]} ${b[1]} `;
  }
  return `${d}Z`;
};

const AreaTriangle = ({ labels, rtl = false, interactive = false, className = "" }: AreaTriangleProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // Reading order: apex, then inline-start corner, then inline-end corner.
  const start = rtl ? RIGHT : LEFT;
  const end = rtl ? LEFT : RIGHT;
  const outline = roundedPath([APEX, start, end], 14);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    // Intro: let the layers separate once, after first paint.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-ready", "")));

    // Pause every loop while off-screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.removeAttribute("data-paused");
      else el.setAttribute("data-paused", "");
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
          el.style.setProperty("--tilt-x", `${(-ny * 8).toFixed(2)}deg`);
          el.style.setProperty("--tilt-y", `${(nx * 10).toFixed(2)}deg`);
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

  // Physical placement of each label; the comet reaches them in reading order.
  const at = ([x, y]: number[]) => ({ left: `${x / 4}%`, top: `${y / 4}%` });
  const chips = [
    { label: labels[0], pos: at(APEX), cls: "is-apex" },
    { label: labels[1], pos: at(start), cls: rtl ? "is-right" : "is-left" },
    { label: labels[2], pos: at(end), cls: rtl ? "is-left" : "is-right" },
  ];

  return (
    <div ref={ref} className={`tri ${className}`}>
      <div className="folio-glow" aria-hidden="true" />
      <div className="folio-shadow tri-shadow" aria-hidden="true" />
      <div className="tri-float">
        <div className="tri-rig">
          {/* Back layer: dot grid */}
          <div className="tri-layer" style={{ ["--z" as string]: "-72px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <pattern id="tri-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="8" cy="8" r="1" fill="rgba(237,234,228,0.28)" />
                </pattern>
                <clipPath id="tri-clip-back">
                  <path d={outline} />
                </clipPath>
              </defs>
              <path d={outline} fill="rgba(14,15,18,0.92)" stroke="rgba(255,255,255,0.1)" />
              <rect width="400" height="400" fill="url(#tri-dots)" clipPath="url(#tri-clip-back)" />
            </svg>
          </div>

          {/* Middle layer: lines of legal text */}
          <div className="tri-layer" style={{ ["--z" as string]: "-36px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <linearGradient id="tri-mid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
                  <stop offset="0.6" stopColor="#fff" stopOpacity="0.01" />
                </linearGradient>
                <clipPath id="tri-clip-mid">
                  <path d={outline} />
                </clipPath>
              </defs>
              <path d={outline} fill="rgba(22,24,28,0.4)" />
              <path d={outline} fill="url(#tri-mid)" stroke="rgba(255,255,255,0.14)" />
              <g clipPath="url(#tri-clip-mid)" fill="rgba(237,234,228,0.16)">
                {Array.from({ length: 11 }).map((_, i) => (
                  <rect key={i} x={56} y={136 + i * 19} width={i % 3 === 2 ? 190 : 288} height="3.5" rx="1.75" />
                ))}
              </g>
            </svg>
          </div>

          {/* Front layer: glass, structure, signal */}
          <div className="tri-layer is-front" style={{ ["--z" as string]: "0px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <linearGradient id="tri-glass" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                  <stop offset="0.45" stopColor="#fff" stopOpacity="0.03" />
                  <stop offset="1" stopColor="#D2EF5F" stopOpacity="0.07" />
                </linearGradient>
                <linearGradient id="tri-edge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="hsl(var(--signal))" />
                  <stop offset="0.3" stopColor="hsl(var(--signal))" stopOpacity="0" />
                  <stop offset="0.72" stopColor="hsl(var(--signal))" stopOpacity="0" />
                  <stop offset="1" stopColor="hsl(var(--signal))" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <path d={outline} fill="rgba(30,32,36,0.3)" />
              <path d={outline} fill="url(#tri-glass)" stroke="rgba(255,255,255,0.26)" />
              <path d={outline} stroke="url(#tri-edge)" strokeWidth="1.2" />

              {/* Structure: spokes and inscribed circles */}
              <g stroke="rgba(237,234,228,0.2)" strokeWidth="1">
                {[APEX, LEFT, RIGHT].map(([x, y]) => (
                  <line key={`${x}-${y}`} x1={x} y1={y} x2={CENTRE[0]} y2={CENTRE[1]} />
                ))}
              </g>
              <circle cx={CENTRE[0]} cy={CENTRE[1]} r={INRADIUS} stroke="rgba(237,234,228,0.3)" />
              <circle cx={CENTRE[0]} cy={CENTRE[1]} r={INRADIUS - 24} stroke="rgba(237,234,228,0.18)" strokeDasharray="2 6" />

              {/* Core */}
              <circle className="tri-core" cx={CENTRE[0]} cy={CENTRE[1]} r="13" stroke="hsl(var(--signal))" strokeOpacity="0.5" />
              <circle cx={CENTRE[0]} cy={CENTRE[1]} r="5" fill="hsl(var(--signal))" />

              {/* Comet travelling the edges in reading order */}
              <path
                className="tri-comet"
                d={outline}
                pathLength={100}
                stroke="hsl(var(--signal))"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="5 95"
              />

              {/* Corners */}
              {[APEX, start, end].map(([x, y], i) => (
                <g key={`${x}-${y}`}>
                  <circle className="tri-node" style={{ ["--n" as string]: i }} cx={x} cy={y} r="11" stroke="hsl(var(--signal))" />
                  <circle cx={x} cy={y} r="4.5" fill="rgba(11,12,14,0.95)" stroke="rgba(237,234,228,0.6)" />
                </g>
              ))}
            </svg>
          </div>

          {/* Labels */}
          {chips.map((c, i) => (
            <span key={c.label} className={`tri-chip ${c.cls}`} style={{ ...c.pos, ["--n" as string]: i }}>
              <span className="tri-chip-inner">
                <b>{`0${i + 1}`}</b>
                {c.label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AreaTriangle;
