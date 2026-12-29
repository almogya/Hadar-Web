/**
 * Positioning B — "legal problems that start online".
 *
 * One source for the eight client problems, the two-track method and the
 * per-service track content, so the homepage, service pages, knowledge centre
 * and contact form all speak the same language.
 *
 * Content rules (Israel Bar advertising rules, the brand brief):
 * no promised outcomes or timelines, no "expert"/"leading" claims, no
 * comparison with other lawyers, nothing that is not supported by the site's
 * existing facts.
 */

export type Lang = "he" | "en";
type Bi = { he: string; en: string };
type BiList = { he: string[]; en: string[] };

export type ProblemKey =
  | "harmful-post"
  | "business-reputation"
  | "blocked-account"
  | "copied-work"
  | "similar-trademark"
  | "personal-data"
  | "digital-product"
  | "ai-content";

export type MatterKey = "defamation" | "profiles" | "ip" | "trademarks" | "copyright" | "privacy" | "ai" | "tech" | "litigation" | "general";

export interface Problem {
  key: ProblemKey;
  /** The problem in the client's own words. */
  text: Bi;
  /** Short label for chips and filters. */
  short: Bi;
  /** Service page, or null when the site has no page for it yet. */
  path: string | null;
  /** A guide in the knowledge centre that answers the first questions. */
  guide: string;
  /** Matter type preselected on the contact form. */
  matter: MatterKey;
  /** Problem-specific call to action. */
  cta: Bi;
}

export const PROBLEMS: Problem[] = [
  {
    key: "blocked-account",
    text: { he: "פלטפורמה חסמה או השעתה חשבון עסקי", en: "A platform blocked or suspended a business account" },
    short: { he: "חשבון שנחסם", en: "Blocked accounts" },
    path: "/practice-areas/user-blocking",
    guide: "google-business-profile-suspended",
    matter: "profiles",
    cta: { he: "תארו את החסימה", en: "Describe the block" },
  },
  {
    key: "harmful-post",
    text: { he: "מישהו מפרסם עליי תוכן פוגעני ברשת", en: "Someone is posting harmful content about me online" },
    short: { he: "פרסום פוגעני", en: "Harmful posts" },
    path: "/practice-areas/internet-defamation",
    guide: "internet-defamation-israel",
    matter: "defamation",
    cta: { he: "תארו את הפרסום", en: "Describe the post" },
  },
  {
    key: "business-reputation",
    text: { he: "העסק נפגע מפרסום שקרי של מתחרה או מביקורות כוזבות", en: "A competitor's false posts or fake reviews are hurting the business" },
    short: { he: "ביקורות ומתחרים", en: "Reviews & competitors" },
    path: "/practice-areas/internet-defamation",
    guide: "business-defamation",
    matter: "defamation",
    cta: { he: "תארו מה פורסם על העסק", en: "Describe what was posted" },
  },
  {
    key: "copied-work",
    text: { he: "מישהו משתמש ביצירה או בתוכן שלי בלי רשות", en: "Someone is using my work or content without permission" },
    short: { he: "תוכן שהועתק", en: "Copied content" },
    path: "/practice-areas/copyright-digital-content",
    guide: "copied-content-removal",
    matter: "copyright",
    cta: { he: "תארו את ההעתקה", en: "Describe the copying" },
  },
  {
    key: "similar-trademark",
    text: { he: "מתחרה משתמש בשם או בסימן מסחר דומה לשלנו", en: "A competitor is using a name or trademark similar to ours" },
    short: { he: "סימני מסחר", en: "Trademarks" },
    path: "/practice-areas/trademarks",
    guide: "trademark-digital-protection",
    matter: "trademarks",
    cta: { he: "תארו את השימוש בסימן", en: "Describe the use of the mark" },
  },
  {
    key: "personal-data",
    text: { he: "העסק אוסף מידע אישי, ולא ברור אם הוא עומד בדרישות הדין", en: "The business collects personal data, and it's unclear whether it complies" },
    short: { he: "מידע אישי", en: "Personal data" },
    path: null,
    guide: "privacy-amendment-13",
    matter: "privacy",
    cta: { he: "תארו איזה מידע נאסף", en: "Describe the data you collect" },
  },
  {
    key: "digital-product",
    text: { he: "אנחנו מפתחים מוצר דיגיטלי וצריך להסדיר זכויות ותנאי שימוש", en: "We're building a digital product and need rights and terms of use in place" },
    short: { he: "מוצר דיגיטלי", en: "Digital products" },
    path: "/practice-areas/terms-of-use",
    guide: "website-terms-of-use",
    matter: "tech",
    cta: { he: "תארו את המוצר", en: "Describe the product" },
  },
  {
    key: "ai-content",
    text: {
      he: "נעשה שימוש בתוכן שלנו באמצעות AI, או שאנחנו משתמשים ב-AI ורוצים לדעת מה שלנו",
      en: "Our content was used through AI, or we use AI and need to know what we own",
    },
    short: { he: "AI ותוכן", en: "AI & content" },
    path: "/practice-areas/ai-and-law",
    guide: "ai-copyright-israel",
    matter: "ai",
    cta: { he: "תארו את השאלה", en: "Describe the question" },
  },
];

export const problemByKey = (key: string | null | undefined) => PROBLEMS.find((p) => p.key === key);

/** The problem a service page answers first (used for its call to action). */
const PAGE_PROBLEM: Record<string, ProblemKey> = {
  "/practice-areas/internet-defamation": "harmful-post",
  "/practice-areas/user-blocking": "blocked-account",
  "/practice-areas/copyright-digital-content": "copied-work",
  "/practice-areas/trademarks": "similar-trademark",
  "/practice-areas/terms-of-use": "digital-product",
  "/practice-areas/technology-internet-law": "digital-product",
  "/practice-areas/ai-and-law": "ai-content",
};
export const problemForPage = (path: string) => problemByKey(PAGE_PROBLEM[path]);

/** Contact link that carries the problem, so the form opens with it selected. */
export const contactHref = (problem: ProblemKey) => `/contact?problem=${problem}`;

/* ─────────────────────── The two-track method ─────────────────────── */

export const METHOD = {
  title: { he: "שני מסלולים, במקביל", en: "Two tracks, side by side" },
  lead: {
    he: "לבעיה שמתחילה ברשת יש לרוב שתי דרכים: המנגנונים והכללים של הפלטפורמה עצמה, והדין ובית המשפט. כל פנייה נבחנת בשתיהן, ומחליטים יחד מה עושים קודם.",
    en: "A problem that starts online usually has two routes: the platform's own rules and processes, and the law and the courts. Every matter is looked at on both, and we decide together what comes first.",
  },
  tracks: {
    platform: { he: "מול הפלטפורמה", en: "With the platform" },
    legal: { he: "בדרך המשפטית", en: "Through the law" },
  },
  steps: [
    {
      name: { he: "תיעוד", en: "Record" },
      platform: { he: "שמירת ראיות לפני שהתוכן נמחק או משתנה: קישורים, צילומי מסך, תאריכים.", en: "Preserve evidence before the content changes or disappears: links, screenshots, dates." },
      legal: { he: "אותן ראיות, בצורה שתוכל לשמש בהליך משפטי.", en: "The same evidence, kept in a form a court can rely on." },
    },
    {
      name: { he: "אבחון", en: "Diagnose" },
      platform: { he: "איזה כלל של הפלטפורמה הופר, ואיזה ערוץ פנייה פתוח.", en: "Which platform rule was broken, and which channel is open." },
      legal: { he: "האם יש עילה: לשון הרע, זכויות יוצרים, סימן מסחר, פרטיות או חוזה.", en: "Whether there is a claim: defamation, copyright, trademark, privacy or contract." },
    },
    {
      name: { he: "פעולה", en: "Act" },
      platform: { he: "דיווח, ערעור או הודעת הסרה, לפי הנהלים של הפלטפורמה.", en: "A report, an appeal or a takedown notice, under the platform's procedures." },
      legal: { he: "מכתב דרישה, ובמידת הצורך פנייה לבית המשפט.", en: "A demand letter and, where needed, court proceedings." },
    },
    {
      name: { he: "החלטה", en: "Decide" },
      platform: { he: "מה עושים קודם, באיזה סדר ובאיזו עלות — מוסבר מראש.", en: "What to do first, in what order and at what cost — explained up front." },
      legal: { he: "בלי הבטחה לתוצאה: אומרים במה זה תלוי.", en: "No promised outcome: you hear what it depends on." },
    },
  ],
};

/* ──────────────────────── Two rings of services ─────────────────────── */

export const RINGS = [
  {
    key: "online",
    title: { he: "בעיות נפוצות ברשת", en: "Common online problems" },
    sub: { he: "פרסום פוגעני, ביקורות כוזבות, חשבון שנחסם, תוכן שהועתק.", en: "Harmful posts, fake reviews, blocked accounts, copied content." },
    paths: ["/practice-areas/internet-defamation", "/practice-areas/user-blocking", "/practice-areas/copyright-digital-content"],
  },
  {
    key: "business",
    title: { he: "הגנה על העסק הדיגיטלי", en: "Protecting the digital business" },
    sub: { he: "", en: "" },
    paths: [
      "/practice-areas/trademarks",
      "/practice-areas/terms-of-use",
      "/practice-areas/ai-and-law",
      "/practice-areas/intellectual-property",
      "/practice-areas/technology-internet-law",
    ],
  },
] as const;

/** Areas kept at their URLs but outside the two rings. */
export const MARGIN_AREAS = [
  { path: "/practice-areas/commercial-litigation", label: { he: "ליטיגציה מסחרית", en: "Commercial litigation" } },
  { path: "/practice-areas/accessibility-compliance", label: { he: "נגישות אתרים", en: "Website accessibility" } },
];

/* ─────────────────── Per-service two-track content ─────────────────── */

export interface ServiceTracks {
  platform: BiList;
  legal: BiList;
  prepare: BiList;
  depends: Bi;
}

export const SERVICE_TRACKS: Record<string, ServiceTracks> = {
  "/practice-areas/internet-defamation": {
    platform: {
      he: [
        "דיווח לפלטפורמה לפי סעיף המדיניות הרלוונטי: הטרדה, התחזות, מידע כוזב או פגיעה בפרטיות.",
        "בקשה להסרה מתוצאות החיפוש של Google, כשהתוכן עומד בתנאי הטפסים שלה.",
        "פנייה למנהל האתר או הקבוצה שבה פורסם התוכן.",
      ],
      en: [
        "A report to the platform under the relevant policy: harassment, impersonation, false information or privacy.",
        "A request to remove results from Google Search, where the content meets the conditions of its forms.",
        "A request to the operator of the site or group where it was posted.",
      ],
    },
    legal: {
      he: [
        "מכתב דרישה למפרסם, עם דרישה להסרה.",
        "בקשה לבית המשפט לצו להסרת הפרסום, ובמקרים מתאימים לחשיפת פרטי מפרסם אנונימי.",
        "תביעה לפי חוק איסור לשון הרע.",
      ],
      en: [
        "A demand letter to the publisher, asking for removal.",
        "An application to court for a removal order and, where appropriate, for disclosure of an anonymous poster's details.",
        "A claim under the Prohibition of Defamation Law.",
      ],
    },
    prepare: {
      he: ["קישור לכל פרסום, וצילום מסך שבו רואים תאריך ושם משתמש.", "מתי ראיתם את הפרסום לראשונה.", "מה כבר נעשה: דיווח, תגובה או פנייה למפרסם."],
      en: ["A link to each post, and a screenshot that shows the date and the username.", "When you first saw it.", "What has been done so far: a report, a reply or a message to the publisher."],
    },
    depends: {
      he: "זה תלוי בתוכן הפרסום, בפלטפורמה, בזהות המפרסם ובהגנות שעומדות לו. לכן אין כאן הבטחה להסרה או ללוח זמנים.",
      en: "It depends on what was posted, the platform, who posted it and the defences open to them. So there is no promise of removal or of a timeline.",
    },
  },
  "/practice-areas/user-blocking": {
    platform: {
      he: [
        "ערעור בערוץ הרשמי של הפלטפורמה, עם הפניה לסעיף המדיניות שעל פיו נחסם החשבון.",
        "השלמת אימות זהות או בעלות על העסק, כשזו הסיבה לחסימה.",
        "ערוצי הפנייה לעסקים ולמפרסמים, כשהם זמינים.",
      ],
      en: [
        "An appeal through the platform's official channel, citing the policy the account was blocked under.",
        "Completing identity or business verification, where that is the reason for the block.",
        "Business and advertiser support channels, where they are available.",
      ],
    },
    legal: {
      he: ["פנייה משפטית לפלטפורמה, על בסיס תנאי השימוש והדין החל.", "בחינת הליך בבית משפט בישראל, כשהחסימה פוגעת בפעילות העסק."],
      en: ["A legal letter to the platform, based on its terms of service and the applicable law.", "Assessing proceedings in an Israeli court, where the block harms the business."],
    },
    prepare: {
      he: ["שם החשבון או קישור לדף העסק.", "הודעת החסימה כפי שהתקבלה, ותאריך.", "ערעורים שכבר הוגשו ותשובות שהתקבלו.", "האם יש חשבון מודעות מקושר."],
      en: ["The account name or a link to the business page.", "The block notice as received, and its date.", "Appeals already filed and any replies.", "Whether an ad account is linked."],
    },
    depends: {
      he: "פלטפורמות פועלות לפי נהלים משלהן, ואין דרך להבטיח החזרה של חשבון או לוח זמנים.",
      en: "Platforms follow their own procedures, and no one can guarantee an account will be restored, or when.",
    },
  },
  "/practice-areas/copyright-digital-content": {
    platform: {
      he: ["הודעת הסרה בגין הפרת זכויות יוצרים, בטופס של הפלטפורמה (למשל לפי DMCA).", "דיווח על העתקה בחנויות ובפלטפורמות מסחר.", "תיעוד של מועד הפרסום המקורי."],
      en: ["A copyright takedown notice through the platform's form (for example under the DMCA).", "Reporting copies on marketplaces and app stores.", "Documenting when the original was first published."],
    },
    legal: {
      he: ["מכתב דרישה למפר, עם דרישה להסרה ולפיצוי.", "תביעה לפי חוק זכות יוצרים, שמאפשר גם פיצוי ללא הוכחת נזק."],
      en: ["A demand letter asking for removal and compensation.", "A claim under the Copyright Act, which also allows compensation without proof of damage."],
    },
    prepare: {
      he: ["היצירה המקורית, וראיה למועד יצירתה או פרסומה.", "קישורים לשימוש שנעשה בלי רשות.", "האם ניתן אי פעם רישיון או אישור."],
      en: ["The original work, and evidence of when it was made or published.", "Links to the unauthorised use.", "Whether a licence or permission was ever given."],
    },
    depends: {
      he: "זה תלוי בשאלה אם היצירה מוגנת, מי בעל הזכויות, והאם עומדת למשתמש הגנה כמו שימוש הוגן.",
      en: "It depends on whether the work is protected, who owns it, and whether a defence such as fair use applies.",
    },
  },
  "/practice-areas/trademarks": {
    platform: {
      he: ["דיווח על הפרת סימן מסחר בטופסי הפלטפורמות ושוקי המסחר.", "תוכניות הגנת מותג של שוקי מסחר, כמו Amazon Brand Registry, כשהסימן רשום."],
      en: ["Trademark infringement reports through platform and marketplace forms.", "Marketplace brand-protection programmes, such as Amazon Brand Registry, once the mark is registered."],
    },
    legal: {
      he: ["רישום הסימן בישראל ובחו״ל, או התנגדות לבקשת רישום של אחר.", "מכתב דרישה, ותביעה בגין הפרת סימן מסחר או גניבת עין."],
      en: ["Registering the mark in Israel and abroad, or opposing someone else's application.", "A demand letter, and a claim for trademark infringement or passing off."],
    },
    prepare: {
      he: ["הסימן, ומספר בקשה או רישום אם יש.", "דוגמאות לשימוש של המתחרה, עם קישורים ותאריכים.", "ממתי הסימן בשימוש ובאילו מוצרים או שירותים."],
      en: ["The mark, and an application or registration number if there is one.", "Examples of the competitor's use, with links and dates.", "Since when you have used the mark, and for which goods or services."],
    },
    depends: {
      he: "זה תלוי ברישום, בדמיון בין הסימנים, בסוג המוצרים ובמשך השימוש של כל צד.",
      en: "It depends on registration, how similar the marks are, the goods involved and how long each side has used its mark.",
    },
  },
  "/practice-areas/ai-and-law": {
    platform: {
      he: [
        "תנאי השימוש של ספק ה-AI: למי שייכים התוצרים ומה מותר לעשות בהם.",
        "מנגנוני דיווח והסרה של פלטפורמות, כשתוצר AI מפר זכויות.",
        "אפשרויות של ספקים להחריג תוכן מאימון מודלים, כשהן קיימות.",
      ],
      en: [
        "The AI provider's terms: who owns the outputs and what you may do with them.",
        "Platform reporting and removal tools, where an AI output infringes rights.",
        "Provider options to exclude content from model training, where they exist.",
      ],
    },
    legal: {
      he: ["ניתוח זכויות יוצרים: האם התוצר מוגן, ולמי.", "חוזים ורישוי מול ספקים, לקוחות ועובדים.", "אכיפה, כשנעשה שימוש בתוכן שלכם בלי רשות."],
      en: ["Copyright analysis: whether the output is protected, and for whom.", "Contracts and licences with vendors, customers and staff.", "Enforcement, where your content was used without permission."],
    },
    prepare: {
      he: ["הכלים שבהם אתם משתמשים, ותוכנית המנוי.", "מה נוצר, איך, ומה החלק האנושי בתהליך.", "החוזים הקיימים מול לקוחות או ספקים."],
      en: ["The tools you use, and your subscription plan.", "What was created, how, and what the human part of the process was.", "Existing contracts with customers or vendors."],
    },
    depends: {
      he: "הדין בתחום עדיין מתפתח בישראל ובעולם. חלק מהתשובות הן הערכת סיכון, ולא קביעה סופית.",
      en: "The law here is still developing, in Israel and elsewhere. Some answers are a risk assessment rather than a final ruling.",
    },
  },
};

/* ─────────────────── Knowledge centre: articles by problem ─────────────────── */

const HUB_SLUGS: Record<ProblemKey, string[]> = {
  "harmful-post": [
    "internet-defamation-israel", "google-content-removal", "facebook-defamation", "whatsapp-defamation", "anonymous-defamation-disclosure",
    "instagram-tiktok-defamation", "share-like-defamation", "defamation-law-guide", "defamation-lawsuit-steps", "defamation-defenses",
    "libel-vs-slander", "defamation-compensation", "defamation-limitation", "defamation-lawsuit-costs", "workplace-defamation",
    "employer-reference-defamation", "neighbors-defamation", "divorce-defamation", "false-police-complaint", "defamation-warning-letter",
    "received-defamation-warning", "defamation-small-claims", "defamation-evidence", "defamation-injunction", "criminal-defamation",
    "defamation-precedents", "group-defamation", "free-speech-vs-reputation", "deceased-defamation", "republishing-defamation",
    "platform-admin-liability", "sued-for-defamation",
  ],
  "business-reputation": ["fake-google-reviews", "reputation-protection", "supplier-rating-defamation", "business-defamation", "review-blackmail", "competitor-defamation", "corporate-defamation"],
  "blocked-account": ["meta-account-blocking", "google-business-profile-suspended"],
  "copied-work": ["digital-content-protection", "acum-copyright-infringement", "social-media-copyright", "copyright-demand-letter-photo", "copied-content-removal"],
  "similar-trademark": ["trademark-clearance-checklist", "trademark-digital-protection", "trademark-registration-israel", "ai-trademark-registration"],
  "personal-data": ["privacy-amendment-13", "smart-glasses-privacy", "privacy-authority-annual-report-2025"],
  "digital-product": ["ip-ownership-startups", "ip-strategy-startups", "copyright-tech-teams", "website-terms-of-use", "nda-agreement"],
  "ai-content": ["ai-copyright-israel", "ai-generated-copyright", "ai-ip-ownership-2026", "ai-legal-liability", "ai-defamation", "deepfake-defamation"],
};

export const problemForArticle = (slug: string | undefined): ProblemKey | undefined =>
  slug ? (Object.keys(HUB_SLUGS) as ProblemKey[]).find((k) => HUB_SLUGS[k].includes(slug)) : undefined;

/** Service page each article links to: its problem's page, with a few closer matches. */
const ARTICLE_SERVICE: Record<string, string | null> = {
  "ip-ownership-startups": "/practice-areas/intellectual-property",
  "ip-strategy-startups": "/practice-areas/intellectual-property",
  "copyright-tech-teams": "/practice-areas/intellectual-property",
  "nda-agreement": null,
};
export const serviceForArticle = (slug: string): string | null =>
  slug in ARTICLE_SERVICE ? ARTICLE_SERVICE[slug] : problemByKey(problemForArticle(slug))?.path ?? null;

export const pick = <T extends Bi | BiList>(v: T, lang: Lang): T["he"] => (lang === "he" ? v.he : v.en);
