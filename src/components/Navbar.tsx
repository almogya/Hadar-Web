import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ThemeToggle from "./ThemeToggle";
import Wordmark from "./hy/Wordmark";
import DirectionalIcon from "./DirectionalIcon";
import { trackEvent } from "@/lib/analytics";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, t, localePath, switchLang } = useLanguage();
  const location = useLocation();
  const isHe = lang === "he";
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on navigation
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Mobile sheet: lock scroll, move focus, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflowY = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const trigger = menuButton.current;
    return () => {
      document.body.style.overflowY = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const navLinks = [
    { label: t.nav.home, path: "/" },
    { label: t.nav.about, path: "/about" },
    { label: t.nav.practiceAreas, path: "/practice-areas" },
    { label: t.nav.insights, path: "/insights" },
    { label: t.nav.feeCalculator, path: "/fee-calculator" },
  ];

  const isActive = (path: string) => {
    const full = localePath(path);
    if (path === "/") return location.pathname === full || location.pathname === full + "/";
    return location.pathname.startsWith(full);
  };

  const wa = `https://wa.me/972542234726?text=${encodeURIComponent(
    isHe ? "שלום, הגעתי מהאתר. אשמח לבדיקה ראשונית בנושא משפטי." : "Hello, I came from the website. I'd like an initial review of a legal matter.",
  )}`;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pt-3 md:pt-4 pointer-events-none">
        <div className="container">
          <nav
            className="nav-capsule pointer-events-auto flex items-center justify-between gap-4 h-[3.75rem] rounded-full ps-4 pe-2 md:ps-6"
            data-scrolled={scrolled ? "true" : "false"}
            aria-label={isHe ? "ניווט ראשי" : "Main navigation"}
          >
            <Link to={localePath("/")} className="shrink-0 rounded-full" aria-label={isHe ? "הדר יצקן משרד עורכי דין — דף הבית" : "HY Law Offices — Home"}>
              <Wordmark />
            </Link>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <li key={link.path}>
                    <Link
                      to={localePath(link.path)}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex items-center px-3.5 py-2 rounded-full text-[0.875rem] transition-colors duration-200 ${
                        active ? "text-foreground bg-foreground/[0.06]" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {link.label}
                      {active && <span className="absolute -bottom-0.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-1 h-1 rounded-full bg-accent" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              <div className="hidden lg:flex items-center gap-1.5">
                <ThemeToggle />
                <Link
                  to={(() => {
                    const other = lang === "en" ? "he" : "en";
                    return `/${other}${location.pathname.replace(/^\/(en|he)/, "")}`;
                  })()}
                  onClick={(e) => {
                    e.preventDefault();
                    switchLang();
                  }}
                  hrefLang={isHe ? "en" : "he"}
                  lang={isHe ? "en" : "he"}
                  className="inline-flex items-center justify-center h-9 min-w-9 px-3 rounded-full border border-foreground/15 text-[0.8rem] text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
                  aria-label={isHe ? "Switch to English" : "מעבר לעברית"}
                >
                  {isHe ? "EN" : "עב"}
                </Link>
              </div>
              <Link to={localePath("/contact")} className="btn btn-primary btn-sm hidden sm:inline-flex">
                {t.nav.cta}
              </Link>
              <button
                ref={menuButton}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-foreground hover:bg-foreground/[0.06] transition-colors"
                onClick={() => setOpen(true)}
                aria-label={isHe ? "פתיחת תפריט" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <Menu size={22} strokeWidth={1.6} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile / tablet sheet */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={isHe ? "תפריט ראשי" : "Main menu"}
          className="theme-night fixed inset-0 z-[80] lg:hidden flex flex-col overflow-y-auto bg-background"
        >
          <div className="atmosphere !absolute" aria-hidden="true" />
          <div className="container flex items-center justify-between h-[3.75rem] mt-3">
            <Wordmark />
            <button
              ref={closeButton}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-foreground/15 text-foreground"
              aria-label={isHe ? "סגירת תפריט" : "Close menu"}
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>

          <nav className="container flex-1 pt-10 pb-8" aria-label={isHe ? "ניווט ראשי" : "Main navigation"}>
            <ol className="flex flex-col">
              {[...navLinks, { label: t.nav.contact, path: "/contact" }].map((link, i) => (
                <li key={link.path} className="border-b border-border">
                  <Link
                    to={localePath(link.path)}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className="enter group flex items-baseline gap-5 py-4"
                    style={{ ["--d" as string]: i }}
                  >
                    <span className="font-mono text-xs text-accent w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[2rem] leading-tight text-foreground group-hover:text-accent transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid grid-cols-3 gap-2">
              <a href="tel:+972542234726" onClick={() => trackEvent("click_phone", { location: "mobile_menu" })} className="panel flex flex-col items-center gap-2 py-4 text-sm text-foreground">
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                {isHe ? "חיוג" : "Call"}
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp", { location: "mobile_menu" })} className="panel flex flex-col items-center gap-2 py-4 text-sm text-foreground">
                <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
              <a href="mailto:Hadar@ai-lawyer.co.il" onClick={() => trackEvent("click_email", { location: "mobile_menu" })} className="panel flex flex-col items-center gap-2 py-4 text-sm text-foreground">
                <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                {isHe ? "אימייל" : "Email"}
              </a>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                onClick={() => {
                  switchLang();
                  setOpen(false);
                }}
                className="btn btn-ghost btn-sm"
                lang={isHe ? "en" : "he"}
              >
                {t.otherLangName}
              </button>
              <ThemeToggle />
            </div>

            <Link to={localePath("/contact")} className="btn btn-primary w-full mt-6">
              {t.nav.cta}
              <DirectionalIcon size={16} className="dir-icon" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
