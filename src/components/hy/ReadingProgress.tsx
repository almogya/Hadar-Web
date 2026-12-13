import { RefObject, useEffect, useRef } from "react";

/**
 * Hairline reading-progress indicator for long-form pages. Tracks how far the
 * reader is through `target` (defaults to the whole page). Uses a transform on
 * one element, updated once per frame; no React re-renders while scrolling.
 */
const ReadingProgress = ({ target, label }: { target?: RefObject<HTMLElement>; label: string }) => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const node = target?.current;
      let p: number;
      if (node) {
        const r = node.getBoundingClientRect();
        const total = r.height - window.innerHeight * 0.6;
        p = total > 0 ? (-r.top + window.innerHeight * 0.15) / total : 1;
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        p = max > 0 ? window.scrollY / max : 1;
      }
      const clamped = Math.max(0, Math.min(1, p));
      el.style.setProperty("--p", clamped.toFixed(4));
      el.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [target]);

  return (
    <div
      ref={bar}
      className="reading-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    />
  );
};

export default ReadingProgress;
