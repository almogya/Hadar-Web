import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Night / Paper switch. Both icons are always rendered and swapped with CSS
 * (`dark:`), so the statically generated HTML matches the client render and
 * hydration never mismatches, whatever theme the init script chose.
 */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const isHe = lang === "he";

  useEffect(() => { setMounted(true); }, []);

  const isDark = mounted
    ? resolvedTheme === "dark"
    : typeof document !== "undefined" && document.documentElement.classList.contains("dark");

  const label = !mounted
    ? (isHe ? "החלפת תצוגה בהירה / כהה" : "Toggle light / dark mode")
    : isDark
      ? (isHe ? "מעבר לתצוגה בהירה" : "Switch to light mode")
      : (isHe ? "מעבר לתצוגה כהה" : "Switch to dark mode");

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
    >
      <Sun size={15} strokeWidth={1.6} className="hidden dark:block" aria-hidden="true" />
      <Moon size={15} strokeWidth={1.6} className="block dark:hidden" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
