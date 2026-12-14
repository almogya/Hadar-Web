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
  { path: "/insights/defamation-limitation", titleHe: "התיישנות בתביעת לשון הרע בישראל: כמה זמן יש לך להגיש תביעה?", titleEn: "Limitation Period for a Defamation Claim in Israel: How Long Do You Have to File a Claim?" },
  { path: "/insights/received-defamation-warning", titleHe: "קיבלתם מכתב התראה על לשון הרע? איך מגיבים ומה לא לעשות", titleEn: "Received a Defamation Warning Letter? How to Respond and What Not to Do" },
  { path: "/insights/defamation-warning-letter", titleHe: "מכתב התראה לפני תביעת לשון הרע: איך כותבים ומה חייב להיכלל?", titleEn: "A Warning Letter Before a Defamation Claim: How to Write It and What Must Be Included?" },
  { path: "/insights/defamation-injunction", titleHe: "צו מניעה להסרת פרסום לשון הרע: מתי אפשר לקבל ואיך?", titleEn: "An Injunction to Remove a Defamatory Publication: When Can It Be Obtained and How?" },
  { path: "/insights/anonymous-defamation-disclosure", titleHe: "איך חושפים גולש אנונימי שפרסם לשון הרע? מדריך מעשי", titleEn: "How to Unmask an Anonymous User Who Published Defamation? A Practical Guide" },
];

const InternetDefamation = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <PracticeAreaLayout
      icon={MessageSquareX}
      title="Internet Defamation"
      titleHe="לשון הרע ברשת"
      intro="Has something been published about you online that may humiliate you or harm your business or profession? The Prohibition of Defamation Law allows you to demand removal, correction and compensation. In some cases, compensation can be obtained even without proving damage, up to the amount set in the law."
      introHe="פורסם עליכם ברשת משהו שעלול להשפיל אתכם או לפגוע בעסק או במקצוע שלכם? חוק איסור לשון הרע מאפשר לדרוש הסרה, תיקון ופיצוי. במקרים מסוימים אפשר לקבל פיצוי גם בלי להוכיח נזק, עד הסכום הקבוע בחוק."
      seoTitle="Internet Defamation Lawyer | Content Removal & Claims | HY Law"
      seoTitleHe="עורך דין לשון הרע ברשת | הסרת תוכן ותביעות | HY Law"
      seoDesc="A harmful or false publication online? A report to the platform, a warning letter, an injunction and a claim under the Prohibition of Defamation Law: what is checked, what is prepared and what the timelines are."
      seoDescHe="פרסום פוגע או שקרי ברשת? דיווח לפלטפורמה, מכתב התראה, צו מניעה ותביעה לפי חוק איסור לשון הרע: מה בודקים, מה מכינים ומהם לוחות הזמנים."
      ctaTitle={"Has defamation been published about you?\nProtecting your name starts here."}
      ctaDesc="Write briefly what was published, where, and when you learned about it, and paste a link to the publication. We will ask for screenshots and documents later, if they are needed. We will check which routes are relevant and get back to you. Contacting us does not create an attorney–client relationship. Do not send confidential information at this stage."
      ctaTitleHe={"פרסמו עליכם לשון הרע?\nההגנה על השם שלכם מתחילה כאן."}
      ctaDescHe="כתבו בקצרה מה פורסם, היכן ומתי נודע לכם עליו, והדביקו קישור לפרסום. צילומי מסך ומסמכים נבקש בהמשך, אם יהיה בהם צורך. נבדוק אילו מסלולים רלוונטיים ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/user-blocking", labelEn: "Business Profile Harm", labelHe: "פגיעה בפרופיל עסקי ברשת" },
        { path: "/practice-areas/copyright-digital-content", labelEn: "Copyright & Digital Content", labelHe: "זכויות יוצרים ותוכן דיגיטלי" },
        { path: "/practice-areas/commercial-litigation", labelEn: "Commercial Litigation", labelHe: "ליטיגציה מסחרית" },
      ]}
    >
      {isHe ? (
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
      ) : (
        <>
          <p className="text-lg">In most cases, you start with documentation and a request to the platform or to the publisher. Only after that do you consider court proceedings. The limitation period is seven years from the date of publication, but online content is deleted quickly, so it is worth documenting it now.</p>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">When an online publication is defamation</h2>
            <div className="space-y-4">
              <p>Defamation is a publication that may humiliate a person in the eyes of others, degrade them, or harm them in their position, business, occupation or profession. <strong className="text-foreground">A “person” also includes a corporation</strong>, so a business can also sue (Prohibition of Defamation Law, section 1).</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">What counts as a publication</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>The publication can be in any medium: a post, a comment, a review, a message, an image or a video (section 2).</li>
                  <li>For a civil cause of action to arise, it is enough that the publication reached <strong className="text-foreground">one person</strong> other than the injured party (section 7).</li>
                  <li><strong className="text-foreground">Sharing</strong> a harmful post is a publication by the person who shared it. A <strong className="text-foreground">like</strong> is not a publication (Civil Leave to Appeal 1239/19 Shaul v. Nidali Communications Ltd., 8.1.2020).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">Not every criticism is defamation.</strong> The law protects, among other things:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A <strong className="text-foreground">true</strong> publication that is of <strong className="text-foreground">public interest</strong>. Both conditions are needed (section 14).</li>
                  <li>A publication made <strong className="text-foreground">in good faith</strong> in the circumstances set out in the law. For example, expressing an opinion on conduct in a public matter, or a publication intended to protect a legitimate personal interest (section 15).</li>
                </ul>
              </div>
              <p>Whether a negative review is protected or not depends on the facts and on the exact wording.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Three routes, from the lightest to the heaviest</h2>
            <div className="space-y-4">
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">1. Reporting to the platform</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Facebook, Instagram, Google, TikTok and others remove content that violates their content rules.</li>
                  <li>Reporting does not require a lawyer, and sometimes it is the fastest route.</li>
                  <li>The decision remains with the platform, according to its policy.</li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">2. A warning letter</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A letter to the publisher demanding that they remove the publication, publish a correction or an apology, and sometimes also pay compensation.</li>
                  <li>Many disputes end at this stage.</li>
                  <li>If the publisher apologises or corrects in the same way and to the same extent as the original publication, the court may take this into account when awarding compensation (section 19(4)).</li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-2"><strong className="text-foreground">3. Court proceedings: a civil claim under the Prohibition of Defamation Law</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">Compensation without proof of damage:</strong> up to ILS 50,000. The amount is linked to the index. If it is proven that the publication was made <strong className="text-foreground">with intent to harm</strong>, up to double that amount may be awarded (section 7A). Compensation without proof of damage is given only once for the same defamation (section 7A(d)).</li>
                  <li><strong className="text-foreground">Compensation for proven damage:</strong> whoever can prove damage, for example lost income, may sue according to the damage.</li>
                  <li><strong className="text-foreground">Orders:</strong> the court may order the publication of a correction, a denial or the judgment, and prohibit further distribution (section 9).</li>
                  <li><strong className="text-foreground">Temporary injunction:</strong> in urgent cases, such an order can be requested even before the end of the proceedings. The court considers, among other things, whether the applicant delayed unduly (regulation 95(d)(3) of the Civil Procedure Regulations, 5779-2018).</li>
                  <li><strong className="text-foreground">Small claims:</strong> an option for a private individual, but not for a corporation (Courts Law, section 60(a)). There, representation by a lawyer is allowed only with the court's permission (section 63(a)).</li>
                  <li><strong className="text-foreground">Criminal level:</strong> defamation can also be an offence, and the injured party may file a private criminal <strong className="text-foreground">complaint (kovlana)</strong> (sections 6 and 8).</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">And what if the writer is anonymous?</h2>
            <div className="space-y-4">
              <div>
                <p className="mb-2"><strong className="text-foreground">In Israel there is currently no general civil route that obliges a platform to disclose the identity of an anonymous publisher.</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>The Supreme Court held that in the absence of a statutory arrangement, such an order cannot be given (Civil Leave to Appeal 4447/07 Mor v. Barak I.T.C., 25.3.2010), and the ruling is still in force.</li>
                  <li>A statutory disclosure mechanism exists only for infringement of <strong className="text-foreground">copyright</strong> (Copyright Law, sections 60B–60E).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">What can still be done:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Removal of the content;</li>
                  <li>Documentation;</li>
                  <li>In cases that amount to an offence, such as threats, harassment or extortion: a complaint to the police.</li>
                </ul>
              </div>
              <p>Sometimes the publisher can be identified from the content itself.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Received a warning letter or a claim?</h2>
            <div className="space-y-4">
              <p>The other side of the dispute also needs advice.</p>
              <ul className="list-disc ps-6 space-y-2">
                <li><strong className="text-foreground">Warning letter:</strong> it is best not to ignore it, and also not to respond publicly before checking.</li>
                <li><strong className="text-foreground">Statement of claim:</strong> a statement of defence in the Magistrates' Court is usually filed within <strong className="text-foreground">60 days</strong> from the day the statement of claim was served on you (regulation 9(b) of the Civil Procedure Regulations). In some proceedings the deadlines are different.</li>
              </ul>
              <p>After the review, you can decide whether to remove the publication, correct it, apologise, or defend on the basis of the defences in the law.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">What to prepare before contacting us</h2>
            <div className="space-y-4">
              <ul className="list-disc ps-6 space-y-2">
                <li>A <strong className="text-foreground">link</strong> to the publication and a screenshot showing the date, the account name and the address (URL);</li>
                <li><strong className="text-foreground">Who published it</strong>, if known, and <strong className="text-foreground">where</strong>: a group, a page, a website, how many members or views;</li>
                <li><strong className="text-foreground">When it was published</strong> and <strong className="text-foreground">when you learned</strong> about it;</li>
                <li><strong className="text-foreground">Previous correspondence</strong> with the publisher or with the platform;</li>
                <li><strong className="text-foreground">Harm:</strong> cancellations, customer inquiries, a drop in income, if any.</li>
              </ul>
              <p><strong className="text-foreground">Practical recommendation:</strong> do not respond publicly or escalate. Such a response may increase the exposure of the publication.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Examples of situations the firm handles</h2>
            <div className="space-y-4">
              <p className="text-sm"><em>The examples are for illustration only. They are not client cases.</em></p>
              <ul className="grid sm:grid-cols-2 gap-4">
                <li className="border border-border p-5"><strong className="text-foreground">A post in a neighbourhood group</strong> that attributes “fraud” to a business owner. We check whether this is a false fact or an expression of opinion, and consider a report to the platform and a warning letter.</li>
                <li className="border border-border p-5"><strong className="text-foreground">A Google review</strong> about a transaction that never took place. We check a removal route with Google and, if the writer is known, also a warning letter.</li>
                <li className="border border-border p-5"><strong className="text-foreground">A message in a WhatsApp group</strong> spreading a false claim about a private individual. The content is stored with the group members, so documentation is important. We consider a warning letter and, in appropriate cases, a claim.</li>
                <li className="border border-border p-5"><strong className="text-foreground">A warning letter received</strong> following a review you wrote. We check the defences and consider whether to correct or to defend.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">How the firm works</h2>
            <div className="space-y-4">
              <ol className="list-decimal ps-6 space-y-2">
                <li><strong className="text-foreground">Initial review</strong> of the publication, the deadlines and the evidence.</li>
                <li><strong className="text-foreground">Recommendation of a route:</strong> the platform, a warning letter or proceedings, with an explanation of the risks.</li>
                <li><strong className="text-foreground">Execution:</strong> drafting the requests and letters, and representation in proceedings, if decided on.</li>
              </ol>
              <p><strong className="text-foreground">Removal or an outcome cannot be guaranteed.</strong> The decision is in the hands of the platform or the court.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Frequently asked questions</h2>
            <dl className="space-y-6">
              <div>
                <dt className="mb-2"><strong className="text-foreground">How long do I have to file a claim?</strong></dt>
                <dd>Seven years from the date of publication (Prescription Law, 5718-1958, sections 5 and 6). In the case of late discovery, under the conditions of section 8, the period begins on the day you learned of the publication. Even so, it is worth documenting and acting early.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">Can Google or Facebook be required to reveal who wrote about me?</strong></dt>
                <dd>Usually not. Under the Mor ruling (Civil Leave to Appeal 4447/07) there is no general civil route for this. The emphasis is on removal and documentation.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">Can a business sue for defamation?</strong></dt>
                <dd>Yes. Under the law, a “person” is also a corporation (section 1). But in the Small Claims Court only a private individual may sue.</dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">How much compensation can be obtained?</strong></dt>
                <dd className="space-y-3">
                  <ul className="list-disc ps-6 space-y-2">
                    <li><strong className="text-foreground">Without proof of damage:</strong> up to ILS 50,000, linked to the index, and up to double that amount when intent to harm is proven (section 7A).</li>
                    <li><strong className="text-foreground">With proven damage:</strong> you can sue according to the damage.</li>
                  </ul>
                  <p>The amount is determined in each case according to its circumstances.</p>
                </dd>
              </div>
              <div>
                <dt className="mb-2"><strong className="text-foreground">Is a like or a share a publication?</strong></dt>
                <dd>A share is a publication, and a like is not a publication (Civil Leave to Appeal 1239/19).</dd>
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

      {(
        <div>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">{isHe ? "מדריכים בנושא" : "Guides on this topic"}</h2>
          <ul className="list-disc ps-6 space-y-2">
            {guides.map((guide) => (
              <li key={guide.path}>
                <Link to={localePath(guide.path)} className="text-accent hover:underline">
                  {isHe ? guide.titleHe : guide.titleEn}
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
