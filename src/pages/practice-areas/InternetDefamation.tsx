import { MessageSquareX, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PracticeAreaLayout from "@/components/PracticeAreaLayout";
import { useLanguage } from "@/i18n/LanguageContext";

const items = {
  en: [
    "Reports to platforms and removal requests",
    "Warning letters and responses to warning letters",
    "Temporary injunctions",
    "Defamation claims and representation of defendants",
    "Assessing courses of action against anonymous publications",
    "False reviews on Google and social networks",
    "Publications in WhatsApp and Facebook groups",
    "Private criminal complaints for defamation",
  ],
  he: [
    "דיווח לפלטפורמות ובקשות הסרה",
    "מכתבי התראה ומענה למכתבי התראה",
    "צווי מניעה זמניים",
    "תביעות לשון הרע וייצוג נתבעים",
    "בחינת דרכי פעולה מול פרסום אנונימי",
    "ביקורות שקריות בגוגל וברשתות",
    "פרסומים בקבוצות וואטסאפ ופייסבוק",
    "קובלנה פלילית בלשון הרע",
  ],
};

const guides = [
  { path: "/insights/defamation-limitation", titleHe: "התיישנות בתביעת לשון הרע בישראל: כמה זמן יש לך להגיש תביעה?" },
  { path: "/insights/received-defamation-warning", titleHe: "קיבלתם מכתב התראה על לשון הרע? איך מגיבים ומה לא לעשות" },
  { path: "/insights/defamation-warning-letter", titleHe: "מכתב התראה לפני תביעת לשון הרע: איך כותבים ומה חייב להיכלל?" },
  { path: "/insights/defamation-injunction", titleHe: "צו מניעה להסרת פרסום לשון הרע: מתי אפשר לקבל ואיך?" },
  { path: "/insights/anonymous-defamation-disclosure", titleHe: "איך חושפים גולש אנונימי שפרסם לשון הרע? מדריך מעשי" },
];

const InternetDefamation = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <PracticeAreaLayout
      icon={MessageSquareX}
      title="Internet Defamation Law"
      titleHe="לשון הרע ברשת"
      intro="A false review, a defamatory post or an anonymous attack online can harm your reputation and business. The firm advises on the available routes: platform reports, warning letters, injunctions and civil claims under the Prohibition of Defamation Law."
      introHe="פורסם עליכם ברשת משהו שעלול להשפיל אתכם או לפגוע בעסק או במקצוע שלכם? חוק איסור לשון הרע מאפשר לדרוש הסרה, תיקון ופיצוי. במקרים מסוימים אפשר לקבל פיצוי גם בלי להוכיח נזק, עד הסכום הקבוע בחוק."
      seoTitle="Internet Defamation Attorney Israel | Takedowns & Damages | HY Law"
      seoTitleHe="עורך דין לשון הרע ברשת | הסרת תוכן ותביעות | HY Law"
      seoDesc="Internet defamation in Israel: platform reports, warning letters, injunctions and civil claims under the Prohibition of Defamation Law."
      seoDescHe="פרסום פוגע או שקרי ברשת? דיווח לפלטפורמה, מכתב התראה, צו מניעה ותביעה לפי חוק איסור לשון הרע: מה בודקים, מה מכינים ומהם לוחות הזמנים."
      ctaTitle="Want us to review the publication?"
      ctaTitleHe={"פרסמו עליכם לשון הרע?\nההגנה על השם שלכם מתחילה כאן."}
      ctaDescHe="כתבו בקצרה מה פורסם, היכן ומתי נודע לכם עליו, והדביקו קישור לפרסום. צילומי מסך ומסמכים נבקש בהמשך, אם יהיה בהם צורך. נבדוק אילו מסלולים רלוונטיים ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/user-blocking", labelEn: "Business Profile Harm", labelHe: "פגיעה בפרופיל עסקי ברשת" },
        { path: "/practice-areas/copyright-digital-content", labelEn: "Copyright & Digital Content", labelHe: "זכויות יוצרים ותוכן דיגיטלי" },
        { path: "/practice-areas/commercial-litigation", labelEn: "Commercial Litigation", labelHe: "ליטיגציה מסחרית" },
      ]}
    >
      {isHe && (
        <>
          <p className="text-lg">ברוב המקרים מתחילים בתיעוד ובפנייה לפלטפורמה או למפרסם. רק אחר כך שוקלים הליך בבית משפט. תקופת ההתיישנות היא שבע שנים מיום הפרסום, אבל תוכן ברשת נמחק מהר, ולכן כדאי לתעד כבר עכשיו.</p>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מתי פרסום ברשת הוא לשון הרע</h2>
            <div className="space-y-4">
              <p>לשון הרע היא פרסום שעלול להשפיל אדם בעיני הבריות, לבזות אותו, או לפגוע בו במשרה, בעסק, במשלח היד או במקצוע. <strong className="text-foreground">"אדם" כולל גם תאגיד</strong>, ולכן גם עסק יכול לתבוע (חוק איסור לשון הרע, סעיף 1).</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">מה נחשב פרסום</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>הפרסום יכול להיות בכל אמצעי: פוסט, תגובה, ביקורת, הודעה, תמונה או סרטון (סעיף 2).</li>
                  <li>כדי שתקום עילה אזרחית, מספיק שהפרסום הגיע <strong className="text-foreground">לאדם אחד</strong> מלבד הנפגע (סעיף 7).</li>
                  <li><strong className="text-foreground">שיתוף</strong> של פוסט פוגע הוא פרסום של מי ששיתף. <strong className="text-foreground">לייק</strong> אינו פרסום (רע"א 1239/19 שאול נ' חברת ניידלי תקשורת, 8.1.2020).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">לא כל ביקורת היא לשון הרע.</strong> החוק מגן, בין השאר:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>על פרסום <strong className="text-foreground">אמת</strong> שיש בו <strong className="text-foreground">עניין ציבורי</strong>. צריך את שני התנאים (סעיף 14).</li>
                  <li>על פרסום <strong className="text-foreground">בתום לב</strong> בנסיבות שמפורטות בחוק. למשל, הבעת דעה על התנהגות בעניין ציבורי, או פרסום שנועד להגן על עניין אישי כשר (סעיף 15).</li>
                </ul>
              </div>
              <p>אם ביקורת שלילית מוגנת או לא, תלוי בעובדות ובנוסח המדויק.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">שלושה מסלולים, מהקל אל הכבד</h2>
            <div className="space-y-4">
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">1. דיווח לפלטפורמה</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>פייסבוק, אינסטגרם, גוגל, טיקטוק ואחרות מסירות תוכן שמפר את כללי התוכן שלהן.</li>
                  <li>הדיווח לא מחייב עורך דין, ולפעמים הוא המסלול המהיר ביותר.</li>
                  <li>ההחלטה נשארת בידי הפלטפורמה, לפי המדיניות שלה.</li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">2. מכתב התראה</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>פנייה למפרסם בדרישה להסיר את הפרסום, לפרסם תיקון או התנצלות, ולעיתים גם לשלם פיצוי.</li>
                  <li>הרבה מחלוקות נגמרות בשלב הזה.</li>
                  <li>אם המפרסם מתנצל או מתקן באותה דרך ובאותו היקף שבהם פרסם, בית המשפט רשאי להתחשב בכך כשהוא פוסק פיצוי (סעיף 19(4)).</li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">3. הליך בבית משפט: תביעה אזרחית לפי חוק איסור לשון הרע</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">פיצוי בלי להוכיח נזק:</strong> עד 50,000 ₪. הסכום צמוד למדד. אם הוכח שהפרסום נעשה <strong className="text-foreground">בכוונה לפגוע</strong>, אפשר לפסוק עד כפל הסכום (סעיף 7א). פיצוי בלי הוכחת נזק ניתן פעם אחת בלבד בשל אותה לשון הרע (סעיף 7א(ד)).</li>
                  <li><strong className="text-foreground">פיצוי לפי נזק שהוכח:</strong> מי שיכול להוכיח נזק, למשל הכנסה שאבדה, רשאי לתבוע לפי הנזק.</li>
                  <li><strong className="text-foreground">צווים:</strong> בית המשפט רשאי לצוות לפרסם תיקון, הכחשה או את פסק הדין, ולאסור את המשך ההפצה (סעיף 9).</li>
                  <li><strong className="text-foreground">צו מניעה זמני:</strong> בדחיפות אפשר לבקש צו כזה גם לפני סוף ההליך. בית המשפט שוקל בין השאר אם המבקש השתהה יתר על המידה (תקנה 95(ד)(3) לתקנות סדר הדין האזרחי, התשע"ט-2018).</li>
                  <li><strong className="text-foreground">תביעות קטנות:</strong> אפשרות לאדם פרטי, אבל לא לתאגיד (חוק בתי המשפט, סעיף 60(א)). שם ייצוג על ידי עורך דין מותר רק ברשות בית המשפט (סעיף 63(א)).</li>
                  <li><strong className="text-foreground">מישור פלילי:</strong> לשון הרע יכולה להיות גם עבירה, והנפגע רשאי להגיש <strong className="text-foreground">קובלנה</strong> פלילית פרטית (סעיפים 6 ו-8).</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">ומה אם הכותב אנונימי?</h2>
            <div className="space-y-4">
              <div>
                <p className="mb-2"><strong className="text-foreground">בישראל אין כיום מסלול אזרחי כללי שמחייב פלטפורמה לחשוף את זהותו של מפרסם אנונימי.</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>בית המשפט העליון קבע שבהיעדר הסדר בחקיקה אין אפשרות לתת צו כזה (רע"א 4447/07 מור נ' ברק אי.טי.סי, 25.3.2010), וההלכה עדיין בתוקף.</li>
                  <li>מנגנון חשיפה בחקיקה קיים רק בהפרת <strong className="text-foreground">זכויות יוצרים</strong> (חוק זכות יוצרים, סעיפים 60ב-60ה).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">מה עושים בכל זאת:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>הסרת התוכן;</li>
                  <li>תיעוד;</li>
                  <li>במקרים שמגיעים לכדי עבירה, כמו איומים, הטרדה או סחיטה: תלונה במשטרה.</li>
                </ul>
              </div>
              <p>לפעמים אפשר לזהות את המפרסם מהתוכן עצמו.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">קיבלתם מכתב התראה או תביעה?</h2>
            <div className="space-y-4">
              <p>גם הצד השני של המחלוקת צריך ייעוץ.</p>
              <ul className="list-disc ps-6 space-y-2">
                <li><strong className="text-foreground">מכתב התראה:</strong> כדאי לא להתעלם ממנו, וגם לא להגיב בפומבי לפני שבודקים.</li>
                <li><strong className="text-foreground">כתב תביעה:</strong> כתב הגנה בבית משפט השלום מוגש בדרך כלל בתוך <strong className="text-foreground">60 ימים</strong> מהיום שבו כתב התביעה הומצא לכם (תקנה 9(ב) לתקנות סדר הדין האזרחי). בהליכים מסוימים המועדים שונים.</li>
              </ul>
              <p>אחרי הבדיקה אפשר להחליט אם להסיר את הפרסום, לתקן אותו, להתנצל, או להתגונן על בסיס ההגנות שבחוק.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מה להכין לפני הפנייה</h2>
            <div className="space-y-4">
              <ul className="list-disc ps-6 space-y-2">
                <li><strong className="text-foreground">קישור</strong> לפרסום וצילום מסך שבו רואים את התאריך, את שם החשבון ואת הכתובת (URL);</li>
                <li><strong className="text-foreground">מי פרסם</strong>, אם ידוע, ו<strong className="text-foreground">היכן</strong>: קבוצה, דף, אתר, כמה חברים או צפיות;</li>
                <li><strong className="text-foreground">מתי פורסם</strong> ו<strong className="text-foreground">מתי נודע לכם</strong> עליו;</li>
                <li><strong className="text-foreground">התכתבות קודמת</strong> עם המפרסם או עם הפלטפורמה;</li>
                <li><strong className="text-foreground">פגיעה:</strong> ביטולים, פניות של לקוחות, ירידה בהכנסות, אם יש.</li>
              </ul>
              <p><strong className="text-foreground">המלצה מעשית:</strong> לא להגיב בפומבי ובהסלמה. תגובה כזו עלולה להגדיל את החשיפה לפרסום.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">דוגמאות למצבים שבהם המשרד מטפל</h2>
            <div className="space-y-4">
              <p className="text-sm"><em>הדוגמאות להמחשה בלבד. הן אינן תיקים של לקוחות.</em></p>
              <ul className="grid sm:grid-cols-2 gap-4">
                <li className="border border-border p-5"><strong className="text-foreground">פוסט בקבוצה שכונתית</strong> שמייחס לבעלת עסק "הונאה". בודקים אם יש כאן עובדה כוזבת או הבעת דעה, ושוקלים דיווח לפלטפורמה ומכתב התראה.</li>
                <li className="border border-border p-5"><strong className="text-foreground">ביקורת בגוגל</strong> על עסקה שלא התקיימה. בודקים מסלול הסרה מול גוגל, ואם הכותב ידוע, גם מכתב התראה.</li>
                <li className="border border-border p-5"><strong className="text-foreground">הודעה בקבוצת וואטסאפ</strong> שמפיצה טענה שקרית על אדם פרטי. התוכן נשמר אצל חברי הקבוצה, ולכן התיעוד חשוב. שוקלים מכתב התראה, ובמקרים המתאימים תביעה.</li>
                <li className="border border-border p-5"><strong className="text-foreground">מכתב התראה שהתקבל</strong> בעקבות ביקורת שכתבתם. בודקים את ההגנות, ושוקלים אם לתקן או להתגונן.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">איך המשרד עובד</h2>
            <div className="space-y-4">
              <ol className="list-decimal ps-6 space-y-2">
                <li><strong className="text-foreground">בחינה ראשונית</strong> של הפרסום, המועדים והראיות.</li>
                <li><strong className="text-foreground">המלצה על מסלול:</strong> פלטפורמה, מכתב התראה או הליך, עם הסבר על הסיכונים.</li>
                <li><strong className="text-foreground">ביצוע:</strong> ניסוח הפניות והמכתבים, וייצוג בהליך, אם יוחלט עליו.</li>
              </ol>
              <p><strong className="text-foreground">לא ניתן להבטיח הסרה או תוצאה.</strong> ההחלטה בידי הפלטפורמה או בית המשפט.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">שאלות נפוצות</h2>
            <dl className="space-y-6">
              <div>
                <dt className="mb-2"><strong className="text-foreground">כמה זמן יש לי להגיש תביעה?</strong></dt>
                <dd>שבע שנים מיום הפרסום (חוק ההתיישנות, התשי"ח-1958, סעיפים 5 ו-6). בגילוי מאוחר, בתנאי סעיף 8, התקופה מתחילה ביום שבו נודע לכם על הפרסום. בכל זאת כדאי לתעד ולפעול מוקדם.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">אפשר לחייב את גוגל או את פייסבוק לגלות מי כתב עליי?</strong></dt>
                <dd>בדרך כלל לא. לפי הלכת מור (רע"א 4447/07) אין מסלול אזרחי כללי לכך. הדגש הוא על הסרה ועל תיעוד.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">עסק יכול לתבוע לשון הרע?</strong></dt>
                <dd>כן. לפי החוק, "אדם" הוא גם תאגיד (סעיף 1). אבל בבית משפט לתביעות קטנות רק אדם פרטי רשאי לתבוע.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">כמה פיצוי אפשר לקבל?</strong></dt>
                <dd className="space-y-3">
                  <ul className="list-disc ps-6 space-y-2">
                    <li><strong className="text-foreground">בלי להוכיח נזק:</strong> עד 50,000 ₪, צמוד למדד, ועד כפל הסכום כשהוכחה כוונה לפגוע (סעיף 7א).</li>
                    <li><strong className="text-foreground">עם נזק מוכח:</strong> אפשר לתבוע לפי הנזק.</li>
                  </ul>
                  <p>הסכום נקבע בכל מקרה לפי נסיבותיו.</p>
                </dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">לייק או שיתוף הם פרסום?</strong></dt>
                <dd>שיתוף הוא פרסום, ולייק אינו פרסום (רע"א 1239/19).</dd>
              </div>
            </dl>
          </div>
        </>
      )}

      <div>
        <h2 className="text-2xl font-display font-semibold text-foreground mb-3">
          {isHe ? "עניינים אופייניים" : "Typical Matters"}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {(isHe ? items.he : items.en).map((item) => (
            <div key={item} className="flex items-start gap-2">
              <Check className="text-gold shrink-0 mt-0.5" size={16} />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {isHe && (
        <div>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מדריכים בנושא</h2>
          <ul className="list-disc ps-6 space-y-2">
            {guides.map((guide) => (
              <li key={guide.path}>
                <Link to={localePath(guide.path)} className="text-accent hover:underline">
                  {guide.titleHe}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PracticeAreaLayout>
  );
};

export default InternetDefamation;
