import { useRef } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import ArticleCTA from "@/components/ArticleCTA";
import DirectionalIcon from "@/components/DirectionalIcon";
import ReadingProgress from "@/components/hy/ReadingProgress";
import RichText from "@/components/hy/RichText";
import { useLanguage } from "@/i18n/LanguageContext";
import { problemForArticle } from "@/lib/positioning";

export interface ArticleFrameProps {
  slug: string;
  title: string;
  /** Optional kicker shown above the title (falls back to the hub category). */
  badge?: string;
  /** "Last reviewed …" line, shown as-is. */
  reviewed?: string;
  disclaimer: string;
  intro: string;
  sections: { heading: string; body: string }[];
  checklist?: { title: string; items: string[] };
  pitfalls?: { title: string; items: string[] };
  faq?: { title: string; items: { q: string; a: string }[] };
  links?: { label: string; url: string }[];
  authorNote?: string;
  backLabel: string;
}

/** Articles closest to page one in Google get a short call to action after their second section. */
const INLINE_CTA_SLUGS = ["meta-account-blocking", "google-content-removal", "fake-google-reviews"];

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/**
 * Editorial shell shared by every article template. Layout and navigation
 * only: all article text is passed in unchanged.
 */
const ArticleFrame = ({
  slug,
  title,
  badge,
  reviewed,
  disclaimer,
  intro,
  sections,
  checklist,
  pitfalls,
  faq,
  links,
  authorNote,
  backLabel,
}: ArticleFrameProps) => {
  const { t, lang, localePath } = useLanguage();
  const isHe = lang === "he";
  const bodyRef = useRef<HTMLDivElement>(null);

  const hubEntry = t.insightsPage.articles.find((a) => a.slug === slug);
  const catKey = hubEntry?.category;
  const catLabel = catKey ? t.insightsPage.categories[catKey as keyof typeof t.insightsPage.categories] || catKey : undefined;

  const totalWords =
    words(intro) +
    sections.reduce((n, s) => n + words(s.heading) + words(s.body), 0) +
    (checklist?.items.reduce((n, i) => n + words(i), 0) ?? 0) +
    (pitfalls?.items.reduce((n, i) => n + words(i), 0) ?? 0) +
    (faq?.items.reduce((n, f) => n + words(f.q) + words(f.a), 0) ?? 0);
  const minutes = Math.max(2, Math.round(totalWords / (isHe ? 180 : 220)));

  const internal = (links ?? []).filter((l) => l.url.startsWith("/"));
  const external = (links ?? []).filter((l) => !l.url.startsWith("/"));

  const pool = t.insightsPage.articles.filter((a) => a.pillar && a.slug && a.slug !== slug);
  // Related: same client problem first, then same category, then the rest.
  const prob = problemForArticle(slug);
  const rank = (a: (typeof pool)[number]) => (prob && problemForArticle(a.slug) === prob ? 0 : a.category === catKey ? 1 : 2);
  const related = [...pool].sort((a, b) => rank(a) - rank(b)).slice(0, 3);

  const toc = [
    ...sections.map((s, i) => ({ id: `s-${i + 1}`, label: s.heading })),
    ...(checklist?.items.length ? [{ id: "checklist", label: checklist.title }] : []),
    ...(pitfalls?.items.length ? [{ id: "pitfalls", label: pitfalls.title }] : []),
    ...(faq?.items.length ? [{ id: "faq", label: faq.title }] : []),
  ];

  const L = isHe
    ? { by: "פורסם על ידי", author: "HY Law Offices", firm: "בעיות משפטיות שמתחילות ברשת", read: `${minutes} דקות קריאה`, inThis: "במאמר זה", further: "לקריאה נוספת", sources: "קישורים שימושיים", related: "מאמרים קשורים", progress: "התקדמות קריאה", profile: "לפרופיל" }
    : { by: "Published by", author: "HY Law Offices", firm: "Legal problems that start online", read: `${minutes} min read`, inThis: "In this article", further: "Further Reading", sources: "Useful Links", related: "Related articles", progress: "Reading progress", profile: "Profile" };

  return (
    <>
      <ReadingProgress target={bodyRef} label={L.progress} />

      {/* ═══ Masthead ═══ */}
      <header className="theme-night relative overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(45% 60% at 85% 20%, hsl(var(--signal) / 0.07), transparent 70%)" }} />
          <div className="grid-floor opacity-70" />
        </div>
        <div className="container relative pt-36 md:pt-44 pb-14 md:pb-20">
          <nav aria-label={isHe ? "פירורי לחם" : "Breadcrumb"} className="enter mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8rem] text-muted-foreground">
              <li>
                <Link to={localePath("/")} className="hover:text-foreground transition-colors">
                  {isHe ? "דף הבית" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={localePath("/insights")} className="hover:text-foreground transition-colors">
                  {backLabel}
                </Link>
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            {(badge || catLabel) && (
              <p className="eyebrow enter mb-6" style={{ ["--d" as string]: 1 }}>
                {badge || catLabel}
              </p>
            )}
            <h1 className="page-h1 text-foreground enter" style={{ ["--d" as string]: 2 }}>
              {title}
            </h1>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.82rem] text-muted-foreground enter" style={{ ["--d" as string]: 3 }}>
              {/* Publisher, not author: the articles were prepared with AI tools (see the
                  knowledge-centre note), so no personal byline until each is reviewed. */}
              <Link to={localePath("/about")} className="group">
                {L.by} <span className="text-foreground group-hover:text-accent transition-colors">{L.author}</span>
              </Link>
              {reviewed && <span>{reviewed}</span>}
              {!reviewed && hubEntry?.date && <span>{hubEntry.date}</span>}
              <span className="font-mono text-[0.72rem]">{L.read}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ═══ Body ═══ */}
      <div className="container py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div ref={bodyRef} className="lg:col-span-8 min-w-0">
            <aside className="panel-quiet p-5 text-[0.85rem] leading-relaxed text-muted-foreground">{disclaimer}</aside>

            <div className="prose-hy mt-12">
              <p className="lede !max-w-none text-foreground/90">{intro}</p>

              {sections.map((section, i) => (
                <section key={section.heading} aria-labelledby={`s-${i + 1}`}>
                  <h2 id={`s-${i + 1}`} className="scroll-mt-28">
                    {section.heading}
                  </h2>
                  <RichText text={section.body} />
                  {i === 1 && INLINE_CTA_SLUGS.includes(slug) && <ArticleCTA slug={slug} inline />}
                </section>
              ))}
            </div>

            {checklist && checklist.items.length > 0 && (
              <section id="checklist" className="panel mt-16 p-7 md:p-9 scroll-mt-28" aria-labelledby="checklist-h">
                <h2 id="checklist-h" className="font-display text-[1.6rem] leading-tight text-foreground">
                  {checklist.title}
                </h2>
                <ol className="mt-6 flex flex-col">
                  {checklist.items.map((item, i) => (
                    <li key={item} className="flex gap-4 border-t border-border py-3.5 text-[0.95rem] leading-relaxed text-foreground/85">
                      <span className="font-mono text-[0.72rem] text-accent pt-1 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {pitfalls && pitfalls.items.length > 0 && (
              <section id="pitfalls" className="mt-8 rounded-[var(--radius)] border border-dashed border-foreground/20 p-7 md:p-9 scroll-mt-28" aria-labelledby="pitfalls-h">
                <h2 id="pitfalls-h" className="font-display text-[1.6rem] leading-tight text-foreground">
                  {pitfalls.title}
                </h2>
                <ul className="mt-6 flex flex-col gap-3.5">
                  {pitfalls.items.map((item) => (
                    <li key={item} className="flex gap-4 text-[0.95rem] leading-relaxed text-foreground/85">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {faq && faq.items.length > 0 && (
              <section id="faq" className="mt-16 scroll-mt-28" aria-labelledby="faq-h">
                <h2 id="faq-h" className="section-h2 text-foreground">
                  {faq.title}
                </h2>
                <dl className="mt-8 border-t border-border">
                  {faq.items.map((item, i) => (
                    <div key={i} className="border-b border-border py-6">
                      <dt className="font-display text-[1.2rem] leading-snug text-foreground">{item.q}</dt>
                      <dd className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{item.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {internal.length > 0 && (
              <section className="mt-16" aria-labelledby="further-h">
                <h2 id="further-h" className="eyebrow no-rule font-ui mb-5">
                  {L.further}
                </h2>
                <ul className="border-t border-border">
                  {internal.map((link) => (
                    <li key={link.url} className="border-b border-border">
                      <Link to={localePath(link.url)} className="group flex items-center justify-between gap-4 py-4 text-[0.95rem] text-foreground hover:text-accent transition-colors">
                        {link.label}
                        <DirectionalIcon size={14} className="shrink-0 text-muted-foreground group-hover:text-accent" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {external.length > 0 && (
              <section className="mt-12" aria-labelledby="sources-h">
                <h2 id="sources-h" className="eyebrow no-rule font-ui mb-5">
                  {L.sources}
                </h2>
                <ol className="flex flex-col gap-3">
                  {external.map((link, i) => (
                    <li key={link.url} className="flex gap-4 text-[0.92rem]">
                      <span className="font-mono text-[0.72rem] text-muted-foreground pt-1 w-6 shrink-0">[{i + 1}]</span>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-foreground underline decoration-accent underline-offset-4 hover:text-accent transition-colors">
                        {link.label}
                        <ExternalLink size={13} className="shrink-0 mt-1" aria-hidden="true" />
                        <span className="sr-only">{isHe ? "(נפתח בחלון חדש)" : "(opens in a new tab)"}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {authorNote && <p className="mt-12 text-[0.9rem] italic text-muted-foreground">{authorNote}</p>}

            {/* Publisher */}
            <div className="mt-14 flex items-center gap-5 border-t border-border pt-8">
              <div className="flex-1">
                <p className="text-[0.95rem] text-foreground">{L.author}</p>
                <p className="text-[0.82rem] text-muted-foreground">{L.firm}</p>
              </div>
              <Link to={localePath("/about")} className="link-rule text-[0.85rem]">
                {L.profile}
                <DirectionalIcon size={13} />
              </Link>
            </div>

            <ArticleCTA slug={slug} />
          </div>

          {/* Rail */}
          <aside className="hidden lg:block lg:col-span-4" aria-label={L.inThis}>
            <div className="sticky top-28 flex flex-col gap-5">
              {toc.length > 2 && (
                <nav className="panel p-6" aria-label={L.inThis}>
                  <p className="eyebrow no-rule mb-4">{L.inThis}</p>
                  <ol className="flex flex-col gap-1">
                    {toc.map((item, i) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="flex gap-3 py-1.5 text-[0.85rem] leading-snug text-muted-foreground hover:text-foreground transition-colors">
                          <span className="font-mono text-[0.68rem] text-accent/80 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                          <span className="line-clamp-2">{item.label.replace(/^\d+\.\s*/, "")}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="panel-quiet p-6">
                <p className="text-[0.9rem] text-foreground">{isHe ? "צריכים ייעוץ בנושא הזה?" : "Need advice on this topic?"}</p>
                <Link to={localePath("/contact")} className="btn btn-primary btn-sm mt-4 w-full">
                  {t.nav.cta}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ═══ Related ═══ */}
      {related.length > 0 && (
        <section className="border-t border-border py-20 md:py-24" aria-labelledby="related-h">
          <div className="container">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-h" className="section-h2 text-foreground">
                {L.related}
              </h2>
              <Link to={localePath("/insights")} className="link-rule shrink-0">
                {backLabel}
                <DirectionalIcon size={14} />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((a, i) => (
                <Link key={a.slug} to={localePath(`/insights/${a.slug}`)} className="panel panel-float group flex flex-col p-7" data-reveal style={{ ["--d" as string]: i }}>
                  <span className="flex items-center justify-between gap-3 text-[0.75rem]">
                    <span className="text-accent">{t.insightsPage.categories[a.category as keyof typeof t.insightsPage.categories] || a.category}</span>
                    <span className="text-muted-foreground">{a.date}</span>
                  </span>
                  <h3 className="mt-6 font-display text-[1.3rem] leading-snug text-foreground">{a.title}</h3>
                  <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[0.82rem] text-foreground">
                    {t.insightsPage.readMore}
                    <DirectionalIcon size={13} className="text-accent transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ArticleFrame;
