import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Typographic lockup: the HY monogram (with the Signal Lime node that also
 * marks the Folio) + the firm name. The raster logo remains in /public for
 * structured data and social previews.
 */
const Wordmark = ({ size = "md", className = "" }: { size?: "md" | "lg"; className?: string }) => {
  const { lang } = useLanguage();
  const isHe = lang === "he";
  const big = size === "lg";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className="relative inline-block leading-none text-foreground"
        style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: big ? "2.6rem" : "1.7rem", letterSpacing: "0.02em" }}
        dir="ltr"
        aria-hidden="true"
      >
        HY
        <span
          className="absolute rounded-full bg-signal"
          style={{ width: big ? 7 : 5, height: big ? 7 : 5, top: big ? 4 : 3, insetInlineEnd: big ? -8 : -6 }}
        />
      </span>
      <span className="h-7 w-px bg-foreground/20" aria-hidden="true" />
      <span className="flex flex-col leading-tight">
        {isHe ? (
          <>
            <span className="text-[0.95rem] font-medium text-foreground">הדר יצקן</span>
            <span className="text-[0.72rem] text-muted-foreground">משרד עורכי דין</span>
          </>
        ) : (
          <>
            <span className="text-[0.95rem] font-medium text-foreground tracking-[0.02em]">HY Law Offices</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">Hadar Yatzkan</span>
          </>
        )}
      </span>
    </span>
  );
};

export default Wordmark;
