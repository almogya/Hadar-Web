import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { loadGA } from "@/lib/analytics";

const STORAGE_KEY = "hy-cookie-consent";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [isHe, setIsHe] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) === null) {
      setIsHe(!window.location.pathname.startsWith("/en"));
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
    loadGA();
  };

  const reject = () => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={isHe ? "הסכמה לעוגיות" : "Cookie consent"}
      dir={isHe ? "rtl" : "ltr"}
      className="theme-night fixed bottom-4 inset-x-4 md:inset-x-auto md:end-6 md:bottom-6 md:max-w-md z-[200] panel-glass bg-background/85"
    >
      <div className="p-5 flex flex-col gap-4">
        <p className="text-[13px] text-foreground/75 leading-relaxed">
          {isHe ? (
            <>
              אנו משתמשים בעוגיות (Cookies) לצורך ניתוח תנועה ושיפור השירות.{" "}
              <Link to={isHe ? "/he/privacy-policy" : "/en/privacy-policy"} className="underline underline-offset-4 decoration-accent text-foreground hover:text-accent transition-colors">
                מדיניות הפרטיות
              </Link>
            </>
          ) : (
            <>
              We use cookies to analyze traffic and improve our service.{" "}
              <Link to="/en/privacy-policy" className="underline underline-offset-4 decoration-accent text-foreground hover:text-accent transition-colors">
                Privacy Policy
              </Link>
            </>
          )}
        </p>
        <div className="flex items-center gap-2 justify-end">
          <button
            onClick={reject}
            className="btn btn-ghost btn-sm"
          >
            {isHe ? "דחה" : "Reject"}
          </button>
          <button
            onClick={accept}
            className="btn btn-primary btn-sm"
          >
            {isHe ? "קבל הכל" : "Accept All"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
