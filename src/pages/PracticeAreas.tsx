import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import DirectionalIcon from "@/components/DirectionalIcon";
import AreaGlyph from "@/components/hy/AreaGlyph";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const PracticeAreas = () => {
  const { t, localePath, lang } = useLanguage();
  const isHe = lang === "he";

  const areas = [
    ...t.practiceSection.areas,
    {
      title: isHe ? "ייעוץ משפטי לסטארטאפים וחברות טכנולוגיה" : "Legal Consulting for Startups & Tech Companies",
      desc: isHe
        ? "ליווי משפטי מותאם לסטארטאפים וחברות טכנולוגיה באסטרטגיית IP, הסכמי גיוס, רישוי טכנולוגי וציות רגולטורי."
        : "Tailored legal counsel on IP strategy, fundraising agreements, technology licensing, and regulatory compliance.",
      link: "/contact",
    },
  ];

  return (
    <Layout bleed>
      <SEOHead
        title="Practice Areas | Trademarks, Copyright, Internet Defamation, AI Law | HY Law Offices"
        description="Specialized IP and technology law: trademarks, copyright, internet defamation, AI law, and commercial litigation. Protecting startups, businesses and creators in Israel."
        titleHe="תחומי עיסוק | סימני מסחר, זכויות יוצרים, לשון הרע באינטרנט, AI | HY Law Offices"
        descriptionHe="קניין רוחני וטכנולוגיה: סימני מסחר, זכויות יוצרים, לשון הרע באינטרנט, דיני AI וליטיגציה מסחרית. הגנה על עסקים, יוצרים ולקוחות פרטיים בישראל."
      />

      {/* Stage */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="pa-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(55% 60% at 80% 30%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>
        <div className="container relative pt-40 md:pt-48 pb-20 md:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow enter mb-8">{t.practiceAreasPage.badge}</p>
              <h1 id="pa-title" className="display-xl text-foreground enter" style={{ ["--d" as string]: 1 }}>
                {t.practiceAreasPage.h1}
              </h1>
              <p className="lede mt-8 max-w-2xl enter" style={{ ["--d" as string]: 2 }}>
                {t.practiceAreasPage.sub}
              </p>
            </div>
            {/* Floating index of glyphs */}
            <div className="lg:col-span-5 enter" style={{ ["--d" as string]: 3 }} aria-hidden="true">
              <div className="grid grid-cols-5 gap-3 max-w-md lg:ms-auto">
                {t.practiceSection.areas.map((a, i) => (
                  <span
                    key={a.link}
                    className="panel aspect-square flex items-center justify-center text-foreground/70"
                    style={{ transform: `translateY(${(i % 2) * 14}px)` }}
                  >
                    <AreaGlyph area={a.link} size={36} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Index */}
      <section className="relative py-20 md:py-28" aria-label={t.practiceAreasPage.h1}>
        <div className="container">
          <ol className="border-t border-border">
            {areas.map((area, i) => (
              <li key={area.title} className="border-b border-border" data-reveal="fade" style={{ ["--d" as string]: i % 4 }}>
                <Link
                  to={localePath(area.link)}
                  className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[3.5rem_4.5rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] items-start md:items-center gap-x-5 gap-y-3 py-8 md:py-10 transition-colors"
                >
                  <span className="font-mono text-[0.75rem] text-muted-foreground pt-1 md:pt-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hidden md:flex h-14 w-14 items-center justify-center rounded-2xl border border-foreground/10 text-foreground/70 transition-all duration-500 ease-hy group-hover:border-accent/50 group-hover:text-foreground group-hover:-rotate-6">
                    <AreaGlyph area={area.link} size={34} />
                  </span>
                  <h2 className="font-display text-[1.7rem] md:text-[2rem] leading-tight text-foreground transition-colors group-hover:text-accent">
                    {area.title}
                  </h2>
                  <p className="col-span-3 md:col-span-1 row-start-2 md:row-start-auto text-[0.92rem] leading-relaxed text-muted-foreground max-w-xl">
                    {area.desc}
                  </p>
                  <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    <DirectionalIcon size={16} />
                    <span className="sr-only">{t.practiceAreasPage.learnMore}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="panel mt-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6 p-8 md:p-10" data-reveal>
            <div>
              <h2 className="font-display text-[1.75rem] leading-tight text-foreground">{t.ctaSection.heading}</h2>
              <p className="mt-2 text-muted-foreground">{t.ctaSection.sub}</p>
            </div>
            <Link to={localePath("/contact")} className="btn btn-primary shrink-0">
              {t.nav.cta}
              <DirectionalIcon size={16} className="dir-icon" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PracticeAreas;
