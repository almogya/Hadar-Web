import { METHOD, pick, type Lang } from "@/lib/positioning";

/**
 * The brand's signature: two lines running side by side.
 * Dashed accent line = the platform track. Solid line = the legal track.
 */
export const TrackMark = ({ kind, className = "" }: { kind: "platform" | "legal"; className?: string }) => (
  <span
    aria-hidden="true"
    className={`inline-block w-8 shrink-0 align-middle ${kind === "platform" ? "border-t-2 border-dashed border-accent" : "h-0.5 bg-foreground/80"} ${className}`}
  />
);

/** The four-step, two-track method as a table that collapses to cards on mobile. */
const TwoTrack = ({ lang, className = "" }: { lang: Lang; className?: string }) => {
  const platform = pick(METHOD.tracks.platform, lang);
  const legal = pick(METHOD.tracks.legal, lang);

  return (
    <div className={`panel overflow-hidden ${className}`}>
      {/* Column heads (md+) */}
      <div className="hidden md:grid grid-cols-[9rem_1fr_1fr] gap-x-8 border-b border-border px-8 py-5 text-[0.8rem]">
        <span className="font-mono uppercase tracking-[0.14em] text-muted-foreground">{lang === "he" ? "שלב" : "Step"}</span>
        <span className="flex items-center gap-3 text-foreground">
          <TrackMark kind="platform" />
          {platform}
        </span>
        <span className="flex items-center gap-3 text-foreground">
          <TrackMark kind="legal" />
          {legal}
        </span>
      </div>

      <ol>
        {METHOD.steps.map((s, i) => (
          <li
            key={s.name.en}
            className="grid gap-y-4 border-b border-border px-6 py-6 last:border-b-0 md:grid-cols-[9rem_1fr_1fr] md:gap-x-8 md:px-8"
            data-reveal="fade"
            style={{ ["--d" as string]: i }}
          >
            <p className="flex items-baseline gap-3">
              <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[1.35rem] leading-none text-foreground">{pick(s.name, lang)}</span>
            </p>
            <p className="text-[0.92rem] leading-relaxed text-muted-foreground">
              <span className="md:hidden mb-1.5 flex items-center gap-2 text-[0.75rem] text-foreground">
                <TrackMark kind="platform" className="w-5" />
                {platform}
              </span>
              {pick(s.platform, lang)}
            </p>
            <p className="text-[0.92rem] leading-relaxed text-muted-foreground">
              <span className="md:hidden mb-1.5 flex items-center gap-2 text-[0.75rem] text-foreground">
                <TrackMark kind="legal" className="w-5" />
                {legal}
              </span>
              {pick(s.legal, lang)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TwoTrack;
