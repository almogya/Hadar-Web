import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE } from "@/lib/emailConfig";
import { trackLead, trackEvent } from "@/lib/analytics";
import { PROBLEMS, problemByKey, pick } from "@/lib/positioning";

interface LeadFormProps {
  /** Visual theme: "navy" premium card (hero) or "light" card (service/inline). */
  variant?: "navy" | "light";
  /** Analytics source label, e.g. "hero", "service_page". */
  source?: string;
  /** Optional heading override. */
  heading?: string;
  headingHe?: string;
  /** Optional subheading override. */
  sub?: string;
  subHe?: string;
  className?: string;
}

/**
 * Compact 3-field lead-capture card (name, phone, email) wired to the same
 * EmailJS endpoint as the contact form. No matter-type / message fields.
 */
const LeadForm = ({ variant = "navy", source = "hero", heading, headingHe, sub, subHe, className = "" }: LeadFormProps) => {
  const { lang } = useLanguage();
  const isHe = lang === "he";

  const [form, setForm] = useState({ name: "", phone: "", email: "", problem: "", consent: false });
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; email?: boolean; consent?: boolean }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");
  const [started, setStarted] = useState(false);
  const lastSubmit = useRef(0);

  const t = {
    heading: isHe ? (headingHe ?? "זקוקים לסיוע משפטי? השאירו פרטים") : (heading ?? "Need legal assistance? Leave your details"),
    sub: isHe ? (subHe ?? "") : (sub ?? ""),
    name: isHe ? "שם מלא" : "Full name",
    phone: isHe ? "טלפון" : "Phone",
    email: isHe ? 'דוא"ל' : "Email",
    problem: isHe ? "מה קרה? (לא חובה)" : "What happened? (optional)",
    problemPlaceholder: isHe ? "בחרו את מה שהכי קרוב" : "Choose the closest",
    problemOther: isHe ? "משהו אחר" : "Something else",
    submit: isHe ? "שליחת טופס פנייה" : "Submit Inquiry",
    sending: isHe ? "שולח..." : "Sending...",
    micro: isHe
      ? "הפנייה הראשונית אינה יוצרת יחסי עו״ד–לקוח. אין לשלוח מידע חסוי לפני התקשרות רשמית."
      : "An initial inquiry does not create an attorney-client relationship. Do not send confidential information before a formal engagement.",
    consent: isHe ? "אני מאשר/ת יצירת קשר ומסכים/ה למדיניות הפרטיות." : "I agree to be contacted and accept the privacy policy.",
    success: isHe ? "הפרטים התקבלו. נחזור אליכם בהקדם האפשרי." : "Your details were received. We'll get back to you as soon as possible.",
    errName: isHe ? "נא להזין שם מלא." : "Please enter your full name.",
    errPhone: isHe ? "נא להזין מספר טלפון." : "Please enter a phone number.",
    errEmail: isHe ? 'נא להזין כתובת דוא"ל תקינה.' : "Please enter a valid email.",
    errConsent: isHe ? "נא לאשר את יצירת הקשר." : "Please confirm consent to be contacted.",
    errGeneral: isHe ? "אירעה שגיאה בשליחה. נסו שוב בעוד רגע." : "Something went wrong. Please try again in a moment.",
    rateLimit: isHe ? "נא להמתין מעט לפני שליחה נוספת." : "Please wait a moment before submitting again.",
  };

  const onFirstInteraction = () => {
    if (!started) {
      setStarted(true);
      trackEvent("hero_form_start", { source });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const next = {
      name: !form.name.trim(),
      phone: !form.phone.trim(),
      email: !emailOk,
      consent: !form.consent,
    };
    setErrors(next);
    if (next.name || next.phone || next.email || next.consent) return;

    const now = Date.now();
    if (now - lastSubmit.current < 30000) {
      setStatus("error");
      return;
    }
    lastSubmit.current = now;
    setStatus("sending");
    const chosen = problemByKey(form.problem);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CONTACT_TEMPLATE,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          company: "—",
          matter_type: [isHe ? `ליד מהאתר (${source})` : `Website lead (${source})`, chosen ? pick(chosen.text, lang) : form.problem === "other" ? t.problemOther : ""].filter(Boolean).join(" · "),
          message: isHe ? "ליד מטופס מהיר — בקשה לבדיקה ראשונית." : "Quick-form lead — initial review request.",
          reply_to: form.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      trackLead(`lead_form_${source}`, { problem_type: form.problem || "none" });
      trackEvent("hero_form_submit", { source });
      setStatus("success");
    } catch {
      // Keep the user's input on failure.
      setStatus("error");
    }
  };

  const field = (key: "name" | "phone" | "email") => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `lf-${key}-err-${source}` : undefined,
  });

  if (status === "success") {
    return (
      <div className={`panel p-8 ${className}`} data-cta="hero-form-success" role="status">
        <div className="flex flex-col items-center text-center gap-4 py-8">
          <CheckCircle2 className="text-accent" size={40} strokeWidth={1.3} aria-hidden="true" />
          <p className="text-[15px] leading-relaxed text-foreground">{t.success}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`panel p-6 sm:p-8 ${className}`} data-variant={variant}>
      <p className="eyebrow mb-4">
        <span className="idx">→</span>
        {isHe ? "פנייה מהירה" : "Quick inquiry"}
      </p>
      <h2 className="font-display text-[1.6rem] leading-tight text-foreground">{t.heading}</h2>
      {t.sub && <p className="text-[0.875rem] mt-2 leading-relaxed text-muted-foreground">{t.sub}</p>}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`lf-website-${source}`}>Website</label>
          <input id={`lf-website-${source}`} type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>

        <div>
          <label htmlFor={`lf-name-${source}`} className="field-label">{t.name}</label>
          <input
            id={`lf-name-${source}`}
            type="text"
            autoComplete="name"
            maxLength={100}
            value={form.name}
            onFocus={onFirstInteraction}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="field"
            {...field("name")}
          />
          {errors.name && <p id={`lf-name-err-${source}`} className="text-destructive text-[0.75rem] mt-1.5">{t.errName}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`lf-phone-${source}`} className="field-label">{t.phone}</label>
            <input
              id={`lf-phone-${source}`}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={20}
              value={form.phone}
              onFocus={onFirstInteraction}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`field ${isHe ? "text-end" : ""}`}
              {...field("phone")}
              dir="ltr"
            />
            {errors.phone && <p id={`lf-phone-err-${source}`} className="text-destructive text-[0.75rem] mt-1.5">{t.errPhone}</p>}
          </div>

          <div>
            <label htmlFor={`lf-email-${source}`} className="field-label">{t.email}</label>
            <input
              id={`lf-email-${source}`}
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={255}
              value={form.email}
              onFocus={onFirstInteraction}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`field ${isHe ? "text-end" : ""}`}
              {...field("email")}
              dir="ltr"
            />
            {errors.email && <p id={`lf-email-err-${source}`} className="text-destructive text-[0.75rem] mt-1.5">{t.errEmail}</p>}
          </div>
        </div>

        <div>
          <label htmlFor={`lf-problem-${source}`} className="field-label">{t.problem}</label>
          <select
            id={`lf-problem-${source}`}
            value={form.problem}
            onFocus={onFirstInteraction}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
            className="field"
          >
            <option value="">{t.problemPlaceholder}</option>
            {PROBLEMS.map((p) => (
              <option key={p.key} value={p.key}>
                {pick(p.text, lang)}
              </option>
            ))}
            <option value="other">{t.problemOther}</option>
          </select>
        </div>

        <label className="flex items-start gap-3 text-[0.78rem] leading-relaxed cursor-pointer text-muted-foreground">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-1 w-4 h-4 shrink-0 accent-[hsl(var(--accent))]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `lf-consent-err-${source}` : undefined}
          />
          <span>{t.consent}</span>
        </label>
        {errors.consent && <p id={`lf-consent-err-${source}`} className="text-destructive text-[0.75rem] -mt-1">{t.errConsent}</p>}

        <button
          type="submit"
          disabled={status === "sending"}
          data-cta="hero-form-submit"
          className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "sending" ? (<><Loader2 size={16} className="animate-spin" aria-hidden="true" />{t.sending}</>) : t.submit}
        </button>

        {status === "error" && <p className="text-destructive text-[0.8rem] text-center" role="alert">{t.errGeneral}</p>}
        <p className="text-[0.72rem] leading-relaxed text-muted-foreground">{t.micro}</p>
      </form>
    </div>
  );
};

export default LeadForm;
