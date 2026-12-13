import { CSSProperties, useEffect, useRef } from "react";

interface AreaOrbitProps {
  /** [top, inline-start, inline-end] — e.g. IP, defamation, internet. */
  labels: [string, string, string];
  rtl?: boolean;
  /** Follow the pointer with a gentle tilt (desktop, motion allowed). */
  interactive?: boolean;
  className?: string;
}

/* Geometry — viewBox 400×400, centred radar scope. Angles in degrees,
   SVG-style (0° = right, clockwise). Every word sits with its nearest edge
   (or corner) the same distance from the centre: one above the scope, two
   below it, each tied to its blip by a vertical leader line. */
const C = 200;
const SCOPE = 122;
const BLIP = 98;
const EDGE = 148; // distance from the centre to each word's nearest point
const LOW = 68; // bearing of the lower words' inner corners
const LEAD = 14; // leaders meet the lower words this far in from the corner

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [r1(C + r * Math.cos(a)), r1(C + r * Math.sin(a))];
};

type Slot = { side: string; anchor: number[]; blip: number[]; leadTo: number[] };

const TOP: Slot = { side: "is-top", anchor: pt(-90, EDGE), blip: pt(-90, BLIP), leadTo: pt(-90, EDGE) };
const lower = (s: 1 | -1): Slot => {
  const [cx, cy] = pt(s === 1 ? LOW : 180 - LOW, EDGE);
  const lx = r1(cx + s * LEAD);
  return {
    side: s === 1 ? "is-right" : "is-left",
    anchor: [cx, cy],
    blip: [lx, r1(C + Math.sqrt(BLIP ** 2 - (lx - C) ** 2))],
    leadTo: [lx, cy],
  };
};

/** Bearing from the top, clockwise, in degrees. */
const bearing = ([x, y]: number[]) => ((Math.atan2(x - C, C - y) * 180) / Math.PI + 360) % 360;

const AreaOrbit = ({ labels, rtl = false, interactive = false, className = "" }: AreaOrbitProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // Reading order: top, then inline-start, then inline-end. The sweep turns
  // clockwise in Hebrew (top → right → left), anticlockwise in English, so
  // it always reaches the words in reading order. --at is the moment in each
  // turn (0–1) when the beam crosses a word's blip.
  const slots = rtl ? [TOP, lower(1), lower(-1)] : [TOP, lower(-1), lower(1)];
  const at = (b: number[]) => (((rtl ? bearing(b) : 360 - bearing(b)) % 360) / 360).toFixed(3);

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


  return (
    <div ref={ref} className={`orb ${className}`} style={{ ["--dir" as string]: rtl ? 1 : -1 } as CSSProperties}>
      <div className="folio-glow" aria-hidden="true" />
      <div className="folio-shadow orb-shadow" aria-hidden="true" />
      <div className="orb-float">
        <div className="orb-rig">
          {/* Back layer: scope face with a dot grid */}
          <div className="orb-layer" style={{ ["--z" as string]: "-64px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <pattern id="orb-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                  <circle cx="7" cy="7" r="1" fill="rgba(237,234,228,0.24)" />
                </pattern>
                <clipPath id="orb-clip-back">
                  <circle cx={C} cy={C} r={SCOPE} />
                </clipPath>
              </defs>
              <circle cx={C} cy={C} r={SCOPE} fill="rgba(12,14,13,0.94)" stroke="rgba(255,255,255,0.1)" />
              <rect width="400" height="400" fill="url(#orb-dots)" clipPath="url(#orb-clip-back)" />
            </svg>
          </div>

          {/* Middle layer: range rings and crosshair */}
          <div className="orb-layer" style={{ ["--z" as string]: "-32px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <g stroke="hsl(var(--signal) / 0.16)">
                <circle cx={C} cy={C} r={92} />
                <circle cx={C} cy={C} r={62} />
                <circle cx={C} cy={C} r={32} />
              </g>
              <g stroke="rgba(237,234,228,0.14)" strokeDasharray="2 5">
                <line x1={C - SCOPE} y1={C} x2={C + SCOPE} y2={C} />
                <line x1={C} y1={C - SCOPE} x2={C} y2={C + SCOPE} />
              </g>
            </svg>
          </div>

          {/* Front layer: glass rim and ticks, the sweep, then blips */}
          <div className="orb-layer is-front" style={{ ["--z" as string]: "0px" }} aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <linearGradient id="orb-glass" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
                  <stop offset="0.45" stopColor="#fff" stopOpacity="0.02" />
                  <stop offset="1" stopColor="#D2EF5F" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <circle cx={C} cy={C} r={SCOPE} fill="url(#orb-glass)" stroke="rgba(255,255,255,0.26)" />
              <circle cx={C} cy={C} r={SCOPE + 8} stroke="rgba(237,234,228,0.12)" />
              {/* Bearing ticks: every 10°, longer every 30° */}
              <g stroke="rgba(237,234,228,0.3)">
                {Array.from({ length: 36 }).map((_, k) => {
                  const [x1, y1] = pt(k * 10, SCOPE - (k % 3 === 0 ? 9 : 4));
                  const [x2, y2] = pt(k * 10, SCOPE);
                  return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} />;
                })}
              </g>
              {/* Leaders from each blip out to its word */}
              <g stroke="rgba(237,234,228,0.26)" strokeDasharray="2 5">
                {slots.map(({ side, blip: [bx, by], leadTo: [x2, y2] }) => (
                  <line key={side} x1={bx} y1={r1(by + Math.sign(y2 - by) * 8)} x2={x2} y2={y2} />
                ))}
              </g>
            </svg>

            {/* The sweep: a rotating beam with a fading trail */}
            <div className="orb-sweep-clip">
              <div className="orb-sweep" />
            </div>

            <svg viewBox="0 0 400 400" fill="none">
              {slots.map(({ side, blip }) => {
                const [x, y] = blip;
                return (
                  <g key={side} style={{ ["--at" as string]: at(blip) }}>
                    <circle className="orb-ping" cx={x} cy={y} r="5" stroke="hsl(var(--signal))" strokeWidth="1.5" />
                    <circle className="orb-blip" cx={x} cy={y} r="5" fill="hsl(var(--signal))" />
                  </g>
                );
              })}
              <circle className="orb-core" cx={C} cy={C} r="11" stroke="hsl(var(--signal))" strokeOpacity="0.5" />
              <circle cx={C} cy={C} r="4.5" fill="hsl(var(--signal))" />
            </svg>
          </div>

          {/* Words */}
          {slots.map(({ side, anchor: [x, y], blip }, i) => {
            return (
              <span key={side} className={`orb-chip ${side}`} style={{ left: `${x / 4}%`, top: `${y / 4}%`, ["--n" as string]: i, ["--at" as string]: at(blip) }}>
                <span className="orb-chip-inner">{labels[i]}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AreaOrbit;
