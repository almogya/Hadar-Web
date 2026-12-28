import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import ArticleFrame from "@/components/hy/ArticleFrame";
import { useLanguage } from "@/i18n/LanguageContext";

const he = {
  metaTitle: "דוח הרשות להגנת הפרטיות לשנת 2025: מה זה אומר לעסקים | HY Law",
  metaDesc: "הרשות להגנת הפרטיות פרסמה את דוח הפעילות שלה לשנת 2025. מה הרשות אכפה, באילו מגזרים היא פותחת בפיקוח, ומה כדאי לבדוק בעסק כבר עכשיו.",
  title: "מה מלמד דוח הרשות להגנת הפרטיות לשנת 2025 את מי שמנהל אתר או עסק",
  intro: "ב-21.12.2026 פרסמה הרשות להגנת הפרטיות את דוח הפעילות שלה לשנת 2025. זו השנה שבה נכנס לתוקף תיקון 13 לחוק הגנת הפרטיות, והדוח מראה שהרשות הקדישה אותה בעיקר להיערכות לסמכויות החדשות. מי שמחזיק מידע אישי של לקוחות יכול ללמוד ממנו במה הרשות מתמקדת ומה היא מצפה לראות.",
  sections: [
    {
      h2: "הנתונים המרכזיים",
      body: `- **אכיפה מנהלית:** ב-2025 נפתחו 140 תיקים, וטופלו וסוימו 427 תיקים שנפתחו לפני תיקון 13 (עמ' 16–17).
- **קנסות:** פורסמו 34 החלטות על הפרות, וסך הקנסות המנהליים הוא כ-305,000 ש"ח (עמ' 16–17). לפי הדוח, מכניסת תיקון 13 לתוקף (14.8.2025) ועד סוף 2025 לא הוטלו עיצומים כספיים מכוח התיקון (עמ' 45).
- **פיקוח רוחב:** אחרי כניסת התיקון פתחה הרשות פיקוח על 244 גופים בחמישה מגזרים: 81 רשויות מקומיות, 50 אתרי סחר מקוון, 50 צהרונים, 34 אפליקציות ו-29 מכוני בדיקות גנטיות (עמ' 26–27).
- **פניות ציבור:** 2,055 פניות ב-2025, לעומת 1,493 ב-2024, עלייה של כ-38% (עמ' 37).
- **רישום מאגרים:** מאז כניסת התיקון הוגשו 168 בקשות רישום ו-775 בקשות למחיקת מאגר מהפנקס, ונמסרו 274 הודעות על מאגרים שאינם חייבים ברישום (עמ' 23).
- **אכיפה פלילית:** נפתחו 9 תיקי חקירה בחשד לשימוש או סחר במאגרי מידע שלא כדין, ו-2 תיקים הועברו לפרקליטות (עמ' 24–25).`,
    },
    {
      h2: "מה זה אומר לעסק קטן או לבעל אתר",
      body: `אתרי סחר מקוון ואפליקציות נמצאים ברשימת המגזרים שבפיקוח. לפי הדוח, הרשות עוברת מאכיפה רכה לשימוש בכלים מנהליים משמעותיים, כולל עיצומים כספיים במקרים המתאימים (עמ' 27). בפיקוח הרוחב נוספו דרישות להצגת "מסמכים מאמתים ותוצרים תפעוליים", מעבר להצהרות הארגון (עמ' 27).

ההחלטות שמתוארות בדוח חוזרות על כמה נושאים: הסדרת ההתקשרות עם ספק חיצוני, שימוש במידע למטרה אחרת (למשל דיוור ישיר) ואיסוף מידע בלי ההודעה שנדרשת לפי סעיף 11 לחוק (עמ' 17–20, 38). בתיק של חברת אורבנט נקבע שספק שרתים "נחשב 'מחזיק' במאגר המידע, גם כאשר התוכן מוצפן ומפתח ההצפנה אינו ברשותו", ושהיות העסק "עסק של אדם יחיד" אינה מבטלת את החובות לפי החוק והתקנות (עמ' 21).`,
    },
  ],
  checklist: [
    "לבדוק אם המאגר עדיין חייב ברישום אחרי תיקון 13, או שנדרשת רק הודעה לרשות.",
    "לבדוק שבכל טופס באתר יש הודעה לפי סעיף 11: למה המידע נאסף, אם חובה למסור אותו ולמי הוא יועבר.",
    "לוודא שמידע שנאסף לשירות אחד לא משמש לדיוור ישיר בלי בסיס לכך.",
    "להסדיר בכתב את ההתקשרות עם כל ספק חיצוני שמחזיק או מעבד את המידע, כולל אחסון ושרתים.",
    "להחזיק נוהל אבטחה כתוב, מסמך מבנה מאגר, ניהול הרשאות ושמירת לוגים, גם בעסק קטן (עמ' 21).",
    "להכין נוהל לדיווח מיידי לרשות על אירוע אבטחה חמור.",
    "אם העסק פועל באחד המגזרים שבפיקוח, להכין מראש את המסמכים שמראים עמידה בחובות.",
  ],
  pitfalls: [
    "להניח שעסק קטן או עסק של אדם אחד פטור. בתיק אורבנט נקבע אחרת.",
    "להניח שהצפנה פוטרת את ספק האחסון מחובות. לפי הדוח, ספק השרתים נחשב \"מחזיק\" במאגר.",
    "להסתפק בהצהרה כללית על עמידה בחוק. בפיקוח הרשות מבקשת לראות מסמכים.",
    "להשתמש ברשימת לקוחות לדיוור בלי לבדוק אם ההודעה באיסוף כיסתה את השימוש הזה.",
  ],
  faq: [
    { q: "האם הרשות כבר מטילה עיצומים כספיים מכוח תיקון 13?", a: "כן, מ-2026. לפי הדוח, עד סוף 2025 לא הוטלו עיצומים מכוח התיקון, והקנסות שפורסמו ניתנו בתיקים שנפתחו לפניו. ב-21.7.2026 הטילה הרשות, לראשונה מאז כניסת התיקון לתוקף, עיצום של 256,000 ש\"ח על קופת חולים מאוחדת בגין אי-דיווח מיידי על אירוע אבטחה חמור. אחריו פרסמה הרשות עיצומים של 64,000 ש\"ח על עיריית בית שמש (16.9.2026) ושל 256,000 ש\"ח על מנורה מבטחים ביטוח (22.10.2026)." },
    { q: "על מה הציבור מתלונן הכי הרבה?", a: "לפי הדוח, התלונות עוסקות בעיקר באבטחת מידע, בזכות לעיין במידע, בדיוור ישיר ובמצלמות אבטחה (עמ' 37–38)." },
    { q: "האם האתר שלי ייבדק?", a: "הדוח מתאר פיקוח על 50 אתרי סחר מקוון ו-34 אפליקציות. הוא לא אומר אילו גופים נבחרו, ולכן כדאי להיערך לבדיקה בכל מקרה." },
  ],
  links: [
    { label: "הרשות להגנת הפרטיות, דוח פעילות 2025", url: "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/annual-report-201225/he/anual-report-2025.pdf" },
    { label: "הרשות להגנת הפרטיות, הודעה על העיצום הכספי על קופת חולים מאוחדת (21.7.2026)", url: "https://www.gov.il/he/pages/21072026-1" },
    { label: "law.co.il, עדכון חדשות על הדוח", url: "https://www.law.co.il/news/2026/12/21/israeli-privacy-authority-2025-annual-report/" },
  ],
  disclaimer: "מאמר זה מספק מידע כללי בלבד ואינו מהווה ייעוץ משפטי. כל מקרה הוא ייחודי — מומלץ להתייעץ עם עורך דין לקבלת הנחיות המותאמות לנסיבות הספציפיות שלך.",
  backToInsights: "חזרה למאמרים",
  checklistTitle: "רשימת צעדים",
  pitfallsTitle: "טעויות נפוצות",
  faqTitle: "שאלות ותשובות",
};

const en = {
  metaTitle: "Israel's Privacy Protection Authority 2025 Report: What It Means for Businesses | HY Law",
  metaDesc: "Israel's Privacy Protection Authority published its 2025 activity report. What the Authority enforced, which sectors it is supervising, and what a business should check now.",
  title: "What the Privacy Protection Authority's 2025 Report Teaches Website and Business Owners",
  intro: "On 21.12.2026 Israel's Privacy Protection Authority published its activity report for 2025. This was the year Amendment 13 to the Privacy Protection Law took effect, and the report shows that the Authority spent it mainly preparing for its new powers. Anyone who holds customers' personal data can learn from it what the Authority focuses on and what it expects to see.",
  sections: [
    {
      h2: "Key Figures",
      body: `- **Administrative enforcement:** 140 files were opened in 2025, and 427 files opened before Amendment 13 were handled and closed (pp. 16–17).
- **Fines:** 34 decisions on breaches were published, and administrative fines totalled about NIS 305,000 (pp. 16–17). According to the report, from Amendment 13's entry into force (14.8.2025) to the end of 2025, no monetary sanctions were imposed under the amendment (p. 45).
- **Sector-wide supervision:** After the amendment took effect, the Authority opened supervision of 244 bodies in five sectors: 81 local authorities, 50 e-commerce sites, 50 after-school programmes, 34 apps and 29 genetic testing labs (pp. 26–27).
- **Public inquiries:** 2,055 inquiries in 2025, against 1,493 in 2024, an increase of about 38% (p. 37).
- **Database registration:** Since the amendment, 168 registration requests and 775 requests to delete a database from the register were filed, and 274 notices were given on databases that do not require registration (p. 23).
- **Criminal enforcement:** 9 investigation files were opened on suspicion of unlawful use of or trade in databases, and 2 files were passed to the State Attorney's Office (pp. 24–25).`,
    },
    {
      h2: "What This Means for a Small Business or Website Owner",
      body: `E-commerce sites and apps are among the sectors under supervision. According to the report, the Authority is moving from soft enforcement to significant administrative tools, including monetary sanctions where appropriate (p. 27). In sector-wide supervision, requirements were added to present "verifying documents and operational outputs", beyond the organisation's own declarations (p. 27).

The decisions described in the report return to a few themes: putting the engagement with an outside supplier in order, using data for another purpose (for example direct marketing), and collecting data without the notice required under section 11 of the Law (pp. 17–20, 38). In the Urbanet case it was held that a server provider "is considered a 'holder' of the database, even when the content is encrypted and the encryption key is not in its possession", and that being a "sole-proprietor business" does not remove the obligations under the Law and the regulations (p. 21).`,
    },
  ],
  checklist: [
    "Check whether the database still requires registration after Amendment 13, or only a notice to the Authority.",
    "Check that every form on the site carries a section 11 notice: why the data is collected, whether providing it is mandatory, and to whom it will be passed.",
    "Make sure data collected for one service is not used for direct marketing without a basis for it.",
    "Put in writing the engagement with every outside supplier that holds or processes the data, including hosting and servers.",
    "Keep a written security procedure, a database structure document, access management and log retention, even in a small business (p. 21).",
    "Prepare a procedure for immediately reporting a serious security incident to the Authority.",
    "If the business operates in one of the supervised sectors, prepare in advance the documents that show compliance.",
  ],
  pitfalls: [
    "Assuming a small business or a one-person business is exempt. In the Urbanet case it was held otherwise.",
    "Assuming encryption exempts the hosting provider from obligations. According to the report, the server provider is considered a \"holder\" of the database.",
    "Relying on a general declaration of compliance. In supervision, the Authority asks to see documents.",
    "Using a customer list for marketing without checking whether the notice at collection covered that use.",
  ],
  faq: [
    { q: "Is the Authority already imposing monetary sanctions under Amendment 13?", a: "Yes, since 2026. According to the report, no sanctions were imposed under the amendment by the end of 2025, and the fines published were in files opened before it. On 21.7.2026 the Authority imposed, for the first time since the amendment took effect, a NIS 256,000 sanction on Meuhedet health fund for failing to report a serious security incident immediately. After that the Authority published sanctions of NIS 64,000 on the Beit Shemesh municipality (16.9.2026) and NIS 256,000 on Menora Mivtachim Insurance (22.10.2026)." },
    { q: "What does the public complain about most?", a: "According to the report, complaints mainly concern information security, the right to access data, direct marketing and security cameras (pp. 37–38)." },
    { q: "Will my site be inspected?", a: "The report describes supervision of 50 e-commerce sites and 34 apps. It does not say which bodies were chosen, so it is worth preparing for an inspection in any case." },
  ],
  links: [
    { label: "Privacy Protection Authority, 2025 activity report (Hebrew)", url: "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/annual-report-201225/he/anual-report-2025.pdf" },
    { label: "Privacy Protection Authority, notice of the monetary sanction on Meuhedet (21.7.2026, Hebrew)", url: "https://www.gov.il/he/pages/21072026-1" },
    { label: "law.co.il news item on the report (Hebrew)", url: "https://www.law.co.il/news/2026/12/21/israeli-privacy-authority-2025-annual-report/" },
  ],
  disclaimer: "This article provides general information only and does not constitute legal advice. Each situation is unique — consult with a qualified attorney for guidance specific to your circumstances.",
  backToInsights: "Back to Insights",
  checklistTitle: "Steps to Take",
  pitfallsTitle: "Common Mistakes",
  faqTitle: "FAQ",
};

const DOMAIN = "https://ai-lawyer.co.il";
const SLUG = "privacy-authority-annual-report-2025";

const PrivacyAuthorityReport2025Article = () => {
  const { lang } = useLanguage();
  const t = lang === "he" ? he : en;
  const isHe = lang === "he";
  const articleUrl = `${DOMAIN}/${lang}/insights/${SLUG}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.title,
    description: t.metaDesc,
    inLanguage: lang,
    datePublished: "2026-12-28",
    // No personal byline: published by the firm (see ArticleFrame).
    author: { "@type": "Organization", name: "HY Law Offices", url: `${DOMAIN}/${lang}` },
    publisher: { "@type": "Organization", name: "HY Law Offices", logo: { "@type": "ImageObject", url: `${DOMAIN}/logo.webp` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isHe ? "דף הבית" : "Home", item: `${DOMAIN}/${lang}` },
      { "@type": "ListItem", position: 2, name: isHe ? "מאמרים" : "Insights", item: `${DOMAIN}/${lang}/insights` },
      { "@type": "ListItem", position: 3, name: t.title, item: articleUrl },
    ],
  };

  return (
    <Layout bleed>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SEOHead
        title={en.metaTitle}
        description={en.metaDesc}
        titleHe={he.metaTitle}
        descriptionHe={he.metaDesc}
        type="article"
      />
      <article>
        <ArticleFrame
          slug={SLUG}
          title={t.title}
          disclaimer={t.disclaimer}
          intro={t.intro}
          sections={t.sections.map((s) => ({ heading: s.h2, body: s.body }))}
          checklist={{ title: t.checklistTitle, items: t.checklist }}
          pitfalls={{ title: t.pitfallsTitle, items: t.pitfalls }}
          faq={{ title: t.faqTitle, items: t.faq }}
          links={t.links}
          backLabel={t.backToInsights}
        />
      </article>
    </Layout>
  );
};

export default PrivacyAuthorityReport2025Article;
