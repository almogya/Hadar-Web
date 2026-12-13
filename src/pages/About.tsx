import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { useLanguage } from "@/i18n/LanguageContext";
import headshotImg from "@/assets/attorney-headshot.jpg";
import officeImg from "@/assets/hero-office.jpg";
import { Link } from "react-router-dom";
import DirectionalIcon from "@/components/DirectionalIcon";
import SectionHeader from "@/components/hy/SectionHeader";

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

  const stats = [
    { n: isHe ? "ניסיון מוכח" : "Proven Experience", label: isHe ? "במשרדים המובילים בשוק" : "At Top Law Firms" },
    { n: isHe ? "התנהלות מול החברות הגדולות במשק" : "Dealing with the world's largest companies", label: "Google, Meta, Amazon ועוד" },
    { n: "LL.M", label: isHe ? "תואר שני במשפט וטכנולוגיה — אוניברסיטת חיפה" : "LL.M. in Law & Technology — University of Haifa" },
  ];

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(attorneySchema) }} />
      <SEOHead
        title="About Hadar Yatzkan | IP Attorney with Google, Meta & Amazon Experience | Israel"
        description="Hadar Yatzkan — IP & Technology Attorney at HY Law Offices. LL.M. in Law & Technology. Direct experience against Google, Meta & Amazon. Based in Givatayim, Israel."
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
              <p className="eyebrow enter mb-8">{t.about.badge}</p>
              <h1 id="about-title" className="display-l text-foreground enter" style={{ ["--d" as string]: 1 }}>
                {t.about.h1}
              </h1>
              <p className="lede mt-8 max-w-2xl enter" style={{ ["--d" as string]: 2 }}>
                {t.about.sub}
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

      {/* ═══ Bio ═══ */}
      <section className="relative py-24 md:py-32">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32" data-reveal>
                <p className="eyebrow mb-6">
                  <span className="idx">01</span>
                  {isHe ? "פרופיל" : "Profile"}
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
          <SectionHeader index="02" eyebrow={t.about.qualBadge} title={t.about.qualHeading} />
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
