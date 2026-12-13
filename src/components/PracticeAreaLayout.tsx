import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { LucideIcon, Phone, MessageCircle, Mail } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import DirectionalIcon from "@/components/DirectionalIcon";
import Folio from "@/components/hy/Folio";
import AreaGlyph from "@/components/hy/AreaGlyph";
import { TrackMark } from "@/components/hy/TwoTrack";
import { METHOD, SERVICE_TRACKS, problemForPage, contactHref, pick } from "@/lib/positioning";
import { useLanguage } from "@/i18n/LanguageContext";
import { trackEvent } from "@/lib/analytics";

interface PracticeAreaLayoutProps {
  /** Kept for API compatibility; the page glyph is derived from the URL. */
  icon?: LucideIcon;
  title: string;
  titleHe: string;
  intro: string;
  introHe: string;
  /** SEO title tag (English). Falls back to `title` if omitted. */
  seoTitle?: string;
  /** SEO title tag (Hebrew). Falls back to `titleHe` if omitted. */
  seoTitleHe?: string;
  /** Meta description (English). */
  seoDesc?: string;
  /** Meta description (Hebrew). */
  seoDescHe?: string;
  ctaTitle?: string;
  ctaTitleHe?: string;
  ctaDesc?: string;
  ctaDescHe?: string;
  relatedLinks?: { path: string; labelEn: string; labelHe: string }[];
  children: ReactNode;
}

const PracticeAreaLayout = ({
  title,
  titleHe,
  intro,
  introHe,
  seoTitle,
  seoTitleHe,
  seoDesc,
  seoDescHe,
  ctaTitle,
  ctaTitleHe,
  ctaDesc,
  ctaDescHe,
  relatedLinks,
  children,
}: PracticeAreaLayoutProps) => {
  const { lang, localePath, t } = useLanguage();
  const isHe = lang === "he";
  const location = useLocation();

  const resolvedSeoTitle = seoTitle || `${title} | HY Law Offices | Israel`;
  const resolvedSeoTitleHe = seoTitleHe || `${titleHe} | HY Law Offices | ישראל`;
  const resolvedSeoDesc = seoDesc || `${intro.slice(0, 155)}`;
  const resolvedSeoDescHe = seoDescHe || `${introHe.slice(0, 155)}`;

  const DOMAIN = "https://ai-lawyer.co.il";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isHe ? "דף הבית" : "Home", item: `${DOMAIN}/${lang}` },
      { "@type": "ListItem", position: 2, name: isHe ? "תחומי עיסוק" : "Practice Areas", item: `${DOMAIN}/${lang}/practice-areas` },
      { "@type": "ListItem", position: 3, name: isHe ? titleHe : title, item: `${DOMAIN}${location.pathname}` },
    ],
  };

  const areaPath = location.pathname.replace(/^\/(en|he)/, "").replace(/\/$/, "");
  const areas = t.practiceSection.areas;
  const idx = areas.findIndex((a) => a.link === areaPath);
  const number = idx >= 0 ? String(idx + 1).padStart(2, "0") : null;
  const others = areas.filter((a) => a.link !== areaPath);

  // Positioning B: each service page answers a client problem, with a
  // problem-specific call to action and (where it applies) the two tracks.
  const tracks = SERVICE_TRACKS[areaPath];
  const problem = problemForPage(areaPath);
  const ctaTo = problem ? contactHref(problem.key) : "/contact";
  const ctaLabel = problem ? pick(problem.cta, lang) : isHe ? "השאירו פרטים לבדיקה ראשונית" : "Leave Details for an Initial Review";
  const ctaClick = (location: string) => trackEvent("service_cta_click", { location, ...(problem ? { problem_type: problem.key } : {}) });

  const wa = `https://wa.me/972542234726?text=${encodeURIComponent(
    isHe ? "שלום, הגעתי מהאתר. אשמח לבדיקה ראשונית בנושא משפטי." : "Hello, I came from the website. I'd like an initial review of a legal matter.",
  )}`;

  const pageTitle = isHe ? titleHe : title;

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SEOHead title={resolvedSeoTitle} description={resolvedSeoDesc} titleHe={resolvedSeoTitleHe} descriptionHe={resolvedSeoDescHe} />

      {/* ═══ Stage ═══ */}
      <section className="theme-night relative overflow-hidden bg-background" aria-labelledby="area-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 78% 40%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
          <div className="grid-floor" />
        </div>
        <div className="container relative pt-36 md:pt-44 pb-16 md:pb-24">
          <nav aria-label={isHe ? "פירורי לחם" : "Breadcrumb"} className="enter mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8rem] text-muted-foreground">
              <li>
                <Link to={localePath("/")} className="hover:text-foreground transition-colors">
                  {isHe ? "דף הבית" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={localePath("/practice-areas")} className="hover:text-foreground transition-colors">
                  {isHe ? "תחומי עיסוק" : "Practice Areas"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {pageTitle}
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow enter mb-6" style={{ ["--d" as string]: 1 }}>
                {number && <span className="idx">{number}</span>}
                {problem ? pick(problem.text, lang) : isHe ? "תחום עיסוק" : "Practice area"}
              </p>
              <h1 id="area-title" className="display-l text-foreground enter" style={{ ["--d" as string]: 2 }}>
                {pageTitle}
              </h1>
              <p className="lede mt-8 max-w-2xl enter" style={{ ["--d" as string]: 3 }}>
                {isHe ? introHe : intro}
              </p>
              <div className="mt-10 flex flex-wrap gap-3 enter" style={{ ["--d" as string]: 4 }}>
                <Link
                  to={localePath(ctaTo)}
                  data-cta="service-page-cta"
                  onClick={() => ctaClick("practice_area_hero")}
                  className="btn btn-primary"
                >
                  {ctaLabel}
                  <DirectionalIcon size={16} className="dir-icon" />
                </Link>
                <a
                  href="tel:+972542234726"
                  data-cta="phone-click"
                  onClick={() => trackEvent("click_phone", { location: "practice_area_hero" })}
                  className="btn btn-ghost"
                >
                  <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span dir="ltr">054-223-4726</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Folio
                compact
                interactive
                className="mx-auto max-w-[20rem] sm:max-w-[24rem] lg:max-w-[26rem]"
                mark={<AreaGlyph area={areaPath} size={150} strokeWidth={1} className="text-[rgba(237,234,228,0.9)]" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Body ═══ */}
      <section className="relative py-20 md:py-28">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {tracks && (
                <section aria-labelledby="tracks-heading" className="mb-20">
                  <p className="eyebrow mb-5">{isHe ? "שני מסלולים" : "Two tracks"}</p>
                  <h2 id="tracks-heading" className="section-h2 text-foreground">
                    {isHe ? "מה אפשר לעשות" : "What can be done"}
                  </h2>
                  <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">{pick(METHOD.lead, lang)}</p>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {(["platform", "legal"] as const).map((k) => (
                      <div key={k} className="panel p-6" data-reveal>
                        <h3 className="flex items-center gap-3 text-[1rem] font-medium text-foreground">
                          <TrackMark kind={k} />
                          {pick(METHOD.tracks[k], lang)}
                        </h3>
                        <ul className="mt-5 flex flex-col gap-3">
                          {pick(tracks[k], lang).map((item) => (
                            <li key={item} className="border-s border-border ps-4 text-[0.9rem] leading-relaxed text-muted-foreground">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-[1.3fr_1fr]">
                    <div className="panel p-6" data-reveal>
                      <h3 className="text-[1rem] font-medium text-foreground">{isHe ? "מה להכין לפני שפונים" : "What to prepare"}</h3>
                      <ol className="mt-4 flex flex-col gap-2.5">
                        {pick(tracks.prepare, lang).map((item, i) => (
                          <li key={item} className="flex gap-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                            <span className="font-mono text-[0.7rem] text-accent pt-1">{String(i + 1).padStart(2, "0")}</span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="rounded-[var(--radius)] border border-dashed border-border p-6" data-reveal>
                      <h3 className="text-[1rem] font-medium text-foreground">{isHe ? "במה זה תלוי" : "What it depends on"}</h3>
                      <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">{pick(tracks.depends, lang)}</p>
                    </div>
                  </div>

                  <Link to={localePath(ctaTo)} data-cta="service-page-cta" onClick={() => ctaClick("practice_area_tracks")} className="btn btn-primary mt-8">
                    {ctaLabel}
                    <DirectionalIcon size={16} className="dir-icon" />
                  </Link>
                </section>
              )}
              <div className="prose-hy area-prose">{children}</div>
            </div>

            <aside className="lg:col-span-4" aria-label={isHe ? "פנייה ותחומים קשורים" : "Contact and related areas"}>
              <div className="lg:sticky lg:top-28 flex flex-col gap-5">
                <div className="panel p-6">
                  <p className="eyebrow no-rule mb-4">{isHe ? "פנייה ישירה" : "Direct contact"}</p>
                  <ul className="flex flex-col">
                    <li>
                      <a href="tel:+972542234726" onClick={() => trackEvent("click_phone", { location: "practice_area" })} data-cta="phone-click" className="group flex items-center gap-3 py-2.5 text-[0.95rem] text-foreground hover:text-accent transition-colors">
                        <Phone size={16} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                        <span dir="ltr">054-223-4726</span>
                      </a>
                    </li>
                    <li>
                      <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp", { location: "practice_area" })} data-cta="whatsapp-click" className="group flex items-center gap-3 py-2.5 text-[0.95rem] text-foreground hover:text-accent transition-colors">
                        <MessageCircle size={16} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </li>
                    <li>
                      <a href="mailto:Hadar@ai-lawyer.co.il" onClick={() => trackEvent("click_email", { location: "practice_area" })} className="group flex items-center gap-3 py-2.5 text-[0.95rem] text-foreground hover:text-accent transition-colors break-all">
                        <Mail size={16} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                        Hadar@ai-lawyer.co.il
                      </a>
                    </li>
                  </ul>
                  <Link to={localePath(ctaTo)} onClick={() => ctaClick("practice_area_aside")} className="btn btn-primary btn-sm w-full mt-5">
                    {problem ? ctaLabel : t.nav.cta}
                  </Link>
                </div>

                {relatedLinks && relatedLinks.length > 0 && (
                  <div className="panel p-6">
                    <h2 className="eyebrow no-rule mb-4 font-ui">{isHe ? "תחומי עיסוק קשורים" : "Related Practice Areas"}</h2>
                    <ul className="flex flex-col">
                      {relatedLinks.map((rl) => (
                        <li key={rl.path} className="border-b border-border last:border-b-0">
                          <Link to={localePath(rl.path)} className="group flex items-center justify-between gap-3 py-3 text-[0.92rem] text-foreground hover:text-accent transition-colors">
                            <span className="flex items-center gap-3">
                              <AreaGlyph area={rl.path} size={22} className="text-foreground/60" />
                              {isHe ? rl.labelHe : rl.labelEn}
                            </span>
                            <DirectionalIcon size={14} className="text-muted-foreground group-hover:text-accent" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="theme-night relative overflow-hidden bg-background py-24 md:py-32">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(45% 70% at 15% 100%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
        <div className="container relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-8">
              <h2 className="display-l text-foreground">
                {/* A title may hold several sentences separated by "\n"; each is balanced on its own. */}
                {(isHe ? ctaTitleHe || "בואו נדבר על האסטרטגיה שלכם" : ctaTitle || "Discuss Your Needs").split("\n").map((line) => (
                  <span key={line} className="block" style={{ textWrap: "balance" }}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className="lede mt-6 max-w-2xl">
                {isHe
                  ? ctaDescHe || "נשמח לעזור לכם להגן על הקניין הרוחני ולקדם את המטרות העסקיות שלכם."
                  : ctaDesc || "We can help you protect your intellectual property and advance your business goals."}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Link
                to={localePath(ctaTo)}
                data-cta="service-page-cta"
                onClick={() => ctaClick("practice_area")}
                className="btn btn-primary"
              >
                {ctaLabel}
                <DirectionalIcon size={16} className="dir-icon" />
              </Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" data-cta="whatsapp-click" onClick={() => trackEvent("click_whatsapp", { location: "practice_area" })} className="btn btn-ghost">
                <MessageCircle size={15} strokeWidth={1.6} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Other areas */}
          <div className="mt-20 border-t border-border pt-10">
            <p className="eyebrow no-rule mb-6">{isHe ? "תחומי עיסוק נוספים" : "More practice areas"}</p>
            <ul className="flex flex-wrap gap-2.5">
              {others.map((a) => (
                <li key={a.link}>
                  <Link to={localePath(a.link)} className="chip hover:text-foreground hover:border-foreground/40 transition-colors">
                    <AreaGlyph area={a.link} size={16} accent={false} />
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PracticeAreaLayout;
