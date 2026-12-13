import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin, Pause, Play, Plus } from "lucide-react";
import headshotImg from "@/assets/attorney-headshot.jpg";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import LeadForm from "@/components/LeadForm";
import DirectionalIcon from "@/components/DirectionalIcon";
import Folio from "@/components/hy/Folio";
import AreaGlyph from "@/components/hy/AreaGlyph";
import SectionHeader from "@/components/hy/SectionHeader";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMagnetic } from "@/hooks/use-magnetic";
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
  const primaryCta = useMagnetic<HTMLAnchorElement>();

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

  /* Hero copy — positioning approved in the redesign brief. Wording avoids
     "expert/expertise" claims (Israel Bar advertising rules). */
  const hero = isHe
    ? {
        eyebrow: "HY Law Offices — עו״ד הדר יצקן",
        line1: "משפט. טכנולוגיה.",
        line2: "העולם הדיגיטלי.",
        sub: "ייעוץ וייצוג משפטי לעולם שהופך דיגיטלי יותר בכל יום.",
        areas: ["קניין רוחני", "אינטרנט", "לשון הרע", "פרטיות"],
        secondary: "לתחומי העיסוק",
        tags: [
          { idx: "01", label: "משפט" },
          { idx: "02", label: "טכנולוגיה" },
          { idx: "03", label: "העולם הדיגיטלי" },
        ],
        rail: [
          { k: "LL.M במשפט וטכנולוגיה", v: "אוניברסיטת חיפה" },
          { k: "הליכים ומשא ומתן מול", v: "Google · Meta · Amazon" },
          { k: "משרד בוטיק, גבעתיים", v: "עברית · English" },
        ],
      }
    : {
        eyebrow: "HY Law Offices — Hadar Yatzkan, Adv.",
        line1: "Law. Technology.",
        line2: "The digital world.",
        sub: "Legal counsel for an increasingly digital world.",
        areas: ["Intellectual Property", "Internet", "Defamation", "Privacy"],
        secondary: "Practice areas",
        tags: [
          { idx: "01", label: "Law" },
          { idx: "02", label: "Technology" },
          { idx: "03", label: "The digital world" },
        ],
        rail: [
          { k: "LL.M. in Law & Technology", v: "University of Haifa" },
          { k: "Proceedings & negotiations with", v: "Google · Meta · Amazon" },
          { k: "Boutique firm, Givatayim", v: "Hebrew · English" },
        ],
      };

  const L = isHe
    ? {
        practice: "תחומי עיסוק",
        approach: "הגישה",
        process: "תהליך העבודה",
        clients: "למי אנחנו מסייעים",
        about: "אודות",
        insights: "מאמרים ומדריכים",
        reviews: "ביקורות לקוחות",
        faq: "שאלות נפוצות",
        contact: "יצירת קשר",
        allInsights: "לכל המאמרים",
        aboutLink: "לפרופיל המלא",
        servicesTitle: t.partners.heading,
        step: "שלב",
        call: "טלפון",
        email: "אימייל",
        office: "משרד",
        fee: "מחשבון שכר טרחה",
        feeSub: "הערכה ראשונית של עלויות לפני פגישה",
        quickContact: "קישור מהיר לייעוץ",
      }
    : {
        practice: "Practice areas",
        approach: "Approach",
        process: "How we work",
        clients: "Who we advise",
        about: "About",
        insights: "Insights & guides",
        reviews: "Client reviews",
        faq: "Questions",
        contact: "Contact",
        allInsights: "All insights",
        aboutLink: "Full profile",
        servicesTitle: t.partners.heading,
        step: "Step",
        call: "Phone",
        email: "Email",
        office: "Office",
        fee: "Fee Estimator",
        feeSub: "An initial cost estimate before you meet",
        quickContact: "Quick consultation link",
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
        title="Hadar Yatzkan | IP & Technology Attorney | Israel — Google, Meta & Amazon Experience"
        description="IP and Technology Attorney in Israel. Direct experience representing clients against Google, Meta & Amazon. Advising startups, businesses and creators on trademarks, copyright, and AI law."
        titleHe="עו״ד הדר יצקן | קניין רוחני, אינטרנט ולשון הרע"
        descriptionHe="עורך דין לקניין רוחני וטכנולוגיה בישראל. ניסיון ישיר מול גוגל, מטא ואמזון. ליווי סטארטאפים, עסקים ויוצרים בסימני מסחר, זכויות יוצרים ודיני AI."
      />

      {/* ═══ HERO — the stage ═══ */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="hero-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 72% 38%, hsl(var(--signal) / 0.09), transparent 70%), radial-gradient(50% 50% at 10% 0%, hsl(220 30% 70% / 0.07), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>

        <div className="container relative min-h-[100svh] flex flex-col pt-32 md:pt-36 pb-10">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 relative z-10">
              <h1 id="hero-title">
                <span className="eyebrow enter flex mb-8" style={{ ["--d" as string]: 0 }}>
                  {hero.eyebrow}
                </span>
                <span className="display-xl block text-foreground enter" style={{ ["--d" as string]: 1 }}>
                  {hero.line1}
                </span>
                <span
                  className={`display-xl block text-silver enter ${isHe ? "font-ui font-light" : "italic"}`}
                  style={{ ["--d" as string]: 2 }}
                >
                  {hero.line2}
                </span>
              </h1>

              <p className="lede mt-8 max-w-xl enter" style={{ ["--d" as string]: 3 }}>
                {hero.sub}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2 enter" style={{ ["--d" as string]: 4 }} aria-label={isHe ? "תחומי ליבה" : "Core areas"}>
                {hero.areas.map((a) => (
                  <li key={a} className="chip chip-dot">
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3 enter" style={{ ["--d" as string]: 5 }}>
                <a
                  ref={primaryCta}
                  href="#contact"
                  data-cta="hero-primary"
                  onClick={() => trackEvent("service_cta_click", { location: "hero" })}
                  className="btn btn-primary"
                >
                  {t.ctaSection.cta1}
                  <DirectionalIcon size={16} className="dir-icon" />
                </a>
                <a href="#practice" className="btn btn-ghost">
                  {hero.secondary}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <Folio interactive tags={hero.tags} className="mx-auto max-w-[24rem] sm:max-w-[30rem] lg:max-w-none" />
            </div>
          </div>

          {/* Credentials rail */}
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 enter" style={{ ["--d" as string]: 6 }}>
            {hero.rail.map((r, i) => (
              <div key={r.k} className="bg-background/80 px-5 py-4 flex items-baseline gap-4">
                <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <dt className="text-[0.8rem] text-muted-foreground">{r.k}</dt>
                  <dd className="text-[0.95rem] text-foreground mt-0.5" dir="auto">{r.v}</dd>
                </div>
              </div>
            ))}
          </dl>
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

      {/* ═══ 01 · PRACTICE AREAS ═══ */}
      <section id="practice" className="relative py-28 md:py-40 scroll-mt-20" aria-labelledby="practice-heading">
        <div className="container">
          <SectionHeader
            index="01"
            eyebrow={L.practice}
            id="practice-heading"
            size="l"
            title={t.practiceSection.heading}
            sub={t.practiceSection.sub}
            action={
              <Link to={localePath("/practice-areas")} className="link-rule">
                {t.practiceSection.viewAll}
                <DirectionalIcon size={14} />
              </Link>
            }
          />

          <ul className="mt-16 md:mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:pb-16">
            {t.practiceSection.areas.map((area, i) => (
              <li key={area.link} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
                <Link to={localePath(area.link)} className="panel panel-float group flex h-full flex-col p-7 md:p-8" data-reveal style={{ ["--d" as string]: i % 3 }}>
                  <span className="flex items-start justify-between">
                    <span className="font-mono text-[0.72rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <AreaGlyph area={area.link} size={52} className="text-foreground/70 transition-transform duration-500 ease-hy group-hover:-translate-y-1 group-hover:rotate-3" />
                  </span>
                  <h3 className="mt-10 font-display text-[1.65rem] leading-tight text-foreground">{area.title}</h3>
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
      </section>

      {/* ═══ 02 · APPROACH ═══ */}
      <section className="theme-night relative overflow-hidden bg-background py-28 md:py-40" aria-labelledby="approach-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(40% 60% at 90% 30%, hsl(var(--signal) / 0.06), transparent 70%)" }} />
        <div className="container relative">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow mb-8">
                <span className="idx">02</span>
                {L.approach}
              </p>
              <h2 id="approach-heading" className="display-l text-foreground">
                {t.hero.statement}
              </h2>
              <p className="lede mt-8 max-w-xl">{t.hero.sub}</p>
            </div>
            <div className="lg:col-span-5 lg:pt-24">
              <ol className="flex flex-col gap-4">
                {t.trust.items.map((item, i) => (
                  <li key={item.title} className={`panel p-6 flex gap-5 ${i === 1 ? "lg:ms-8" : i === 2 ? "lg:ms-16" : ""}`} data-reveal style={{ ["--d" as string]: i }}>
                    <span className="font-mono text-[0.72rem] text-accent pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-snug text-foreground">{item.title}</h3>
                      <p className="mt-1.5 text-[0.875rem] text-muted-foreground leading-relaxed">{item.sub}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-20 md:mt-28 border-t border-border pt-10 grid gap-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-4">
              <h3 className="font-display text-[1.5rem] text-foreground leading-snug">{L.servicesTitle}</h3>
              <p className="mt-2 text-[0.9rem] text-muted-foreground">{t.partners.sub}</p>
            </div>
            <ul className="lg:col-span-8 flex flex-wrap gap-2.5 content-start">
              {t.partners.items.map((item) => (
                <li key={item} className="chip chip-dot text-foreground/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 03 · PROCESS ═══ */}
      <section className="relative py-28 md:py-40" aria-labelledby="process-heading">
        <div className="container">
          <SectionHeader index="03" eyebrow={L.process} id="process-heading" title={t.process.heading} />
          <ol className="relative mt-16 md:mt-20 grid gap-5 md:grid-cols-3">
            <span className="hidden md:block absolute top-[2.15rem] inset-x-8 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" aria-hidden="true" />
            {t.process.steps.map((step, i) => (
              <li key={step.title} className="relative" data-reveal style={{ ["--d" as string]: i }}>
                <span className="relative z-10 mb-6 flex h-[4.3rem] w-[4.3rem] items-center justify-center rounded-full border border-foreground/15 bg-background font-mono text-[0.8rem] text-foreground">
                  <span className="absolute inset-1.5 rounded-full border border-dashed border-accent/40" aria-hidden="true" />
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="panel p-7">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {L.step} {i + 1}
                  </p>
                  <h3 className="mt-3 font-display text-[1.5rem] leading-snug text-foreground">{step.title}</h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══ 04 · CLIENTS ═══ */}
      <section className="relative pb-28 md:pb-40" aria-labelledby="audiences-heading">
        <div className="container">
          <SectionHeader index="04" eyebrow={L.clients} id="audiences-heading" title={t.audiences.heading} />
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
              <p className="lede mt-8 max-w-2xl">{t.about.sub}</p>
              <ul className="mt-10 border-t border-border">
                {milestones.map((m, i) => (
                  <li key={m.title} className="flex items-baseline gap-5 border-b border-border py-4">
                    <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="text-[0.95rem] text-foreground">{m.title}</p>
                      <p className="text-[0.82rem] text-muted-foreground mt-0.5">{m.desc}</p>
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

      {/* ═══ 06 · INSIGHTS ═══ */}
      <section className="relative py-28 md:py-40" aria-labelledby="insights-heading">
        <div className="container">
          <SectionHeader
            index="06"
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
                {t.ctaSection.heading}
              </h2>
              <p className="lede mt-6">{t.ctaSection.sub}</p>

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

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden p-3" role="complementary" aria-label={L.quickContact}>
        <Link to={localePath("/contact")} className="btn btn-primary w-full shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]">
          {t.hero.cta1}
          <DirectionalIcon size={15} className="dir-icon" />
        </Link>
      </div>
    </Layout>
  );
};

export default Index;
