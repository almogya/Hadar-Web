import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import FloatingContact from "./FloatingContact";
import AccessibilityMenu from "./AccessibilityMenu";

interface LayoutProps {
  children: ReactNode;
  /** Let the first section run under the floating navigation (full-bleed stages). */
  bleed?: boolean;
}

const Layout = ({ children, bleed = false }: LayoutProps) => {
  const { lang, dir } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.classList.remove("lang-en", "lang-he");
    document.body.classList.add(`lang-${lang}`);
  }, [lang, dir]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useReveal(pathname);

  return (
    <div className="relative min-h-screen flex flex-col" dir={dir}>
      <div className="atmosphere" aria-hidden="true" />
      <a href="#main-content" className="skip-to-content">
        {lang === "he" ? "דלג לתוכן הראשי" : "Skip to main content"}
      </a>
      <Navbar />
      <main id="main-content" className={`flex-1 outline-none ${bleed ? "" : "pt-28 md:pt-32"}`} role="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingContact />
      <AccessibilityMenu />
    </div>
  );
};

export default Layout;
