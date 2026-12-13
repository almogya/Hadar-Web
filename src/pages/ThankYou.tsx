import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import DirectionalIcon from "@/components/DirectionalIcon";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const ThankYou = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <Layout>
      <SEOHead
        title="Thank You | HY Law Offices"
        description="Your message has been received."
        titleHe="תודה | HY Law Offices — הדר יצקן"
        descriptionHe="הודעתכם התקבלה."
        noindex
      />
      <section className="py-20 md:py-28">
        <div className="container max-w-2xl">
          <div className="panel p-10 md:p-14 text-center">
            <div className="relative w-16 h-16 mx-auto mb-10 flex items-center justify-center rounded-full border border-accent/50 text-accent enter">
              <span className="absolute -inset-3 rounded-full border border-dashed border-accent/25" aria-hidden="true" />
              <Check size={26} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <h1 className="display-l text-foreground mb-5 enter" style={{ ["--d" as string]: 1 }}>
              {isHe ? "תודה רבה" : "Thank You"}
            </h1>
            <p className="lede mx-auto mb-4 enter" style={{ ["--d" as string]: 2 }}>
              {isHe
                ? "ההודעה שלך התקבלה. נבחן את הפנייה ונחזור אליך תוך 1–2 ימי עסקים."
                : "Your message has been received. We will review your inquiry and respond within 1–2 business days."}
            </p>
            <p className="text-[0.85rem] text-muted-foreground mb-10">
              {isHe
                ? "שימו לב: שליחת טופס יצירת קשר אינה יוצרת יחסי עורך דין-לקוח."
                : "Please note: submitting a contact form does not create an attorney-client relationship."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to={localePath("/")} className="btn btn-primary">
                {isHe ? "חזרה לדף הבית" : "Return Home"} <DirectionalIcon size={16} className="dir-icon" />
              </Link>
              <Link to={localePath("/insights")} className="btn btn-ghost">
                {isHe ? "קראו את המאמרים שלנו" : "Read Our Insights"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ThankYou;
