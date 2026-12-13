import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import DirectionalIcon from "@/components/DirectionalIcon";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { PROBLEMS, problemForArticle, problemByKey, contactHref, pick } from "@/lib/positioning";

interface ArticlePreview {
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

const Insights = () => {
  const { t, lang, localePath } = useLanguage();
  const isHe = lang === "he";
  // Library is organised by client problem (positioning B), not by legal category.
  const [activeProblem, setActiveProblem] = useState("all");
  const [previewArticle, setPreviewArticle] = useState<ArticlePreview | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const articles = t.insightsPage.articles;
  const pillarArticles = articles.filter((a) => a.pillar);
  const [lead, ...restFeatured] = pillarArticles.slice(0, 3);

  const filtered = activeProblem === "all" ? articles : articles.filter((a) => problemForArticle(a.slug) === activeProblem);
  const countFor = (key: string) => articles.filter((a) => problemForArticle(a.slug) === key).length;

  // /insights?problem=… opens the library on that problem.
  useEffect(() => {
    const p = problemByKey(new URLSearchParams(window.location.search).get("problem"));
    if (p) setActiveProblem(p.key);
  }, []);
  const catLabel = (c: string) => t.insightsPage.categories[c as keyof typeof t.insightsPage.categories] || c;

  // Preview dialog: focus management + Escape
  useEffect(() => {
    if (!previewArticle) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewArticle(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lastTrigger.current?.focus();
    };
  }, [previewArticle]);

  return (
    <Layout bleed>
      <SEOHead
        title="Legal Insights & Guides | IP, AI & Technology Law | HY Law Offices"
        description="Practical guides on intellectual property, AI and copyright law, trademark strategy and technology law in Israel, for founders, creators and tech businesses."
        titleHe="מאמרים ומדריכים משפטיים | קניין רוחני, AI וטכנולוגיה | HY Law Offices"
        descriptionHe="מדריכים מעשיים בנושאי קניין רוחני, AI וזכויות יוצרים, אסטרטגיית סימני מסחר ודיני טכנולוגיה בישראל. כתוב ליזמים, יוצרים ועסקים טכנולוגיים."
      />

      {/* ═══ Stage ═══ */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="insights-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 80% 20%, hsl(var(--signal) / 0.07), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>
        <div className="container relative pt-40 md:pt-48 pb-16 md:pb-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow enter mb-8">{t.insightsPage.badge}</p>
              <h1 id="insights-title" className="display-xl text-foreground enter" style={{ ["--d" as string]: 1 }}>
                {t.insightsPage.h1}
              </h1>
            </div>
            <p className="lg:col-span-4 lede enter" style={{ ["--d" as string]: 2 }}>
              {t.insightsPage.sub}
            </p>
          </div>

          {/* Featured guides */}
          {lead && (
            <div className="mt-16 md:mt-20">
              <h2 className="eyebrow no-rule mb-6 font-ui">{t.insightsPage.pillarHeading}</h2>
              <div className="grid gap-5 lg:grid-cols-12">
                <Link
                  to={localePath(`/insights/${lead.slug}`)}
                  className="panel panel-float group lg:col-span-7 flex flex-col p-8 md:p-12 min-h-[20rem]"
                  data-reveal
                >
                  <span className="flex items-center justify-between gap-4 text-[0.78rem]">
                    <span className="text-accent">{catLabel(lead.category)}</span>
                    <span className="text-muted-foreground">{lead.date}</span>
                  </span>
                  <h3 className="mt-10 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] text-foreground">{lead.title}</h3>
                  <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground line-clamp-3">{lead.excerpt}</p>
                  <span className="mt-auto pt-10 inline-flex items-center gap-2 text-[0.9rem] text-foreground">
                    {t.insightsPage.readGuide}
                    <DirectionalIcon size={15} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
                <div className="lg:col-span-5 grid gap-5">
                  {restFeatured.map((article, i) => (
                    <Link
                      key={article.title}
                      to={localePath(`/insights/${article.slug}`)}
                      className="panel panel-float group flex flex-col p-7 md:p-8"
                      data-reveal
                      style={{ ["--d" as string]: i + 1 }}
                    >
                      <span className="flex items-center justify-between gap-4 text-[0.75rem]">
                        <span className="text-accent">{catLabel(article.category)}</span>
                        <span className="text-muted-foreground">{article.date}</span>
                      </span>
                      <h3 className="mt-6 font-display text-[1.4rem] leading-snug text-foreground">{article.title}</h3>
                      <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[0.85rem] text-foreground">
                        {t.insightsPage.readGuide}
                        <DirectionalIcon size={14} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══ Library ═══ */}
      <section className="py-20 md:py-28" aria-labelledby="library-heading">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="library-heading" className="section-h2 text-foreground">
              {isHe ? "כל המאמרים" : "All articles"}
              <span className="ms-3 font-mono text-[0.85rem] text-muted-foreground align-middle">{filtered.length}</span>
            </h2>
          </div>

          {/* Problem filters */}
          <p className="mt-8 text-[0.85rem] text-muted-foreground">{isHe ? "לפי מה שקרה:" : "By what happened:"}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={isHe ? "סינון לפי סוג הבעיה" : "Filter by problem"}>
            {(["all", ...PROBLEMS.map((p) => p.key)] as const).map((key) => {
              const active = activeProblem === key;
              const count = key === "all" ? articles.length : countFor(key);
              if (count === 0) return null;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveProblem(key)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-[0.8rem] transition-all duration-200 border ${
                    active
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  }`}
                >
                  {key === "all" ? t.insightsPage.filterAll : pick(problemByKey(key)!.short, lang)}
                  <span className="ms-2 font-mono text-[0.7rem] opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {/* The problem's service page and a matching call to action */}
          {activeProblem !== "all" &&
            (() => {
              const p = problemByKey(activeProblem);
              if (!p) return null;
              return (
                <div className="panel mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
                  <p className="text-[0.95rem] text-foreground">{pick(p.text, lang)}</p>
                  <div className="flex flex-wrap gap-5">
                    {p.path && (
                      <Link to={localePath(p.path)} className="link-rule text-[0.85rem]">
                        {isHe ? "לעמוד השירות" : "Service page"}
                        <DirectionalIcon size={13} />
                      </Link>
                    )}
                    <Link to={localePath(contactHref(p.key))} className="link-rule text-[0.85rem]">
                      {pick(p.cta, lang)}
                      <DirectionalIcon size={13} />
                    </Link>
                  </div>
                </div>
              );
            })()}

          {/* Articles */}
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
            {filtered.map((article, i) => {
              const isPillar = article.pillar && article.slug;
              const inner = (
                <>
                  <span className="flex items-center justify-between gap-3 text-[0.75rem]">
                    <span className="text-accent">{catLabel(article.category)}</span>
                    <span className="text-muted-foreground">{article.date}</span>
                  </span>
                  <span className="mt-6 block font-display text-[1.35rem] leading-snug text-foreground">{article.title}</span>
                  <span className="mt-3 block text-[0.88rem] leading-relaxed text-muted-foreground line-clamp-3 flex-1">{article.excerpt}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.82rem] text-foreground self-start">
                    {isPillar ? t.insightsPage.readMore : isHe ? "תקציר" : "Summary"}
                    <DirectionalIcon size={13} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </>
              );
              const cls = "panel panel-float group flex h-full w-full flex-col p-7 text-start";
              return (
                <li key={article.title} data-reveal="fade" style={{ ["--d" as string]: i % 3 }}>
                  {isPillar ? (
                    <Link to={localePath(`/insights/${article.slug}`)} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={cls}
                      aria-haspopup="dialog"
                      onClick={(e) => {
                        lastTrigger.current = e.currentTarget;
                        setPreviewArticle(article);
                      }}
                    >
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-16 text-xs text-muted-foreground max-w-2xl leading-relaxed">{t.insightsPage.disclaimer}</p>
        </div>
      </section>

      {/* ═══ Preview dialog ═══ */}
      {previewArticle && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setPreviewArticle(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            className="panel relative w-full max-w-lg p-8 md:p-10 bg-background"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              onClick={() => setPreviewArticle(null)}
              className="absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={isHe ? "סגירה" : "Close"}
            >
              <X size={16} />
            </button>
            <span className="text-[0.78rem] text-accent">{catLabel(previewArticle.category)}</span>
            <h3 id="preview-title" className="font-display text-[1.6rem] leading-snug text-foreground mt-3 mb-4">
              {previewArticle.title}
            </h3>
            <p className="text-[0.92rem] text-muted-foreground leading-relaxed mb-6">{previewArticle.excerpt}</p>
            <div className="panel-quiet p-5 text-center">
              <p className="text-sm text-muted-foreground">{isHe ? "המאמר המלא יפורסם בקרוב." : "Full article coming soon."}</p>
              <Link to={localePath("/contact")} className="link-rule mt-3" onClick={() => setPreviewArticle(null)}>
                {isHe ? "צרו קשר לייעוץ" : "Contact us for a consultation"} <DirectionalIcon size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Insights;
