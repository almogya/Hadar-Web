import { useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import ArticleFrame from "@/components/hy/ArticleFrame";
import { useLanguage } from "@/i18n/LanguageContext";

type ArticleKey =
  | "aiCopyright"
  | "trademarkClearance"
  | "ipOwnership"
  | "defamationInternet"
  | "aiGeneratedCopyright"
  | "trademarkDigitalProtection"
  | "ipStrategyStartups"
  | "digitalContentProtection"
  | "copyrightTechTeams"
  | "acumCopyright"
  | "googleContentRemoval"
  | "fakeGoogleReviews"
  | "metaAccountBlocking"
  | "websiteTermsOfUse"
  | "ndaAgreement"
  | "socialMediaCopyright"
  | "trademarkRegistrationIsrael"
  | "defamationLawsuitCosts"
  | "aiLegalLiability"
  | "reputationProtection"
  | "facebookDefamation"
  | "whatsappDefamation"
  | "anonymousDefamation"
  | "instagramTiktokDefamation"
  | "shareLikeDefamation"
  | "supplierRatingDefamation"
  | "defamationLawGuide"
  | "defamationLawsuitSteps"
  | "defamationDefenses"
  | "libelVsSlander"
  | "defamationCompensation"
  | "defamationLimitation"
  | "businessDefamation"
  | "reviewBlackmail"
  | "competitorDefamation"
  | "corporateDefamation"
  | "workplaceDefamation"
  | "employerReferenceDefamation"
  | "neighborsDefamation"
  | "divorceDefamation"
  | "falsePoliceComplaint"
  | "warningLetter"
  | "receivedWarning"
  | "defamationSmallClaims"
  | "defamationEvidence"
  | "defamationInjunction"
  | "criminalDefamation"
  | "defamationPrecedents"
  | "groupDefamation"
  | "freeSpeechVsReputation"
  | "deceasedDefamation"
  | "republishingDefamation"
  | "platformAdminLiability"
  | "aiDefamation"
  | "deepfakeDefamation"
  | "aiTrademarkFiling"
  | "copyrightDemandLetterPhoto"
  | "suedForDefamation"
  | "googleBusinessProfileSuspended"
  | "copiedContentRemoval";

const SLUG_MAP: Record<string, ArticleKey> = {
  "ai-copyright-israel": "aiCopyright",
  "trademark-clearance-checklist": "trademarkClearance",
  "ip-ownership-startups": "ipOwnership",
  "internet-defamation-israel": "defamationInternet",
  "ai-generated-copyright": "aiGeneratedCopyright",
  "trademark-digital-protection": "trademarkDigitalProtection",
  "ip-strategy-startups": "ipStrategyStartups",
  "digital-content-protection": "digitalContentProtection",
  "copyright-tech-teams": "copyrightTechTeams",
  "acum-copyright-infringement": "acumCopyright",
  "google-content-removal": "googleContentRemoval",
  "fake-google-reviews": "fakeGoogleReviews",
  "meta-account-blocking": "metaAccountBlocking",
  "website-terms-of-use": "websiteTermsOfUse",
  "nda-agreement": "ndaAgreement",
  "social-media-copyright": "socialMediaCopyright",
  "trademark-registration-israel": "trademarkRegistrationIsrael",
  "defamation-lawsuit-costs": "defamationLawsuitCosts",
  "ai-legal-liability": "aiLegalLiability",
  "reputation-protection": "reputationProtection",
  "facebook-defamation": "facebookDefamation",
  "whatsapp-defamation": "whatsappDefamation",
  "anonymous-defamation-disclosure": "anonymousDefamation",
  "instagram-tiktok-defamation": "instagramTiktokDefamation",
  "share-like-defamation": "shareLikeDefamation",
  "supplier-rating-defamation": "supplierRatingDefamation",
  "defamation-law-guide": "defamationLawGuide",
  "defamation-lawsuit-steps": "defamationLawsuitSteps",
  "defamation-defenses": "defamationDefenses",
  "libel-vs-slander": "libelVsSlander",
  "defamation-compensation": "defamationCompensation",
  "defamation-limitation": "defamationLimitation",
  "business-defamation": "businessDefamation",
  "review-blackmail": "reviewBlackmail",
  "competitor-defamation": "competitorDefamation",
  "corporate-defamation": "corporateDefamation",
  "workplace-defamation": "workplaceDefamation",
  "employer-reference-defamation": "employerReferenceDefamation",
  "neighbors-defamation": "neighborsDefamation",
  "divorce-defamation": "divorceDefamation",
  "false-police-complaint": "falsePoliceComplaint",
  "defamation-warning-letter": "warningLetter",
  "received-defamation-warning": "receivedWarning",
  "defamation-small-claims": "defamationSmallClaims",
  "defamation-evidence": "defamationEvidence",
  "defamation-injunction": "defamationInjunction",
  "criminal-defamation": "criminalDefamation",
  "defamation-precedents": "defamationPrecedents",
  "group-defamation": "groupDefamation",
  "free-speech-vs-reputation": "freeSpeechVsReputation",
  "deceased-defamation": "deceasedDefamation",
  "republishing-defamation": "republishingDefamation",
  "platform-admin-liability": "platformAdminLiability",
  "ai-defamation": "aiDefamation",
  "deepfake-defamation": "deepfakeDefamation",
  "ai-trademark-registration": "aiTrademarkFiling",
  "copyright-demand-letter-photo": "copyrightDemandLetterPhoto",
  "sued-for-defamation": "suedForDefamation",
  "google-business-profile-suspended": "googleBusinessProfileSuspended",
  "copied-content-removal": "copiedContentRemoval",
};

const PillarArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useLanguage();
  const isHe = lang === "he";

  const key = slug ? SLUG_MAP[slug] : undefined;
  if (!key) return <Layout><div className="container py-32 text-center"><h1 className="text-2xl">Article not found</h1></div></Layout>;

  const article = t.pillarArticles[key];
  const common = t.pillarArticles;

  const DOMAIN = "https://ai-lawyer.co.il";
  const articleUrl = `${DOMAIN}/${lang}/insights/${slug}`;
  const authorName = isHe ? "עו״ד הדר יצקן" : "Adv. Hadar Yatzkan";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDesc,
    inLanguage: lang,
    author: { "@type": "Person", name: authorName, url: `${DOMAIN}/${lang}/about` },
    publisher: {
      "@type": "Organization",
      name: "HY Law Offices",
      logo: { "@type": "ImageObject", url: `${DOMAIN}/logo.webp` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isHe ? "דף הבית" : "Home", item: `${DOMAIN}/${lang}` },
      { "@type": "ListItem", position: 2, name: isHe ? "מאמרים" : "Insights", item: `${DOMAIN}/${lang}/insights` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  const faqItems = "faq" in article && Array.isArray(article.faq) ? (article.faq as { q: string; a: string }[]) : [];
  const faqSchema = faqItems.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  } : null;

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <SEOHead
        title={article.metaTitle}
        description={article.metaDesc}
        type="article"
      />
      <article>
        <ArticleFrame
          slug={slug!}
          title={article.title}
          reviewed={common.lastReviewed}
          disclaimer={common.disclaimerNote}
          intro={article.intro}
          sections={article.sections.map((s) => ({ heading: s.heading, body: s.body }))}
          checklist={{ title: common.checklist, items: article.checklist }}
          pitfalls={{ title: common.commonPitfalls, items: article.pitfalls }}
          faq={faqItems.length > 0 ? { title: isHe ? "שאלות ותשובות" : "Questions & Answers", items: faqItems } : undefined}
          links={"links" in article ? (article.links as { label: string; url: string }[]) : undefined}
          authorNote={"authorNote" in article ? String(article.authorNote) : undefined}
          backLabel={common.backToInsights}
        />
      </article>
    </Layout>
  );
};

export default PillarArticle;
