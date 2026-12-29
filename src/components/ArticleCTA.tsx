import { Link } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";
import DirectionalIcon from "@/components/DirectionalIcon";
import { useLanguage } from "@/i18n/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { contactHref, pick, problemByKey, problemForArticle, serviceForArticle } from "@/lib/positioning";

/**
 * Gentle, non-intrusive call to action: the full block at the end of an
 * article, or (`inline`) one short row inside it. Both open the contact form
 * with the article's problem selected; the full block also links to the
 * matching service page.
 * Does not add content, forms, FAQ, author boxes or a table of contents.
 */
const ArticleCTA = ({ slug, inline = false }: { slug: string; inline?: boolean }) => {
  const { t, lang, localePath } = useLanguage();
  const isHe = lang === "he";
  const problem = problemByKey(problemForArticle(slug));
  const contactTo = localePath(problem ? contactHref(problem.key) : "/contact");
  const servicePath = serviceForArticle(slug);
  const serviceTitle = t.practiceSection.areas.find((a) => a.link === servicePath)?.title;

  const wa = `https://wa.me/972542234726?text=${encodeURIComponent(
    isHe ? "שלום, הגעתי מהאתר. אשמח לבדיקה ראשונית בנושא משפטי." : "Hello, I came from the website. I'd like an initial review of a legal matter."
  )}`;

  if (inline) {
    return (
      <aside className="panel my-10 flex flex-wrap items-center gap-3 p-6" data-cta="article-cta-inline">
        <p className="!m-0 text-foreground">{isHe ? "רוצים שנבדוק את המקרה שלכם?" : "Want us to look into your case?"}</p>
        <Link
          to={contactTo}
          onClick={() => trackEvent("article_cta_click", { action: "contact", location: "inline" })}
          className="btn btn-primary btn-sm"
        >
          {problem ? pick(problem.cta, lang) : isHe ? "השאירו פרטים לבדיקה" : "Leave Details for a Review"}
        </Link>
        <a
          href="tel:+972542234726"
          data-cta="phone-click"
          onClick={() => trackEvent("click_phone", { location: "article_inline" })}
          className="btn btn-ghost btn-sm"
        >
          <Phone size={14} strokeWidth={1.8} aria-hidden="true" /> <span dir="ltr">054-223-4726</span>
        </a>
      </aside>
    );
  }

  return (
    <div className="theme-night panel mt-16 p-8 md:p-10 bg-background" data-cta="article-cta">
      <h2 className="font-display text-[1.9rem] leading-tight text-foreground mb-2">
        {isHe ? "צריכים ייעוץ בנושא הזה?" : "Need advice on this topic?"}
      </h2>
      <p className="text-muted-foreground text-[0.95rem] mb-7">
        {isHe ? "נשמח לבדוק כיצד ניתן לסייע." : "We'd be glad to look into how we can help."}
      </p>
      <Link
        to={contactTo}
        data-cta="article-cta-click"
        onClick={() => trackEvent("article_cta_click", { action: "contact" })}
        className="btn btn-primary"
      >
        {isHe ? "השאירו פרטים לבדיקה" : "Leave Details for a Review"} <DirectionalIcon size={16} className="dir-icon" />
      </Link>
      <div className="flex items-center gap-5 mt-6">
        <a
          href="tel:+972542234726"
          data-cta="phone-click"
          onClick={() => trackEvent("click_phone", { location: "article" })}
          className="inline-flex items-center gap-1.5 text-muted-foreground text-[0.82rem] hover:text-accent transition-colors"
        >
          <Phone size={14} strokeWidth={1.8} /> {isHe ? "התקשרו" : "Call"}
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp-click"
          onClick={() => trackEvent("click_whatsapp", { location: "article" })}
          className="inline-flex items-center gap-1.5 text-muted-foreground text-[0.82rem] hover:text-accent transition-colors"
        >
          <MessageCircle size={14} strokeWidth={1.8} /> WhatsApp
        </a>
      </div>
      {servicePath && serviceTitle && (
        <p className="mt-6 border-t border-border pt-5 text-[0.9rem] text-muted-foreground">
          {isHe ? "עמוד השירות: " : "Service page: "}
          <Link
            to={localePath(servicePath)}
            data-cta="article-service-link"
            onClick={() => trackEvent("article_cta_click", { action: "service" })}
            className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent transition-colors"
          >
            {serviceTitle}
          </Link>
        </p>
      )}
    </div>
  );
};

export default ArticleCTA;
