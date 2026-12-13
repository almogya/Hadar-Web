import { useEffect } from "react";

declare global {
  interface Window {
    __hyReveal?: boolean;
  }
}

/**
 * Scroll-triggered reveals for every element carrying `data-reveal`.
 * Elements are hidden by CSS only while `html.motion-ok` is present (set before
 * first paint, never when prefers-reduced-motion is on). Revealed elements get a
 * `data-in` attribute — an attribute React does not manage, so a re-render can
 * never hide them again. Re-scans whenever `key` changes (route changes).
 */
export function useReveal(key: string) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.__hyReveal = true;
    const root = document.documentElement;
    if (!root.classList.contains("motion-ok") || !("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.setAttribute("data-in", ""));
      return;
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.setAttribute("data-in", "");
            io.unobserve(el);
            // Hand transitions back to the component once the reveal has played.
            const d = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
            timers.push(window.setTimeout(() => el.setAttribute("data-done", ""), 1000 + d * 90));
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    };
    scan();

    // Content that mounts later (tabs, filters, accordions) is picked up too.
    let pending = false;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [key]);
}
