import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label={lang === "he" ? "חזרה לראש העמוד" : "Back to top"}
      className="nav-capsule hidden md:flex fixed bottom-24 end-7 z-[70] w-11 h-11 rounded-full items-center justify-center text-foreground hover:-translate-y-0.5 transition-transform"
    >
      <ArrowUp size={17} strokeWidth={1.6} />
    </button>
  );
};

export default ScrollToTop;
