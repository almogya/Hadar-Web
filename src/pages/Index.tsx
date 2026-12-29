import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin, Pause, Play, Plus } from "lucide-react";
import headshotImg from "@/assets/attorney-headshot.jpg";
import headshotSmall from "@/assets/attorney-headshot-96.webp";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import LeadForm from "@/components/LeadForm";
import DirectionalIcon from "@/components/DirectionalIcon";
import AreaOrbit from "@/components/hy/AreaOrbit";
import AreaGlyph from "@/components/hy/AreaGlyph";
import SectionHeader from "@/components/hy/SectionHeader";
import MapMark from "@/components/hy/MapMark";
import { useLanguage } from "@/i18n/LanguageContext";
import { PROBLEMS, RINGS, MARGIN_AREAS, pick } from "@/lib/positioning";
import { trackEvent } from "@/lib/analytics";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const PHONE_TEL = "+972542234726";
const EMAIL = "Hadar@ai-lawyer.co.il";

const GoogleMark = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const Stars = () => (
  <span className="flex gap-0.5 text-accent text-[0.8rem]" aria-hidden="true">
    {Array.from({ length: 5 }).map((_, s) => (
      <span key={s}>★</span>
    ))}
  </span>
);

const Index = () => {
  const { t, localePath, lang } = useLanguage();
  const isHe = lang === "he";
  const [tickerPaused, setTickerPaused] = useState(false);

  const whatsapp = `https://wa.me/972542234726?text=${encodeURIComponent(
    isHe ? "שלום, הגעתי מהאתר. אשמח לבדיקה ראשונית בנושא משפטי." : "Hello, I came from the website. I'd like an initial review of a legal matter.",
  )}`;

  // FAQPage JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  // LegalService JSON-LD
  const legalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "HY Law Offices",
    alternateName: isHe ? "הדר יצקן, עורך דין" : "Hadar Yatzkan, Attorney",
    url: "https://ai-lawyer.co.il",
    logo: "https://ai-lawyer.co.il/logo.webp",
    description: isHe
      ? "עורך דין העוסק בקניין רוחני, דיני טכנולוגיה ובינה מלאכותית בגבעתיים, ישראל."
      : "Attorney practising in intellectual property, technology law, and AI in Givatayim, Israel.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "46 Weizmann St",
      addressLocality: "Givatayim",
      addressCountry: "IL",
    },
    telephone: PHONE_TEL,
    email: EMAIL,
    areaServed: ["IL", "US", "GB", "EU"],
    availableLanguage: ["Hebrew", "English"],
  };

  /* Hero copy — opens with blocked accounts and harmful posts (Dec 2026).
     Wording avoids "expert"/"leading" claims and promised outcomes
     (Israel Bar advertising rules). */
  const hero = isHe
    ? {
        name: "עו״ד הדר יצקן",
        line1: "חסמו לכם את החשבון?",
        line2: "מפרסמים עליכם תוכן פוגעני?",
        sub: "ייצוג עסקים, יוצרים ואנשים פרטיים מול גוגל, מטא ואמזון: ערעור על חסימות, הסרת תוכן וטיפול בביקורות כוזבות.",
        cta: "ספרו לי מה קרה",
        phone: "054-223-4726",
        areas: ["קניין רוחני", "לשון הרע", "אינטרנט"] as [string, string, string],
        formTitle: "נתקלתם בבעיה משפטית?",
        formSub: "מלאו פרטים ונחזור אליכם",
      }
    : {
        name: "Hadar Yatzkan, Adv.",
        line1: "Account suspended?",
        line2: "Defamed online?",
        sub: "Representing businesses, creators and individuals before Google, Meta and Amazon: suspension appeals, content removal and fake reviews.",
        cta: "Tell me what happened",
        phone: "+972-54-223-4726",
        areas: ["Intellectual Property", "Defamation", "Internet"] as [string, string, string],
        formTitle: "Facing a legal problem?",
        formSub: "Fill in your details and we'll get back to you",
      };

  const L = isHe
    ? {
        problems: "שאלות נפוצות",
        problemsTitle: "מה המקרה שלכם?",
        problemsSub: "בואו נמקד את הבעיה.",
        toService: "לעמוד השירות",
        toGuide: "למדריך",
        notListed: "לא מוצאים את הבעיה ברשימה? תארו אותה בכמה מילים",
        practice: "תחומי עיסוק",
        ringIdx: ["א", "ב"],
        clients: "למי אנחנו מסייעים",
        aboutLead: "המשרד מטפל בבעיות משפטיות שמתחילות ברשת, ומלווה עסקים דיגיטליים בהגנה על המותג, התוכן והמוצר. הרקע: עבודה במשרדי עורכי דין בתחומי לשון הרע, קניין רוחני ומדיה דיגיטלית, ותואר שני במשפט וטכנולוגיה.",
        contactTitle: "מה קרה? ספרו בכמה מילים.",
        contactSub: "בחרו את סוג הבעיה והשאירו פרטים. הפנייה נבדקת, ותקבלו תשובה על הצעד הבא — מול הפלטפורמה, בדרך המשפטית, או בשתיהן.",
        about: "אודות",
        insights: "מאמרים ומדריכים",
        reviews: "ביקורות לקוחות",
        faq: "שאלות נפוצות",
        contact: "יצירת קשר",
        allInsights: "לכל המאמרים",
        aboutLink: "לפרופיל המלא",
        firm: "המשרד",
        mapTitle: "אנחנו על המפה",
        mapLead: "האופי הצעיר והדינמי של המשרד מאפשר לנו להתפתח במהירות ולהתאים את עצמנו לעולם שמשתנה מהר — לא רק בפן המשפטי.",
        mapItems: [
          { t: "מתעדכנים בקצב של הרשת", d: "מודל חדש של בינה מלאכותית, שינוי במדיניות של פלטפורמה מוכרת או שינויים ברגולציה של חוק הגנת הפרטיות — הכל קורה מהר ודורש תגובה מהירה. אנחנו עוקבים אחרי השינויים, כדי שהייעוץ יתאים למציאות של היום." },
          { t: "מבינים את העולם שלכם", d: "אנחנו מכירים מקרוב את האופן שבו עסקים, יוצרים ומותגים פועלים ברשת — ולא רק את הדין שחל עליהם." },
          { t: "מהירים וישירים", d: "בין אם זה פוסט שצריך להסיר או הסרת הגבלה על פרופיל עסקי, העולם הדיגיטלי מאופיין בתהליכים מהירים שדורשים תקשורת ישירה." },
        ],
        servicesTitle: t.partners.heading,
        step: "שלב",
        call: "טלפון",
        email: "אימייל",
        office: "משרד",
        fee: "מחשבון שכר טרחה",
        feeSub: "הערכה ראשונית של עלויות לפני פגישה",
      }
    : {
        problems: "Frequently Asked Questions",
        problemsTitle: "What is your case?",
        problemsSub: "Let's pinpoint the problem.",
        toService: "Service page",
        toGuide: "Read the guide",
        notListed: "Not on the list? Describe it in a few words",
        practice: "Practice areas",
        ringIdx: ["A", "B"],
        clients: "Who we advise",
        aboutLead: "The firm handles legal problems that start online, and helps digital businesses protect their brand, content and product. Background: work at law firms in defamation, intellectual property and digital media, and an LL.M. in Law & Technology.",
        contactTitle: "What happened? Tell us in a few words.",
        contactSub: "Choose the type of problem and leave your details. Your enquiry is reviewed and you hear back about the next step — with the platform, through the law, or both.",
        about: "About",
        insights: "Insights & guides",
        reviews: "Client reviews",
        faq: "Questions",
        contact: "Contact",
        allInsights: "All insights",
        aboutLink: "Full profile",
        firm: "The firm",
        mapTitle: "We're on the map",
        mapLead: "Our young, dynamic character lets us evolve quickly and keep pace with a fast-changing world — not only on the legal side.",
        mapItems: [
          { t: "Moving at the pace of the web", d: "A new AI model, a policy change at a major platform or regulatory changes under the Privacy Protection Law — everything moves fast and calls for a quick response. We follow those changes so our advice fits the way things work today." },
          { t: "We understand your world", d: "We know how businesses, creators and brands actually operate online — not just the law that applies to them." },
          { t: "Fast and direct", d: "Whether it's a post that needs to come down or a restriction to lift from a business profile, the digital world runs on fast processes that call for direct communication." },
        ],
        servicesTitle: t.partners.heading,
        step: "Step",
        call: "Phone",
        email: "Email",
        office: "Office",
        fee: "Fee Estimator",
        feeSub: "An initial cost estimate before you meet",
      };

  const articleBySlug = (link: string) => {
    const slug = link.replace(/^\/insights\//, "");
    return t.insightsPage.articles.find((a) => a.slug === slug);
  };

  const milestones = t.about.milestones.slice(0, 3);

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }} />

      <SEOHead
        title="Adv. Hadar Yatzkan | Intellectual Property, Internet & Defamation"
        description="IP and technology lawyer in Israel with direct experience with Google, Meta and Amazon. Trademarks, copyright and AI law for startups, businesses and creators."
        titleHe="עו״ד הדר יצקן | חסימת חשבונות, הסרת תוכן ולשון הרע"
        descriptionHe="ייצוג עסקים, יוצרים ואנשים פרטיים מול גוגל, מטא ואמזון: ערעור על חסימת חשבון, הסרת תוכן פוגעני, לשון הרע וקניין רוחני. משרד בגבעתיים."
      />

      {/* ═══ HERO — the stage ═══ */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="hero-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 72% 38%, hsl(var(--signal) / 0.09), transparent 70%), radial-gradient(50% 50% at 10% 0%, hsl(220 30% 70% / 0.07), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>

        <div className="container relative lg:min-h-[100svh] flex flex-col pt-32 md:pt-36 pb-16 lg:pb-10">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 relative z-10">
              <Link
                to={localePath("/about")}
                className="mb-8 inline-flex items-center gap-3 rounded-full text-[0.95rem] text-foreground hover:text-accent transition-colors enter"
                style={{ ["--d" as string]: 0 }}
              >
                <img src={headshotSmall} alt="" width={48} height={48} className="h-12 w-12 rounded-full border border-foreground/15 object-cover" />
                {hero.name}
              </Link>
              <h1 id="hero-title" className="page-h1 enter" style={{ ["--d" as string]: 1 }}>
                <span className="block text-foreground">{hero.line1}</span>
                <span className="block text-silver">{hero.line2}</span>
              </h1>
              <p className="lede mt-6 max-w-xl enter" style={{ ["--d" as string]: 2 }}>
                {hero.sub}
              </p>
              <div className="mt-9 flex flex-wrap gap-3 enter" style={{ ["--d" as string]: 3 }}>
                <a
                  href="#start"
                  data-cta="hero-cta"
                  onClick={() => trackEvent("service_cta_click", { location: "home_hero" })}
                  className="btn btn-primary"
                >
                  {hero.cta}
                  <DirectionalIcon size={16} className="dir-icon" />
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  data-cta="phone-click"
                  onClick={() => trackEvent("click_phone", { location: "home_hero" })}
                  className="btn btn-ghost"
                >
                  <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span dir="ltr">{hero.phone}</span>
                </a>
              </div>
            </div>

            {/* Below lg the radar is hidden, so the form follows the buttons. */}
            <div className="hidden lg:block lg:col-span-5 relative">
              <AreaOrbit
                interactive
                rtl={isHe}
                labels={hero.areas}
                className="mx-auto max-w-[24rem] sm:max-w-[30rem] lg:max-w-none"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ═══ START — the lead form, first thing below the fold ═══ */}
      <section id="start" className="theme-night relative bg-background border-t border-border py-20 md:py-28 -scroll-mt-10">
        <div className="container">
          <div className="mx-auto max-w-2xl" data-reveal="rise-lg">
            <LeadForm variant="navy" source="home_top" headingHe={hero.formTitle} heading={hero.formTitle} subHe={hero.formSub} sub={hero.formSub} />
          </div>
        </div>
      </section>

      {/* ═══ REVIEWS TICKER ═══ */}
      <section className="theme-night bg-background border-y border-border py-10" aria-labelledby="reviews-ticker-heading">
        <div className="container mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="reviews-ticker-heading" className="eyebrow no-rule font-ui">
            <span className="idx">★</span>
            {t.testimonials.tickerHeading}
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTickerPaused((p) => !p)}
              aria-label={tickerPaused ? t.testimonials.tickerPlay : t.testimonials.tickerPause}
              aria-pressed={tickerPaused}
              title={tickerPaused ? t.testimonials.tickerPlay : t.testimonials.tickerPause}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
            >
              {tickerPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            </button>
            <a href="#testimonials" className="link-rule text-[0.85rem]">
              {t.testimonials.tickerAll}
            </a>
          </div>
        </div>
        <div className="reviews-marquee overflow-hidden" data-paused={tickerPaused ? "true" : "false"}>
          <ul className="reviews-marquee-track flex w-max py-2">
            {[...t.testimonials.items, ...t.testimonials.items].map((item, i) => {
              const clone = i >= t.testimonials.items.length;
              return (
                <li key={i} className="w-[19rem] sm:w-[22rem] shrink-0 px-2" aria-hidden={clone ? true : undefined}>
                  <a href="#testimonials" tabIndex={clone ? -1 : undefined} className="panel panel-float flex flex-col h-full p-5">
                    <span className="flex items-center justify-between mb-3">
                      <Stars />
                      {item.verified && <GoogleMark />}
                    </span>
                    <span className="text-[0.9rem] text-foreground/90 leading-relaxed line-clamp-3 flex-1">&ldquo;{item.quote}&rdquo;</span>
                    <span className="mt-4 flex items-end justify-between gap-3 text-[0.75rem]">
                      <span className="font-medium text-foreground">{item.name}</span>
                      <span className="text-accent">{t.testimonials.tickerReadFull}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ═══ 01 · PROBLEMS — "what happened?" ═══ */}
      <section id="problems" className="relative py-28 md:py-40 scroll-mt-20" aria-labelledby="problems-heading">
        <div className="container">
          <SectionHeader index="01" eyebrow={L.problems} id="problems-heading" size="l" title={L.problemsTitle} sub={L.problemsSub} />

          <ul className="mt-16 md:mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((p, i) => (
              <li key={p.key}>
                <Link
                  to={localePath(p.path ?? `/insights/${p.guide}`)}
                  onClick={() => trackEvent("problem_select", { problem_type: p.key, location: "home" })}
                  className="panel panel-float group flex h-full flex-col p-5 sm:p-6"
                  data-reveal
                  style={{ ["--d" as string]: i % 4 }}
                >
                  <span className="flex items-center justify-between gap-3 text-[0.72rem]">
                    <span className="font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-accent">{pick(p.short, lang)}</span>
                  </span>
                  <span className="mt-3 sm:mt-8 block font-display text-[1.15rem] sm:text-[1.3rem] leading-snug text-foreground">{pick(p.text, lang)}</span>
                  <span className="mt-auto pt-3 sm:pt-8 inline-flex items-center gap-2 text-[0.82rem] text-foreground">
                    {p.path ? L.toService : L.toGuide}
                    <DirectionalIcon size={13} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10" data-reveal>
            <a href="#contact" className="link-rule">
              {L.notListed}
              <DirectionalIcon size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══ 02 · PRACTICE AREAS — two rings ═══ */}
      <section id="practice" className="relative py-28 md:py-40 scroll-mt-20" aria-labelledby="practice-heading">
        <div className="container">
          <SectionHeader
            index="02"
            eyebrow={L.practice}
            id="practice-heading"
            size="l"
            title={t.practiceSection.heading}
            action={
              <Link to={localePath("/practice-areas")} className="link-rule">
                {t.practiceSection.viewAll}
                <DirectionalIcon size={14} />
              </Link>
            }
          />

          {RINGS.map((ring, r) => {
            const areas = ring.paths
              .map((path) => t.practiceSection.areas.find((a) => a.link === path))
              .filter((a): a is (typeof t.practiceSection.areas)[number] => Boolean(a));
            return (
              <div key={ring.key} className="mt-16 md:mt-20">
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-border pt-6" data-reveal>
                  <span className="font-mono text-[0.72rem] text-accent">{L.ringIdx[r]}</span>
                  <h3 className="font-display text-[1.6rem] leading-snug text-foreground">{pick(ring.title, lang)}</h3>
                  {pick(ring.sub, lang) && <p className="text-[0.9rem] text-muted-foreground">{pick(ring.sub, lang)}</p>}
                </div>
                <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {areas.map((area, i) => (
                    <li key={area.link}>
                      <Link to={localePath(area.link)} className="panel panel-float group flex h-full flex-col p-7 md:p-8" data-reveal style={{ ["--d" as string]: i % 3 }}>
                        <span className="flex items-start justify-between">
                          <span className="font-mono text-[0.72rem] text-muted-foreground">
                            {L.ringIdx[r]}
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <AreaGlyph area={area.link} size={r === 0 ? 52 : 42} className="text-foreground/70 transition-transform duration-500 ease-hy group-hover:-translate-y-1 group-hover:rotate-3" />
                        </span>
                        <h4 className="mt-10 font-display text-[1.5rem] leading-tight text-foreground">{area.title}</h4>
                        <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground line-clamp-3">{area.desc}</p>
                        <span className="mt-auto pt-8 inline-flex items-center gap-2 text-[0.85rem] text-foreground">
                          {t.practiceAreasPage.learnMore}
                          <DirectionalIcon size={14} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <div className="mt-10 flex flex-wrap items-center gap-2.5" data-reveal>
            <span className="text-[0.82rem] text-muted-foreground me-2">{isHe ? "עוד במשרד:" : "Also:"}</span>
            {MARGIN_AREAS.map((m) => (
              <Link key={m.path} to={localePath(m.path)} className="chip hover:text-foreground hover:border-foreground/40 transition-colors">
                <AreaGlyph area={m.path} size={16} accent={false} />
                {pick(m.label, lang)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 03 · CLIENTS ═══ */}
      <section className="relative pb-28 md:pb-40" aria-labelledby="audiences-heading">
        <div className="container">
          <SectionHeader index="03" eyebrow={L.clients} id="audiences-heading" title={t.audiences.heading} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius)] border border-border bg-border md:grid-cols-3">
            {t.audiences.items.map((a, i) => (
              <div key={a.title} className="bg-background p-8 md:p-10" data-reveal="fade" style={{ ["--d" as string]: i }}>
                <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-[1.5rem] leading-snug text-foreground">{a.title}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10" data-reveal>
            <Link to={localePath("/contact")} className="link-rule">
              {isHe ? "לקביעת ייעוץ ראשוני" : "Schedule an initial consultation"}
              <DirectionalIcon size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 04 · INSIGHTS ═══ */}
      <section className="relative py-28 md:py-40" aria-labelledby="insights-heading">
        <div className="container">
          <SectionHeader
            index="04"
            eyebrow={L.insights}
            id="insights-heading"
            size="l"
            title={t.insights.heading}
            action={
              <Link to={localePath("/insights")} className="link-rule">
                {L.allInsights}
                <DirectionalIcon size={14} />
              </Link>
            }
          />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {t.insights.articles.map((article, i) => {
              const meta = articleBySlug(article.link);
              return (
                <Link
                  key={article.title}
                  to={localePath(article.link)}
                  className={`panel panel-float group flex flex-col p-7 md:p-8 ${i === 0 ? "md:row-span-1" : ""}`}
                  data-reveal
                  style={{ ["--d" as string]: i }}
                >
                  <span className="flex items-center justify-between gap-3 text-[0.75rem]">
                    <span className="text-accent">{article.category}</span>
                    {meta?.date && <span className="text-muted-foreground">{meta.date}</span>}
                  </span>
                  <h3 className="mt-8 font-display text-[1.45rem] leading-snug text-foreground">{article.title}</h3>
                  {meta?.excerpt && <p className="mt-4 text-[0.875rem] leading-relaxed text-muted-foreground line-clamp-3">{meta.excerpt}</p>}
                  <span className="mt-auto pt-8 inline-flex items-center gap-2 text-[0.85rem] text-foreground">
                    {t.insights.readMore}
                    <DirectionalIcon size={14} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 05 · ABOUT ═══ */}
      <section className="theme-night relative overflow-hidden bg-background py-28 md:py-40" aria-labelledby="about-heading">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal="rise-lg">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="absolute inset-0 translate-x-5 translate-y-5 rtl:-translate-x-5 rounded-[1.5rem] border border-accent/40" aria-hidden="true" />
                <div className="panel relative overflow-hidden rounded-[1.5rem] p-2">
                  <img
                    src={headshotImg}
                    alt={isHe ? "עו״ד הדר יצקן" : "Adv. Hadar Yatzkan"}
                    width={1200}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-[1.1rem] object-cover object-top"
                  />
                </div>
                <span className="panel-glass absolute -bottom-6 start-6 px-4 py-3 text-[0.8rem]">
                  <span className="block text-foreground">{t.founder.credential}</span>
                  <span className="block text-muted-foreground">{isHe ? "אוניברסיטת חיפה" : "University of Haifa"}</span>
                </span>
              </div>
            </div>
            <div className="lg:col-span-7 lg:ps-10" data-reveal>
              <p className="eyebrow mb-8">
                <span className="idx">05</span>
                {L.about}
              </p>
              <h2 id="about-heading" className="display-l text-foreground">
                {isHe ? "עו״ד הדר יצקן" : "Hadar Yatzkan, Adv."}
              </h2>
              <p className="mt-3 text-[1rem] text-silver">{t.founder.title}</p>
              <p className="lede mt-8 max-w-2xl">{L.aboutLead}</p>
              <ul className="mt-10 border-t border-border">
                {milestones.map((m, i) => (
                  <li key={m.title} className="flex items-baseline gap-5 border-b border-border py-4">
                    <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="text-[0.95rem] text-foreground">{m.title}</p>
                      {m.desc && <p className="text-[0.82rem] text-muted-foreground mt-0.5">{m.desc}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <Link to={localePath("/about")} className="link-rule mt-8">
                {L.aboutLink}
                <DirectionalIcon size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 06 · ON THE MAP — the firm ═══ */}
      <section className="relative py-28 md:py-40" aria-labelledby="map-heading">
        <div className="container">
          <SectionHeader
            index="06"
            eyebrow={L.firm}
            id="map-heading"
            size="l"
            title={L.mapTitle}
            sub={L.mapLead}
            action={<MapMark className="hidden w-[13rem] md:block" />}
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius)] border border-border bg-border md:grid-cols-3">
            {L.mapItems.map((m, i) => (
              <div key={m.t} className="bg-background p-8 md:p-10" data-reveal="fade" style={{ ["--d" as string]: i }}>
                <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-[1.5rem] leading-snug text-foreground">{m.t}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 07 · TESTIMONIALS ═══ */}
      <section id="testimonials" className="relative pb-28 md:pb-40 scroll-mt-24" aria-labelledby="testimonials-heading">
        <div className="container">
          <SectionHeader index="07" eyebrow={L.reviews} id="testimonials-heading" title={t.testimonials.heading} />
          <div className="mt-14 columns-1 md:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            {t.testimonials.items.map((item, i) => (
              <figure key={i} className="panel mb-5 break-inside-avoid p-7" data-reveal style={{ ["--d" as string]: i % 3 }}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Stars />
                    <span className="sr-only">{isHe ? "5 כוכבים" : "5 stars"}</span>
                  </span>
                  {item.verified && (
                    <span className="flex items-center gap-1.5 text-[0.72rem] text-muted-foreground">
                      <GoogleMark />
                      Google
                    </span>
                  )}
                </div>
                <blockquote className="mt-5 text-[0.95rem] leading-relaxed text-foreground/90">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-[0.9rem] text-foreground">{item.name}</p>
                  <p className="text-[0.75rem] text-muted-foreground mt-0.5">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 08 · FAQ ═══ */}
      <section className="relative pb-28 md:pb-40" aria-labelledby="faq-heading">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32" data-reveal>
                <p className="eyebrow mb-6">
                  <span className="idx">08</span>
                  {L.faq}
                </p>
                <h2 id="faq-heading" className="section-h2 text-foreground">
                  {t.faq.heading}
                </h2>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="border-t border-border">
                {t.faq.items.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border-b border-border">
                    <AccordionTrigger className="group gap-6 py-6 text-start font-display text-[1.25rem] leading-snug text-foreground hover:no-underline [&>svg]:hidden">
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-[0.7rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                        <span>{faq.q}</span>
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-accent transition-transform duration-300 group-data-[state=open]:rotate-45" aria-hidden="true">
                        <Plus size={14} />
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-7 ps-10 text-[0.95rem] leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 09 · CONTACT ═══ */}
      <section id="contact" className="theme-night relative overflow-hidden bg-background py-28 md:py-40 scroll-mt-16" aria-labelledby="contact-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 20% 80%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
          <div className="grid-floor opacity-60" />
        </div>
        <div className="container relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6" data-reveal>
              <p className="eyebrow mb-8">
                <span className="idx">09</span>
                {L.contact}
              </p>
              <h2 id="contact-heading" className="display-l text-foreground">
                {L.contactTitle}
              </h2>
              <p className="lede mt-6">{L.contactSub}</p>

              <ul className="mt-12 border-t border-border">
                {[
                  { href: `tel:${PHONE_TEL}`, Icon: Phone, k: L.call, v: "054-223-4726", ev: "click_phone", ltr: true },
                  { href: whatsapp, Icon: MessageCircle, k: "WhatsApp", v: "054-223-4726", ev: "click_whatsapp", ltr: true, ext: true },
                  { href: `mailto:${EMAIL}`, Icon: Mail, k: L.email, v: EMAIL, ev: "click_email", ltr: true },
                ].map(({ href, Icon, k, v, ev, ltr, ext }) => (
                  <li key={k} className="border-b border-border">
                    <a
                      href={href}
                      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      onClick={() => trackEvent(ev, { location: "home_contact" })}
                      data-cta={`${ev.replace("click_", "")}-click`}
                      className="group flex items-center gap-5 py-5"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-accent transition-colors group-hover:border-accent">
                        <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.78rem] text-muted-foreground">{k}</span>
                        <span className="block text-[1.05rem] text-foreground" dir={ltr ? "ltr" : undefined} style={{ textAlign: "start" }}>
                          {v}
                        </span>
                      </span>
                      <DirectionalIcon size={16} className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-5 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-accent">
                    <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.78rem] text-muted-foreground">{L.office}</span>
                    <span className="block text-[1.05rem] text-foreground">{t.footer.officeAddress}</span>
                  </span>
                </li>
              </ul>

              <Link
                to={localePath("/fee-calculator")}
                data-cta="fee-calculator-cta"
                onClick={() => trackEvent("service_cta_click", { location: "home_contact" })}
                className="panel panel-float mt-8 flex items-center justify-between gap-4 p-5"
              >
                <span>
                  <span className="block text-foreground">{L.fee}</span>
                  <span className="block text-[0.8rem] text-muted-foreground">{L.feeSub}</span>
                </span>
                <DirectionalIcon size={16} className="text-accent" />
              </Link>

              <p className="mt-8 max-w-md text-[0.75rem] leading-relaxed text-muted-foreground">{t.ctaSection.disclaimer}</p>
            </div>

            <div id="lead-form" className="lg:col-span-5 lg:col-start-8 scroll-mt-28" data-reveal="rise-lg">
              <LeadForm variant="navy" source="hero" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
