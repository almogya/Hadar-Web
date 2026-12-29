import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import Wordmark from "./hy/Wordmark";
import DirectionalIcon from "./DirectionalIcon";
import { trackEvent } from "@/lib/analytics";

const Footer = () => {
  const { t, localePath, lang } = useLanguage();
  const isHe = lang === "he";

  const practiceLinks = t.practiceSection.areas.map((a) => ({
    label: a.title,
    path: a.link,
  }));

  return (
    <footer className="theme-night relative overflow-hidden bg-background text-foreground border-t border-border" role="contentinfo">
      {/* Statement */}
      <div className="container pt-24 md:pt-32 pb-16 md:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10" data-reveal>
          <p className="display-l max-w-4xl text-foreground">
            {isHe ? (
              <>
                משרד עורכי דין הדר יצקן — מובילים במשפט.{" "}
                <span className="text-accent">מבינים טכנולוגיה.</span>
              </>
            ) : (
              <>
                HY Law Offices — Leading in law.{" "}
                <span className="text-accent italic">Fluent in technology.</span>
              </>
            )}
          </p>
          <Link to={localePath("/contact")} className="btn btn-primary shrink-0 self-start lg:self-end">
            {t.ctaSection.cta1}
            <DirectionalIcon size={16} className="dir-icon" />
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="hairline" />
      </div>

      {/* Directory */}
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-4">
            <Wordmark size="lg" />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground max-w-sm">{t.footer.firmDesc}</p>
            {!t.footer.barNumber.includes("[UNSPECIFIED]") && (
              <p className="mt-4 text-xs text-muted-foreground">{t.footer.barNumber}</p>
            )}
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            <h2 className="eyebrow no-rule mb-6 font-ui">{t.footer.practiceAreasTitle}</h2>
            <nav aria-label={t.footer.practiceAreasTitle}>
              <ul className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3">
                {practiceLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={localePath(item.path)} className="text-sm text-foreground/75 hover:text-accent transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <h2 className="eyebrow no-rule mb-6 font-ui">{t.footer.quickLinksTitle}</h2>
            <nav aria-label={t.footer.quickLinksTitle}>
              <ul className="flex flex-col gap-3">
                {t.footer.quickLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={localePath(item.path)} className="text-sm text-foreground/75 hover:text-accent transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-12 lg:col-span-2">
            <h2 className="eyebrow no-rule mb-6 font-ui">{t.footer.contactTitle}</h2>
            <address className="not-italic flex flex-col gap-4 text-sm">
              <span className="flex items-start gap-3 text-foreground/75">
                <MapPin size={15} strokeWidth={1.5} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                <span>{t.footer.officeAddress}</span>
              </span>
              <a href={`tel:${t.footer.phoneTel}`} onClick={() => trackEvent("click_phone", { location: "footer" })} className="flex items-center gap-3 text-foreground/75 hover:text-accent transition-colors">
                <Phone size={15} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
                <span dir="ltr">{t.footer.phoneDisplay}</span>
              </a>
              <a href={`mailto:${t.footer.emailAddress}`} onClick={() => trackEvent("click_email", { location: "footer" })} className="flex items-center gap-3 text-foreground/75 hover:text-accent transition-colors break-all">
                <Mail size={15} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
                <span>{t.footer.emailAddress}</span>
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container">
        <div className="hairline" />
        <div className="py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-muted-foreground">{t.footer.copyright}</p>
          <p className="text-[0.72rem] text-muted-foreground max-w-xl md:text-end leading-relaxed">{t.footer.disclaimer}</p>
        </div>
      </div>

      {/* Monumental monogram — decorative */}
      <div className="pointer-events-none select-none overflow-hidden h-[16vw] -mt-2" aria-hidden="true">
        <p
          className="text-center leading-[0.8]"
          dir="ltr"
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "26vw",
            color: "transparent",
            WebkitTextStroke: "1px hsl(var(--foreground) / 0.09)",
            letterSpacing: "0.04em",
          }}
        >
          HY LAW
        </p>
      </div>
    </footer>
  );
};

export default Footer;
