import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { trackEvent } from "@/lib/analytics";

const FloatingContact = () => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const phoneNumber = "972542234726";
  const message = lang === "he"
    ? "שלום, אשמח לקבל ייעוץ משפטי."
    : "Hello, I'd like to schedule a legal consultation.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  // The home page has a mobile sticky contact bar; sit above it there.
  const isHome = /^\/(he|en)\/?$/.test(pathname);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { location: "floating" })}
      aria-label={lang === "he" ? "שליחת הודעה בוואטסאפ" : "Send a WhatsApp message"}
      className={`group fixed end-5 md:end-6 md:bottom-6 z-[70] w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-[#25D366] text-[#0B0C0E] shadow-[0_18px_40px_-14px_rgba(37,211,102,0.55)] transition-transform duration-300 ease-hy hover:-translate-y-1 ${
        isHome ? "bottom-24" : "bottom-5"
      }`}
    >
      <MessageCircle size={24} fill="currentColor" strokeWidth={0} aria-hidden="true" />
    </a>
  );
};

export default FloatingContact;
