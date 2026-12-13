import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { useLanguage } from "@/i18n/LanguageContext";
import headshotImg from "@/assets/attorney-headshot.jpg";
import officeImg from "@/assets/hero-office.jpg";
import { Link } from "react-router-dom";
import DirectionalIcon from "@/components/DirectionalIcon";
import SectionHeader from "@/components/hy/SectionHeader";
import TwoTrack from "@/components/hy/TwoTrack";
import { PROBLEMS, pick } from "@/lib/positioning";

const About = () => {
  const { t, localePath, lang } = useLanguage();
  const isHe = lang === "he";

  const attorneySchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hadar Yatzkan",
    alternateName: "הדר יצקן",
    jobTitle: lang === "he" ? "עורך דין" : "Attorney-at-Law",
    url: "https://ai-lawyer.co.il",
    image: "https://ai-lawyer.co.il/og-image.jpg",
    email: "Hadar@ai-lawyer.co.il",
    telephone: "+972542234726",
    address: {
      "@type": "PostalAddress",
      streetAddress: "46 Weizmann St",
      addressLocality: "Givatayim",
      addressCountry: "IL",
    },
    alumniOf: [
      { "@type": "EducationalOrganization", name: "University of Haifa", description: "LL.M. Law & Technology" },
      { "@type": "EducationalOrganization", name: "Academic Center of Law and Business", description: "LL.B." },
    ],
    knowsAbout: [
      "Intellectual Property Law",
      "Trademark Law",
      "Copyright Law",
      "Technology Law",
      "Artificial Intelligence Law",
      "Internet Defamation",
      "Commercial Litigation",
    ],
    worksFor: {
      "@type": "LegalService",
      name: "HY Law Offices",
      url: "https://ai-lawyer.co.il",
    },
  };

  // Factual credentials only (no "proven"/"top firms" wording — Bar advertising rules).
  const stats = [
    { n: "LL.M", label: isHe ? "משפט וטכנולוגיה — אוניברסיטת חיפה" : "Law & Technology — University of Haifa" },
    { n: isHe ? "הליכים ומשא ומתן מול" : "Proceedings & negotiations with", label: "Google · Meta · Amazon" },
    { n: isHe ? "רישיון עו״ד" : "Admitted to the Israel Bar", label: isHe ? "משנת 2023" : "Since 2023" },
  ];

  // Positioning B: About explains the approach first, credentials second.
  const A = isHe
    ? {
        badge: "אודות · הגישה",
        h1: "לתרגם בין הפלטפורמה לבית המשפט.",
        sub: "בעיות שמתחילות ברשת מתנהלות בשתי מערכות: הכללים של הפלטפורמה, והדין. העבודה היא לחבר ביניהן — להפוך את מנגנוני הפלטפורמה למהלך משפטי, ואת המצב המשפטי לשפה ברורה.",
        approach: "הגישה",
        approachTitle: "שלושה עקרונות עבודה",
        principles: [
          { title: "קודם מבינים מה קרה", desc: "תיעוד ואבחון לפני כל פעולה: מה פורסם או נחסם, איפה, מתי, ואיזה כלל או חוק רלוונטי." },
          { title: "עובדים בשני המסלולים", desc: "מול הפלטפורמה ובדרך המשפטית, בסדר שנקבע יחד איתכם לפי מה שדחוף ומה שמשתלם." },
          { title: "אומרים במה זה תלוי", desc: "בלי הבטחות לתוצאה ובלי לוחות זמנים שאי אפשר להבטיח. מקבלים הסבר על האפשרויות, הסיכונים והעלות." },
        ],
        matters: "סוגי עניינים",
        mattersTitle: "בעיות שהמשרד מטפל בהן",
        profile: "רקע",
      }
    : {
        badge: "About · Approach",
        h1: "Translating between the platform and the court.",
        sub: "Problems that start online play out in two systems: the platform's rules, and the law. The work is connecting them — turning platform processes into legal steps, and the legal position into plain language.",
        approach: "Approach",
        approachTitle: "Three working principles",
        principles: [
          { title: "First, understand what happened", desc: "Record and diagnose before acting: what was posted or blocked, where, when, and which rule or law applies." },
          { title: "Work on both tracks", desc: "With the platform and through the law, in an order agreed with you based on urgency and cost." },
          { title: "Say what it depends on", desc: "No promised outcomes and no timelines that can't be promised. You get the options, the risks and the cost." },
        ],
        matters: "Matters",
        mattersTitle: "Problems the firm works on",
        profile: "Background",
      };

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(attorneySchema) }} />
      <SEOHead
        title="About Hadar Yatzkan | IP Attorney | Google, Meta & Amazon Experience"
        description="Hadar Yatzkan — IP & Technology Attorney at HY Law Offices. LL.M. in Law & Technology. Direct experience against Google, Meta & Amazon. Givatayim, Israel."
        titleHe="אודות הדר יצקן | עורך דין IP עם ניסיון מול גוגל, מטא ואמזון | ישראל"
        descriptionHe="הדר יצקן — עורך דין לקניין רוחני וטכנולוגיה ב-HY Law Offices. LL.M בדין וטכנולוגיה. ניסיון ישיר מול גוגל, מטא ואמזון. גבעתיים, ישראל."
      />

      {/* ═══ Stage ═══ */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="about-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(45% 55% at 25% 40%, hsl(var(--signal) / 0.07), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>
        <div className="container relative pt-36 md:pt-44 pb-20 md:pb-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow enter mb-8">{A.badge}</p>
              <h1 id="about-title" className="display-l text-foreground enter" style={{ ["--d" as string]: 1 }}>
                {A.h1}
              </h1>
              <p className="lede mt-8 max-w-2xl enter" style={{ ["--d" as string]: 2 }}>
                {A.sub}
              </p>
            </div>
            <div className="lg:col-span-5 enter" style={{ ["--d" as string]: 2 }}>
              <div className="relative mx-auto max-w-sm">
                <div className="absolute inset-0 translate-x-5 translate-y-5 rtl:-translate-x-5 rounded-[1.5rem] border border-accent/40" aria-hidden="true" />
                <div className="panel relative overflow-hidden rounded-[1.5rem] p-2">
                  <img
                    src={headshotImg}
                    alt="Hadar Yatzkan"
                    className="aspect-[3/4] w-full rounded-[1.1rem] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Credentials rail */}
          <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={s.label} className="bg-background/80 px-5 py-5 flex items-baseline gap-4">
                <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <dt className="text-[0.95rem] text-foreground">{s.n}</dt>
                  <dd className="text-[0.8rem] text-muted-foreground mt-0.5">{s.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══ Approach ═══ */}
      <section className="relative py-24 md:py-32" aria-labelledby="approach-heading">
        <div className="container">
          <SectionHeader index="01" eyebrow={A.approach} id="approach-heading" title={A.approachTitle} />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {A.principles.map((p, i) => (
              <li key={p.title} className="panel p-7" data-reveal style={{ ["--d" as string]: i }}>
                <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-[1.4rem] leading-snug text-foreground">{p.title}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">{p.desc}</p>
              </li>
            ))}
          </ol>
          <TwoTrack lang={lang} className="mt-10" />
        </div>
      </section>

      {/* ═══ Matters ═══ */}
      <section className="relative pb-24 md:pb-32" aria-labelledby="matters-heading">
        <div className="container">
          <SectionHeader index="02" eyebrow={A.matters} id="matters-heading" title={A.mattersTitle} />
          <ul className="mt-12 grid border-t border-border md:grid-cols-2">
            {PROBLEMS.map((p, i) => (
              <li key={p.key} className="border-b border-border md:odd:border-e md:odd:pe-8 md:even:ps-8">
                <Link to={localePath(p.path ?? `/insights/${p.guide}`)} className="group flex items-baseline gap-4 py-5">
                  <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[1rem] text-foreground group-hover:text-accent transition-colors">{pick(p.text, lang)}</span>
                  <DirectionalIcon size={14} className="text-muted-foreground group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ Bio ═══ */}
      <section className="relative py-24 md:py-32">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32" data-reveal>
                <p className="eyebrow mb-6">
                  <span className="idx">03</span>
                  {A.profile}
                </p>
                <p className="font-display text-[1.6rem] leading-snug text-foreground">{t.founder.name}</p>
                <p className="mt-1 text-[0.9rem] text-muted-foreground">{t.founder.title}</p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="prose-hy" data-reveal>
                {t.about.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Office ═══ */}
      <section className="relative">
        <div className="container">
          <figure className="panel relative overflow-hidden rounded-[1.5rem] p-2" data-reveal="rise-lg">
            <img
              src={officeImg}
              alt={isHe ? "משרד HY Law Offices, גבעתיים" : "HY Law Offices, Givatayim"}
              className="h-56 md:h-96 w-full rounded-[1.1rem] object-cover object-[50%_65%]"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* ═══ Qualifications ═══ */}
      <section className="relative py-24 md:py-32">
        <div className="container">
          <SectionHeader index="04" eyebrow={t.about.qualBadge} title={t.about.qualHeading} />
          <ol className="mt-14 border-t border-border">
            {t.about.milestones.map((m, i) => (
              <li
                key={m.title}
                className="grid grid-cols-[3rem_1fr] md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)] gap-x-5 gap-y-2 border-b border-border py-7"
                data-reveal="fade"
                style={{ ["--d" as string]: i % 4 }}
              >
                <span className="font-mono text-[0.75rem] text-accent pt-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[1.35rem] leading-snug text-foreground">{m.title}</h3>
                <p className="col-start-2 md:col-start-auto text-[0.92rem] leading-relaxed text-muted-foreground">{m.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══ Personal note ═══ */}
      {t.about.personalNote && (
        <section className="relative pb-24 md:pb-32">
          <div className="container max-w-3xl">
            <figure className="panel p-8 md:p-12" data-reveal>
              <blockquote className="font-display text-[1.3rem] md:text-[1.5rem] leading-relaxed text-foreground border-s-2 border-accent ps-6">
                {t.about.personalNote}
              </blockquote>
              <figcaption className="mt-6 ps-6 text-[0.85rem] text-accent">— {t.founder.name}</figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* ═══ CTA ═══ */}
      <section className="theme-night relative overflow-hidden bg-background py-24 md:py-32">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(45% 70% at 85% 100%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
        <div className="container relative max-w-3xl text-center" data-reveal>
          <h2 className="display-l text-foreground">{t.ctaSection.heading}</h2>
          <p className="lede mx-auto mt-6">{t.ctaSection.sub}</p>
          <Link to={localePath("/contact")} className="btn btn-primary mt-10">
            {t.ctaSection.cta1}
            <DirectionalIcon size={16} className="dir-icon" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;
