import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { useLanguage } from "@/i18n/LanguageContext";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE } from "@/lib/emailConfig";
import { trackEvent, trackLead } from "@/lib/analytics";
import { problemByKey, pick, type Problem } from "@/lib/positioning";

const MATTER_KEYS = ["defamation", "profiles", "ip", "trademarks", "copyright", "privacy", "ai", "tech", "litigation", "general"] as const;

const Contact = () => {
  const { t, localePath, lang } = useLanguage();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", matterType: "", message: "", consent: false,
  });
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const lastSubmit = useRef(0);
  const navigate = useNavigate();
  const [problem, setProblem] = useState<Problem | undefined>();

  // Arriving from a problem-specific call to action (/contact?problem=…):
  // preselect the matching matter type and keep the problem for the email.
  useEffect(() => {
    const p = problemByKey(new URLSearchParams(window.location.search).get("problem"));
    if (!p) return;
    setProblem(p);
    setForm((f) => (f.matterType ? f : { ...f, matterType: p.matter }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    const now = Date.now();
    if (now - lastSubmit.current < 30000) { toast.error(t.contact.rateLimitError); return; }
    if (!form.consent) { toast.error(t.contact.consentError); return; }
    setSubmitting(true);
    lastSubmit.current = now;

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CONTACT_TEMPLATE,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || "—",
          company: form.company || "—",
          matter_type: [form.matterType || "—", problem ? pick(problem.text, lang) : ""].filter(Boolean).join(" · "),
          message: form.message,
          reply_to: form.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      trackLead("contact_form", { problem_type: problem?.key || form.matterType || "none" });
      setForm({ name: "", email: "", phone: "", company: "", matterType: "", message: "", consent: false });
      navigate(localePath("/thank-you"));
    } catch {
      toast.error(lang === "he" ? "שגיאת רשת. נסו שוב." : "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses =
    "field";

  return (
    <Layout bleed>
      <SEOHead
        title="Contact HY Law Offices | Hadar Yatzkan, Givatayim"
        description="Contact Adv. Hadar Yatzkan — HY Law Offices in Givatayim, Israel — on intellectual property, internet defamation, copyright, trademarks, and technology law."
        titleHe="צור קשר | משרד עורכי הדין הדר יצקן, גבעתיים"
        descriptionHe="יצירת קשר עם עו״ד הדר יצקן — משרד עורכי דין בגבעתיים — בנושאי קניין רוחני, לשון הרע באינטרנט, זכויות יוצרים, סימני מסחר ודיני טכנולוגיה."
      />
      {/* Hero */}
      <section className="theme-night relative overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 70% 30%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>
        <div className="container relative pt-40 md:pt-48 pb-20 md:pb-24">
          <div className="max-w-3xl">
            <p className="eyebrow enter mb-8">{t.contact.badge}</p>
            <h1 className="display-l text-foreground mb-6 enter" style={{ ["--d" as string]: 1 }}>
              {t.contact.h1}
            </h1>
            <p className="lede enter" style={{ ["--d" as string]: 2 }}>
              {t.contact.sub}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-5 lg:order-2">
              <div className="lg:sticky lg:top-28">
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-foreground/15 shrink-0">
                    <MapPin className="text-accent" size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {t.contact.officeLabel}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t.contact.officeAddress}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-foreground/15 shrink-0">
                    <Mail className="text-accent" size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {t.contact.emailLabel}
                    </h3>
                    <a
                      href={`mailto:${t.contact.emailAddress}`}
                      onClick={() => trackEvent("click_email", { location: "contact_page" })}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors"
                    >
                      {t.contact.emailAddress}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-foreground/15 shrink-0">
                    <Phone className="text-accent" size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {t.contact.phoneLabel}
                    </h3>
                    <a
                      href={`tel:${t.contact.phoneTel}`}
                      onClick={() => trackEvent("click_phone", { location: "contact_page" })}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors"
                    >
                      {t.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="panel-quiet mt-12 text-xs text-muted-foreground leading-relaxed p-5">
                <strong className="text-foreground">{t.contact.privacyLabel}</strong>{" "}
                {t.contact.privacyNotice}
              </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 lg:order-1">
              <div className="panel p-7 md:p-12">
                {/* Trust strip */}
                <div className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-border">
                  {[
                    lang === "he" ? "✓ מענה מיידי" : "✓ Immediate reply",
                  ].map((item) => (
                    <span key={item} className="chip chip-dot">{item.replace(/^✓\s*/, "")}</span>
                  ))}
                </div>
                <h2 className="font-display text-[2rem] leading-tight text-foreground mb-2">
                  {t.contact.formHeading}
                </h2>
                <p className="text-sm text-muted-foreground mb-8">{t.contact.formSub}</p>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="field-label">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        maxLength={100}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClasses}
                        placeholder={t.contact.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        {t.contact.emailFieldLabel}
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        maxLength={255}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClasses}
                        placeholder={t.contact.emailPlaceholder}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="field-label">
                        {t.contact.phoneFieldLabel}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        maxLength={20}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClasses}
                        placeholder={t.contact.phonePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="field-label">
                        {t.contact.companyLabel}
                      </label>
                      <input
                        id="company"
                        type="text"
                        maxLength={100}
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className={inputClasses}
                        placeholder={t.contact.companyPlaceholder}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="matterType" className="field-label">
                      {t.contact.matterLabel}
                    </label>
                    <select
                      id="matterType"
                      value={form.matterType}
                      onChange={(e) => setForm({ ...form, matterType: e.target.value })}
                      className={inputClasses}
                    >
                      <option value="">{t.contact.matterPlaceholder}</option>
                      {MATTER_KEYS.map((key) => (
                        <option key={key} value={key}>{t.contact.matterTypes[key]}</option>
                      ))}
                    </select>
                    {problem && (
                      <p className="mt-2 text-[0.78rem] text-muted-foreground">
                        {lang === "he" ? "הגעתם בנושא: " : "You came about: "}
                        <span className="text-foreground">{pick(problem.text, lang)}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="field-label">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClasses} resize-none`}
                      placeholder={t.contact.messagePlaceholder}
                    />
                  </div>

                  {/* Section 11 inline privacy notice */}
                  <div className="text-xs text-muted-foreground leading-relaxed p-4 rounded-xl border border-border bg-background/60 space-y-1.5">
                    <p className="font-semibold text-foreground">{lang === "he" ? "הודעת פרטיות (סעיף 11)" : "Privacy Notice (Section 11)"}</p>
                    <p>{lang === "he"
                      ? "בעל מאגר המידע: עו\"ד הדר יצקן, ויצמן 46, גבעתיים. מסירת השם והדוא\"ל נדרשת למענה לפנייה; שאר השדות רצוניים. המידע ישמש אך ורק לטיפול בפנייתכם ולמתן שירותים משפטיים. המידע מועבר לשירות EmailJS לצורך משלוח מאובטח. יש לכם זכות לעיין, לתקן ולמחוק את המידע — פנו ל: Hadar@ai-lawyer.co.il."
                      : "Data controller: Hadar Yatzkan, 46 Weizmann St., Givatayim, Israel. Name and email are required to respond; all other fields are optional. Information is used solely to handle your inquiry and provide legal services. Submissions are routed via EmailJS for secure delivery. You have the right to access, correct, and delete your data — contact Hadar@ai-lawyer.co.il."
                    }</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 shrink-0 accent-accent"
                    />
                    <label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed">
                      {t.contact.consentLabel}
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        {t.contact.submitting}
                      </>
                    ) : (
                      <>
                        {t.contact.submitBtn}
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
