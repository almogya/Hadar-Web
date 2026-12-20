import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import ArticleFrame from "@/components/hy/ArticleFrame";
import { useLanguage } from "@/i18n/LanguageContext";

const he = {
  metaTitle: "משקפיים חכמים ופרטיות: עמדת הרשות להגנת הפרטיות | HY Law",
  metaDesc: "הרשות להגנת הפרטיות פרסמה טיוטת עמדה על משקפיים חכמים: מתי צילום עלול להיות עבירה, למה נורית חיווי לא מספיקה, ומה עסקים ומעסיקים צריכים לבדוק.",
  title: "משקפיים חכמים ופרטיות: מה הרשות להגנת הפרטיות אומרת למשתמשים ולעסקים",
  intro: "ב-13.12.2026 פרסמה הרשות להגנת הפרטיות, להערות הציבור, טיוטת עמדה רשמית בנושא משקפיים חכמים. לפי הרשות, צילום ללא הסכמה באמצעות המשקפיים, או שימוש בהם לזיהוי פנים בזמן אמת, עלולים להוביל לעונש של עד 5 שנות מאסר, לתביעות אזרחיות ולעיצומים כספיים על ארגונים. המסמך עדיין טיוטה, ואפשר להגיש עליו הערות עד 10.1.2027. הרשות מבהירה שהיא אינה מבקשת לאסור את השימוש במשקפיים, אלא לקבוע איך משתמשים בהם בלי לפגוע בפרטיות של אחרים.",
  sections: [
    {
      h2: "למה משקפיים חכמים שונים ממצלמה בטלפון",
      body: "לפי הרשות, המשקפיים נראים כמו משקפיים רגילים, ולכן הצילום בהם רציף וכמעט בלתי נראה. זה עלול להפוך מעקב אחר אנשים לשגרה ולשנות את הנורמות במרחב הציבורי והפרטי. הרשות מציינת שהסיכון הוא גם למי שמרכיב את המשקפיים, כי הם אוספים עליו מידע רב ורגיש במצבים יומיומיים ואינטימיים.",
    },
    {
      h2: "מה הרשות קובעת",
      body: `- **צילום ללא הסכמה מדעת:** צילום אדם ללא הסכמתו ברשות היחיד (למשל בביתו, בתא הלבשה או בשירותים ציבוריים), או צילום ממוקד שעלול להטריד אותו גם ברשות הרבים, הוא לפי הרשות הפרה של חוק הגנת הפרטיות (סעיפים 2(1) ו-2(3) לחוק הגנת הפרטיות, התשמ"א-1981). לפי הרשות, אלה עלולים להיות עבירה פלילית שדינה עד 5 שנות מאסר, ועוולה אזרחית שמאפשרת פיצוי ללא הוכחת נזק.
- **זיהוי פנים בזמן אמת:** שימוש במשקפיים לזיהוי פנים אוטומטי, גם על בסיס מידע ברשת, ללא הסכמה תקפה של המצולם, עלול לפי הרשות להיות פגיעה אסורה בפרטיות, כי הוא שולל מאדם את היכולת "להיטמע בהמון".
- **נורית חיווי אינה הסכמה:** לפי הרשות, התנהגות רגילה של עוברי אורח אינה הסכמה לצילום, ונורית חיווי דולקת אינה מספיקה כשלעצמה כדי ליידע אותם ולקבל הסכמה תקפה.
- **מקומות שבהם להימנע מצילום ללא הסכמה מפורשת:** בכל מקום שבו אדם סביר מצפה לפרטיות, ובהם בתי מגורים, חדרי הלבשה, שירותים ומקלחות, מוסדות רפואיים וטיפוליים, מצבים אינטימיים, בעת תשלום או פעולה עסקית רגישה, ובמקומות שבהם יש קטינים.
- **אחריות ארגונים ומעסיקים:** לפי הרשות, ארגון שמעבד מידע שנאסף במשקפיים בלי הסכמה תקפה, למשל למטרה מסחרית או לאימון מודלים, חשוף לעיצומים כספיים. עובד שמצלם לקוחות לפי דרישת המעסיק במצבים מטרידים עלול להיחשב מפר חוק, והארגון עלול לעמוד בפני סנקציות (סעיף 8(ד)(1) לחוק).`,
    },
    {
      h2: "מה זה אומר לעסק",
      body: `לפי הטיוטה, ככלל, ארגון שהמידע שנאסף במשקפיים מועבר למאגריו, ובכלל זה ארגון שדורש מעובדיו להשתמש בהם, ייחשב בעל שליטה במידע. כך גם מפעיל של אפליקציה שמיועדת לשימוש במשקפיים. המשמעות היא חובות של הגנת פרטיות רגילות: הסכמה של המשתמשים, יידוע ברור לפני רכישה, אבטחת מידע, שימוש במידע רק למטרה שלשמה נאסף וצמצום המידע. לפי הטיוטה, מאגר כזה יהיה על-פי רוב ברמת אבטחה בינונית או גבוהה, וייתכן שתחול חובה למנות ממונה על הגנת הפרטיות לפי תיקון 13.

הרשות ממליצה גם על עיצוב לפרטיות: לחסום עיבוד ביומטרי בזמן אמת, להגביל צילום במקומות סגורים או רגישים, ולשקול טשטוש אוטומטי של פנים.`,
    },
  ],
  checklist: [
    "לבדוק אם עובדים בעסק משתמשים במשקפיים חכמים בעבודה, ולמה.",
    "לקבוע נוהל כתוב: איפה אסור לצלם, ומתי נדרשת הסכמה מפורשת של הלקוח.",
    "לוודא שלא נשמר במערכות העסק מידע שצולם ללא הסכמה, ולקבוע מחיקה שלו.",
    "אם העסק מפתח אפליקציה או שירות למשקפיים: לחסום זיהוי פנים בזמן אמת כברירת מחדל ולבדוק טשטוש פנים.",
    "לבדוק את חובות אבטחת המידע ומינוי ממונה הגנת פרטיות לפי תיקון 13.",
    "לשקול הגשת הערות לטיוטה עד 10.1.2027 בשעה 12:00.",
  ],
  pitfalls: [
    "להניח שנורית החיווי במשקפיים מספיקה. לפי הרשות, היא לא מספיקה כשלעצמה.",
    "להניח שכל צילום ברשות הרבים מותר. לפי הרשות, צילום ממוקד שעלול להטריד אסור גם שם.",
    "להניח שהאחריות רק על העובד שצילם. לפי הרשות, גם הארגון חשוף לעיצומים.",
  ],
  faq: [
    { q: "האם מותר להשתמש במשקפיים חכמים בישראל?", a: "כן. הרשות אומרת שאינה מבקשת לאסור את השימוש, אבל צילום ללא הסכמה ברשות היחיד, צילום מטריד וזיהוי פנים ללא הסכמה עלולים להפר את החוק." },
    { q: "האם העמדה כבר מחייבת?", a: "זו טיוטה להערות הציבור, והנוסח הסופי עשוי להשתנות. היא משקפת את פרשנות הרשות לחוק הקיים, ולא חוק חדש." },
    { q: "איך מגישים הערות?", a: "בדוא\"ל לרשות להגנת הפרטיות עד 10.1.2027 בשעה 12:00, עם נושא המייל \"התייחסות למסמך בנושא היבטי פרטיות בשימוש במשקפיים חכמים\"." },
    { q: "מה כדאי למשתמש פרטי לעשות?", a: "הרשות ממליצה להכיר את מדיניות איסוף המידע של המכשיר לפני השימוש, לצמצם את המידע האישי שנחשף, ולהוריד את המשקפיים בעת פעולות אינטימיות, עסקאות כספיות, רכישת מוצרים רפואיים או צפייה בתוכן רגיש." },
  ],
  links: [
    { label: "הרשות להגנת הפרטיות: עמדה בנושא משקפיים חכמים (13.12.2026)", url: "https://www.gov.il/he/pages/smart-glasses" },
    { label: "טיוטה להערות הציבור: הגנת פרטיות בשימוש במשקפיים חכמים (PDF)", url: "https://www.gov.il/BlobFolder/reports/smart-glasses/he/Smart-glasses-2-PDFUA.pdf" },
    { label: "דף מידע לציבור ולארגונים (PDF)", url: "https://www.gov.il/BlobFolder/reports/smart-glasses/he/Smart-glasses.pdf" },
    { label: "חדשות law.co.il, 14.12.2026", url: "https://www.law.co.il/news/2026/12/14/israel-privacy-authority-smart-glasses-guidelines/" },
  ],
  disclaimer: "מאמר זה מספק מידע כללי בלבד ואינו מהווה ייעוץ משפטי. כל מקרה הוא ייחודי — מומלץ להתייעץ עם עורך דין לקבלת הנחיות המותאמות לנסיבות הספציפיות שלך.",
  backToInsights: "חזרה למאמרים",
  checklistTitle: "רשימת צעדים לעסק",
  pitfallsTitle: "טעויות נפוצות",
  faqTitle: "שאלות ותשובות",
};

const en = {
  metaTitle: "Smart Glasses and Privacy: The Israeli Privacy Protection Authority's Position | HY Law",
  metaDesc: "Israel's Privacy Protection Authority published a draft position on smart glasses: when recording may be an offence, why an indicator light is not enough, and what businesses and employers should check.",
  title: "Smart Glasses and Privacy: What Israel's Privacy Protection Authority Tells Users and Businesses",
  intro: "On 13.12.2026 Israel's Privacy Protection Authority published, for public comment, a formal draft position on smart glasses. According to the Authority, recording people without consent through the glasses, or using them for real-time facial recognition, may lead to up to 5 years' imprisonment, civil claims and financial sanctions on organisations. The document is still a draft, and comments may be submitted until 10.1.2027. The Authority makes clear that it does not seek to ban the use of the glasses, but to set out how they can be used without infringing other people's privacy.",
  sections: [
    {
      h2: "Why Smart Glasses Differ from a Phone Camera",
      body: "According to the Authority, the glasses look like ordinary glasses, so recording with them is continuous and almost invisible. This may make tracking people routine and change norms in public and private spaces. The Authority notes that the risk also extends to the wearer, because the glasses collect a great deal of sensitive information about them in everyday and intimate situations.",
    },
    {
      h2: "What the Authority Sets Out",
      body: `- **Recording without informed consent:** Recording a person without consent in a private domain (for example at home, in a changing room or in public toilets), or targeted recording that may harass them even in a public space, is in the Authority's view a breach of the Privacy Protection Law (sections 2(1) and 2(3) of the Privacy Protection Law, 5741-1981). According to the Authority, these may be a criminal offence punishable by up to 5 years' imprisonment, and a civil tort allowing compensation without proof of damage.
- **Real-time facial recognition:** Using the glasses for automatic facial recognition, including on the basis of information online, without the valid consent of the person recorded, may in the Authority's view be an unlawful invasion of privacy, because it denies a person the ability to "blend into the crowd".
- **An indicator light is not consent:** According to the Authority, the ordinary behaviour of passers-by is not consent to being recorded, and a lit indicator light is not enough on its own to inform them and obtain valid consent.
- **Places to avoid recording without explicit consent:** Anywhere a reasonable person expects privacy, including homes, changing rooms, toilets and showers, medical and therapeutic institutions, intimate situations, during a payment or sensitive business transaction, and places where minors are present.
- **Responsibility of organisations and employers:** According to the Authority, an organisation that processes information collected through the glasses without valid consent, for example for a commercial purpose or to train models, is exposed to financial sanctions. An employee who records customers at the employer's request in harassing situations may be considered to be breaking the law, and the organisation may face sanctions (section 8(d)(1) of the Law).`,
    },
    {
      h2: "What This Means for a Business",
      body: `Under the draft, as a rule, an organisation to whose databases the information collected through the glasses is transferred, including an organisation that requires its employees to use them, will be considered the controller of that information. The same applies to the operator of an app intended for use with the glasses. This means the usual privacy obligations: user consent, clear notice before purchase, information security, using the information only for the purpose for which it was collected, and data minimisation. Under the draft, such a database will usually be at a medium or high security level, and a duty to appoint a privacy protection officer under Amendment 13 may apply.

The Authority also recommends privacy by design: blocking real-time biometric processing, limiting recording in enclosed or sensitive places, and considering automatic face blurring.`,
    },
  ],
  checklist: [
    "Check whether employees use smart glasses at work, and why.",
    "Set a written procedure: where recording is prohibited, and when a customer's explicit consent is required.",
    "Make sure no information recorded without consent is kept in the business's systems, and set its deletion.",
    "If the business develops an app or service for the glasses: block real-time facial recognition by default and look into face blurring.",
    "Review the information security obligations and the appointment of a privacy protection officer under Amendment 13.",
    "Consider submitting comments on the draft by 10.1.2027 at 12:00.",
  ],
  pitfalls: [
    "Assuming the glasses' indicator light is enough. According to the Authority, it is not enough on its own.",
    "Assuming any recording in a public space is allowed. According to the Authority, targeted recording that may harass is prohibited there too.",
    "Assuming responsibility lies only with the employee who recorded. According to the Authority, the organisation is also exposed to sanctions.",
  ],
  faq: [
    { q: "Is it legal to use smart glasses in Israel?", a: "Yes. The Authority says it does not seek to ban their use, but recording without consent in a private domain, harassing recording and facial recognition without consent may breach the law." },
    { q: "Is the position already binding?", a: "It is a draft for public comment, and the final text may change. It reflects the Authority's interpretation of the existing law, not a new law." },
    { q: "How are comments submitted?", a: "By email to the Privacy Protection Authority by 10.1.2027 at 12:00, with the subject line set by the Authority (in Hebrew) on its page." },
    { q: "What should a private user do?", a: "The Authority recommends learning the device's data collection policy before use, minimising the personal information exposed, and taking the glasses off during intimate activities, financial transactions, buying medical products or viewing sensitive content." },
  ],
  links: [
    { label: "Privacy Protection Authority: position on smart glasses (13.12.2026, Hebrew)", url: "https://www.gov.il/he/pages/smart-glasses" },
    { label: "Draft for public comment: privacy protection in the use of smart glasses (PDF, Hebrew)", url: "https://www.gov.il/BlobFolder/reports/smart-glasses/he/Smart-glasses-2-PDFUA.pdf" },
    { label: "Information sheet for the public and organisations (PDF, Hebrew)", url: "https://www.gov.il/BlobFolder/reports/smart-glasses/he/Smart-glasses.pdf" },
    { label: "law.co.il news, 14.12.2026", url: "https://www.law.co.il/news/2026/12/14/israel-privacy-authority-smart-glasses-guidelines/" },
  ],
  disclaimer: "This article provides general information only and does not constitute legal advice. Each situation is unique — consult with a qualified attorney for guidance specific to your circumstances.",
  backToInsights: "Back to Insights",
  checklistTitle: "Steps for a Business",
  pitfallsTitle: "Common Mistakes",
  faqTitle: "FAQ",
};

const DOMAIN = "https://ai-lawyer.co.il";
const SLUG = "smart-glasses-privacy";

const SmartGlassesPrivacyArticle = () => {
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
    datePublished: "2026-12-20",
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

export default SmartGlassesPrivacyArticle;
