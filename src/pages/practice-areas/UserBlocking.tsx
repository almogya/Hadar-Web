import { UserX, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PracticeAreaLayout from "@/components/PracticeAreaLayout";
import { useLanguage } from "@/i18n/LanguageContext";

const items = {
  en: [
    "False reviews on Google and social networks",
    "False statements published by competitors",
    "Pages and accounts impersonating a business",
    "Demands for payment in exchange for removing a review",
    "Appeals against the blocking or suspension of a business account",
    "Review of terms of use and legal steps against platforms",
    "Responding to content removal based on a copyright infringement claim",
    "Preserving digital assets and advertising accounts",
  ],
  he: [
    "ביקורות כוזבות בגוגל וברשתות החברתיות",
    "פרסומים כוזבים של מתחרים",
    "דפים וחשבונות שמתחזים לעסק",
    "דרישות תשלום תמורת הסרת ביקורת",
    "ערעורים על חסימה או השעיה של חשבון עסקי",
    "בחינת תנאי השימוש וצעדים משפטיים מול פלטפורמות",
    "מענה להסרת תוכן בטענת הפרת זכויות יוצרים",
    "שמירה על נכסים דיגיטליים וחשבונות פרסום",
  ],
};

const routesHe = [
  { what: "החשבון נחסם או הושעה", first: "ערעור בתוך הפלטפורמה", basis: "תנאי השימוש, שהם חוזה" },
  { what: "ביקורת כוזבת בגוגל או ברשת חברתית", first: "תיעוד, ודיווח לפלטפורמה", basis: "חוק איסור לשון הרע" },
  { what: "מתחרה מפרסם עליכם מידע לא נכון", first: "תיעוד, ומכתב התראה", basis: "חוק עוולות מסחריות, וגם חוק איסור לשון הרע" },
  { what: "דף או חשבון שמתחזה לעסק", first: "דיווח התחזות לפלטפורמה", basis: "גניבת עין לפי חוק עוולות מסחריות; סימן מסחר, אם רשום" },
  { what: "דרישת תשלום תמורת הסרת ביקורת", first: "תיעוד, ולא להיענות לפני בדיקה", basis: "עבירת סחיטה באיומים לפי חוק העונשין" },
];

const routesEn = [
  { what: "The account was blocked or suspended", first: "An appeal within the platform", basis: "The terms of use, which are a contract" },
  { what: "A false review on Google or a social network", first: "Documentation, and a report to the platform", basis: "Prohibition of Defamation Law" },
  { what: "A competitor publishes untrue information about you", first: "Documentation, and a warning letter", basis: "Commercial Torts Law, and also the Prohibition of Defamation Law" },
  { what: "A page or account impersonating the business", first: "An impersonation report to the platform", basis: "Passing off under the Commercial Torts Law; trademark, if registered" },
  { what: "A demand for payment in exchange for removing a review", first: "Documentation, and not responding before checking", basis: "The offence of extortion by threats under the Penal Law" },
];

const UserBlocking = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <PracticeAreaLayout
      icon={UserX}
      title="Blocked Business Account"
      titleHe="עורך דין לחסימת חשבון עסקי"
      intro="Has a platform blocked your account, page or business profile? Start with an appeal inside the platform; if it fails, legal steps are considered. This page also covers fake reviews and pages that impersonate a business."
      introHe="פלטפורמה חסמה לכם חשבון, דף או פרופיל עסקי? מתחילים בערעור בתוך הפלטפורמה, ואם הוא לא מצליח בוחנים צעדים משפטיים. העמוד עוסק גם בביקורות כוזבות ובדפים שמתחזים לעסק."
      seoTitle="Lawyer for Harm to a Business Profile | Reviews & Blocking | HY Law"
      seoTitleHe="עורך דין לחסימת חשבון עסקי: גוגל, פייסבוק ואינסטגרם"
      seoDesc="False reviews, a competitor's publication, an impersonating page or a blocked business account: what you can demand, what to do first and what to prepare."
      seoDescHe="החשבון העסקי נחסם או הושעה? מה מכינים לערעור, מתי יש טעם בצעד משפטי ומה עושים מול ביקורות כוזבות ודפים מתחזים."
      ctaTitle="Want us to review the harm to your profile?"
      ctaDesc="Write briefly what happened and when, and paste a link to the profile or the publication. We will ask for screenshots and messages from the platform later, if they are needed. We will check which routes are relevant and get back to you. Contacting us does not create an attorney–client relationship. Do not send confidential information at this stage."
      ctaTitleHe="רוצים שנבחן את הפגיעה בפרופיל?"
      ctaDescHe="כתבו בקצרה מה קרה ומתי, והדביקו קישור לפרופיל או לפרסום. צילומי מסך והודעות מהפלטפורמה נבקש בהמשך, אם יהיה בהם צורך. נבדוק אילו מסלולים רלוונטיים ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/internet-defamation", labelEn: "Internet Defamation", labelHe: "לשון הרע ברשת" },
        { path: "/practice-areas/trademarks", labelEn: "Trademarks", labelHe: "סימני מסחר" },
        { path: "/practice-areas/copyright-digital-content", labelEn: "Copyright & Digital Content", labelHe: "זכויות יוצרים ותוכן דיגיטלי" },
        { path: "/practice-areas/technology-internet-law", labelEn: "Technology & Internet Law", labelHe: "דיני טכנולוגיה ואינטרנט" },
      ]}
    >
      {isHe ? (
        <>
          <div className="space-y-4 text-lg">
            <ul className="list-disc ps-6 space-y-2">
              <li><strong>ביקורת כוזבת או פרסום כוזב של מתחרה:</strong> עשויים להיות לשון הרע, ובמקרה של מתחרה גם עוולה מסחרית. אפשר לדרוש בגינם הסרה ופיצוי.</li>
              <li><strong>חסימה של חשבון:</strong> זו החלטה של הפלטפורמה לפי תנאי השימוש שלה. מתחילים בערעור בתוך הפלטפורמה, ורק אם הוא לא הצליח בוחנים צעדים משפטיים.</li>
            </ul>
            <p>אי אפשר להבטיח שביקורת תוסר או שחשבון יוחזר.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">איזו פגיעה, איזה מסלול</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {routesHe.map((r) => (
                <div key={r.what} className="bg-section-alt border border-border p-6">
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">מה קרה</dt>
                      <dd className="font-semibold text-foreground">{r.what}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">הצעד הראשון</dt>
                      <dd>{r.first}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">הבסיס המשפטי האפשרי</dt>
                      <dd>{r.basis}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מה עושים כשהחשבון העסקי נחסם</h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>1. ערעור בתוך הפלטפורמה</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>חסימה או השעיה היא החלטה של הפלטפורמה לפי תנאי השימוש וכללי המדיניות שלה.</li>
                  <li>הצעד הראשון הוא כמעט תמיד הערעור או הבקשה לבדיקה מחדש שהפלטפורמה מציעה. בגוגל, למשל, יש מסלול ערעור על השעיה של פרופיל עסק (<a href="https://support.google.com/business/answer/4569145" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">דף העזרה של Google</a>).</li>
                  <li>שמרו את הודעת החסימה, ובדקו אם נקבע בה מועד לערעור.</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>2. בדיקה משפטית, אם הערעור נדחה</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong>תנאי השימוש הם חוזה.</strong> כשמדובר בחוזה אחיד, בית משפט רשאי לבטל או לשנות תנאי מקפח (חוק החוזים האחידים, התשמ"ג-1982, סעיפים 3 ו-19).</li>
                  <li><strong>לא תמיד צריך לתבוע בחו"ל.</strong> בית המשפט העליון ביטל כתניה מקפחת את התניה בתנאי השימוש של פייסבוק שחייבה לתבוע רק בקליפורניה (רע"א 5860/16 Facebook Inc נ' בן חמו, 31.5.2018).</li>
                  <li><strong>מה נבחן:</strong> אם החסימה הייתה מוצדקת נבחן בעיקר לפי תנאי השימוש וכללי הקהילה, ולפי מה שקרה בפועל בחשבון.</li>
                  <li><strong>הדין החל:</strong> איזה דין יחול, ישראלי או זר, תלוי בנוסח התנאים בתקופה הרלוונטית ובסוג המשתמש.</li>
                  <li><strong>חשבון פרטי:</strong> אותם עקרונות חלים גם על חשבון פרטי שנחסם.</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>3. מה אפשר להשיג</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>אין דרך להבטיח שחשבון יוחזר.</li>
                  <li>לפעמים החסימה תואמת את התנאים. אז נכון יותר להשקיע בשמירת הנכסים, כמו תוכן וחשבונות פרסום, ובבניית נוכחות חלופית.</li>
                </ul>
              </div>
              <p><strong>תוכן שהוסר בטענת הפרת זכויות יוצרים.</strong> אם תוכן הוסר מהחשבון בעקבות תלונה כזו, בדקו בהודעת ההסרה אם אפשר להשיב לתלונה (counter-notice). לפני כן כדאי לוודא שהזכויות בתוכן אכן שלכם.</p>
              <div className="space-y-3">
                <p><strong>כדי לצמצם נזק עוד לפני שקורה משהו:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>לפחות שני מנהלים לחשבון העסקי, ואימות דו-שלבי לכל אחד מהם;</li>
                  <li>גיבוי תקופתי של התוכן;</li>
                  <li>מסמכי העסק זמינים: רישום העסק, ואישור סימן מסחר, אם יש. בערעור הם יכולים להראות שהחשבון שלכם.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">ביקורות כוזבות ופרסומים של מתחרים</h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>לשון הרע נגד עסק</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>פרסום שעלול לפגוע באדם "בעסקו, במשלח ידו או במקצועו" הוא לשון הרע.</li>
                  <li>"אדם" לעניין זה כולל גם תאגיד (חוק איסור לשון הרע, סעיף 1). לכן גם חברה יכולה לתבוע בגלל ביקורת שקרית.</li>
                </ul>
                <p><strong>לא כל ביקורת שלילית היא לשון הרע.</strong> ביקורת אמיתית של לקוח, גם חריפה, עשויה להיות מוגנת, למשל:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>כשהיא אמת ויש בפרסומה עניין ציבורי (סעיף 14);</li>
                  <li>כשהיא נכתבה בתום לב באחת הנסיבות שבסעיף 15.</li>
                </ul>
                <p>שאלה מרכזית היא אם הכותב טען עובדה לא נכונה, למשל עסקה שלא התקיימה, או הביע דעה.</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>כשהכותב הוא מתחרה: חוק עוולות מסחריות</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong>האיסור:</strong> עוסק לא יפרסם מידע שהוא יודע, או שהיה עליו לדעת, שאינו נכון, על העסק, המקצוע, הנכס או השירות של עוסק אחר (סעיף 2).</li>
                  <li><strong>התחולה:</strong> החוק חל רק בין עוסקים. כלומר, כשהמפרסם פעל במהלך עסקו או בהקשר לעסקו, והפגיעה היא בעסק שלכם (סעיף 4).</li>
                  <li><strong>פיצוי בלי הוכחת נזק:</strong> עד 100,000 ₪ לכל עוולה. עוולות שנעשו במסכת אחת של מעשים נחשבות לעוולה אחת (סעיף 13).</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>דרישת תשלום תמורת ביקורת</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>איום לפרסם דבר, או להימנע מפרסומו, כדי להניע אדם לעשות מעשה, עלול להיות סחיטה באיומים. זו עבירה לפי סעיף 428 לחוק העונשין.</li>
                  <li>אם מישהו דורש תשלום, הנחה או הטבה כדי להסיר ביקורת או כדי לא לפרסם אותה: תעדו את הפנייה, אל תיענו לה לפני שבדקתם, ושקלו תלונה במשטרה.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">דף או חשבון שמתחזה לעסק שלכם</h2>
            <ul className="list-disc ps-6 space-y-2">
              <li><strong>דיווח לפלטפורמה:</strong> הצעד הראשון הוא דיווח על התחזות, לפי נוהל הדיווח של הפלטפורמה.</li>
              <li><strong>גניבת עין:</strong> אם מפעיל הדף הוא עוסק, ונראה שהמוצרים או השירותים שהוא מוכר הם שלכם, ייתכן שזו גניבת עין לפי חוק עוולות מסחריות (סעיף 1).</li>
              <li><strong>סימן מסחר:</strong> אם שם העסק או הלוגו רשומים כסימן מסחר, שימוש בהם בידי מי שאינו זכאי לכך עשוי להיות הפרה לפי פקודת סימני המסחר (סעיפים 1 ו-46).</li>
              <li><strong>תמונות שהועתקו:</strong> אם הדף משתמש בצילומים או בטקסטים שלכם, ייתכן שגם זכויות היוצרים שלכם הופרו (ר' <Link to={localePath("/practice-areas/copyright-digital-content")} className="text-accent hover:underline">עמוד זכויות יוצרים ותוכן דיגיטלי</Link>).</li>
              <li><strong>לקוחות שנפגעו:</strong> אם המתחזה גובה כסף מלקוחות בשם העסק, שקלו תלונה במשטרה. הזהירו את הלקוחות בערוצים הרשמיים של העסק.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מה להכין לפני הפנייה</h2>
            <div className="space-y-4">
              <ul className="list-disc ps-6 space-y-2">
                <li><strong>קישור</strong> לפרופיל, לביקורת, לפרסום או לדף המתחזה;</li>
                <li><strong>צילומי מסך</strong> שבהם רואים את התאריך ואת שם החשבון שפרסם;</li>
                <li><strong>הודעת החסימה או ההשעיה</strong>, כפי שהתקבלה, וכל התכתבות עם הפלטפורמה, כולל ערעורים שכבר הוגשו ותשובות שהתקבלו;</li>
                <li><strong>מסמכי העסק</strong> שמראים שהשם או החשבון שלכם;</li>
                <li><strong>בביקורת כוזבת:</strong> אם בדקתם ברישומים שלכם ולא מצאתם עסקה עם הכותב, ציינו זאת. אין צורך לשלוח רשימות לקוחות;</li>
                <li><strong>הפגיעה:</strong> ירידה בפניות, ביטולים או הכנסות שאבדו, אם אפשר להראות אותם.</li>
              </ul>
              <p><strong>המלצה מעשית:</strong> אם עונים לביקורת, עדיף תשובה קצרה ועניינית, בלי האשמות ובלי פרטים אישיים על הכותב או על לקוחות אחרים.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">דוגמאות למצבים שבהם המשרד מטפל</h2>
            <div className="space-y-4">
              <p className="text-sm"><em>הדוגמאות להמחשה בלבד. הן אינן תיקים של לקוחות.</em></p>
              <ul className="list-disc ps-6 space-y-3">
                <li><strong>מסעדה שקיבלה בתוך יומיים עשרות ביקורות של כוכב אחד</strong> מחשבונות חדשים, בלי שום עסקה מתועדת. בודקים דיווח לגוגל. אם יש סימנים שמתחרה עומד מאחורי הביקורות, שוקלים גם מכתב התראה.</li>
                <li><strong>נותן שירות שמתחרה כתב עליו בקבוצה מקצועית</strong> שהוא "לא מוסמך", בניגוד לעובדות. בודקים עילה לפי חוק עוולות מסחריות ולפי חוק איסור לשון הרע, ושוקלים מכתב התראה.</li>
                <li><strong>חשבון אינסטגרם שמשתמש בשם ובתמונות של חנות</strong> ומציע מבצעים בשמה. בודקים דיווח התחזות והפרת זכויות יוצרים בתמונות. אם יש לקוחות שנפגעו, שוקלים גם תלונה במשטרה.</li>
                <li><strong>פרופיל עסק בגוגל שהושעה</strong>, והערעור הראשון נדחה בלי הסבר. בודקים אם אפשר לבקש בדיקה נוספת ואילו מסמכים מראים שהעסק פעיל, ורק אחר כך שוקלים צעד משפטי.</li>
              </ul>
            </div>
          </div>

          <div className="bg-section-alt border border-border p-8">
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">איך המשרד עובד</h2>
            <div className="space-y-4">
              <ol className="list-decimal ps-6 space-y-2">
                <li><strong>אבחון:</strong> איזה סוג פגיעה, מה תועד ומה עוד אפשר לתעד, ומהם המועדים.</li>
                <li><strong>המלצה על מסלול:</strong> דיווח או ערעור בפלטפורמה, מכתב התראה או הליך, עם הסבר על הסיכונים.</li>
                <li><strong>ביצוע:</strong> ניסוח הפניות והמכתבים, וייצוג בהליך, אם יוחלט עליו.</li>
              </ol>
              <p><strong>לא ניתן להבטיח הסרה של ביקורת או החזרה של חשבון.</strong> ההחלטה בידי הפלטפורמה או בית המשפט.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">שאלות נפוצות</h2>
            <div className="space-y-6">
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>אפשר לחייב את גוגל להסיר ביקורת שקרית?</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>דיווח לגוגל נבחן לפי המדיניות של גוגל, וההחלטה בידיה.</li>
                  <li>אם הכותב ידוע, אפשר לפנות אליו במכתב התראה. במקרים המתאימים אפשר לתבוע אותו ולבקש צו.</li>
                </ul>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>עסק יכול לתבוע על ביקורת שקרית?</strong></h3>
                <p>כן. "אדם" בחוק איסור לשון הרע כולל גם תאגיד (סעיף 1). אבל בבית משפט לתביעות קטנות רק יחיד רשאי לתבוע, ולא חברה (חוק בתי המשפט, סעיף 60(א)).</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>מה ההבדל בין לשון הרע לעוולה מסחרית?</strong></h3>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-section-alt border border-border p-6">
                      <p className="font-semibold text-foreground mb-3">לשון הרע</p>
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>על מי חל</strong></dt>
                          <dd>כל מפרסם: לקוח, מתחרה או אדם אחר</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>פיצוי בלי הוכחת נזק</strong></dt>
                          <dd>עד 50,000 ₪, צמוד למדד (סעיף 7א)</dd>
                        </div>
                      </dl>
                    </div>
                    <div className="bg-section-alt border border-border p-6">
                      <p className="font-semibold text-foreground mb-3">עוולה מסחרית</p>
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>על מי חל</strong></dt>
                          <dd>רק עוסק שפעל במסגרת עסקו, נגד עוסק אחר</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>פיצוי בלי הוכחת נזק</strong></dt>
                          <dd>עד 100,000 ₪ לכל עוולה (חוק עוולות מסחריות, סעיף 13)</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <p>באותו מקרה ייתכנו שתי העילות. איך לנסח את התביעה נבחן לפי הנסיבות.</p>
                </div>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>צריך לתבוע פלטפורמה בינלאומית בחו"ל?</strong></h3>
                <p>לא בהכרח. בית המשפט העליון ביטל כתניה מקפחת את תניית השיפוט בקליפורניה שבתנאי השימוש של פייסבוק (רע"א 5860/16). אם כדאי לתבוע, ומה הסיכויים, נבחן לפי נוסח התנאים, לפי הדין שיחול ולפי הנסיבות.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>הערעור נדחה. זה סוף הדרך?</strong></h3>
                <div className="space-y-2">
                  <p>לא בהכרח.</p>
                  <ul className="list-disc ps-6 space-y-2">
                    <li>יש פלטפורמות שמאפשרות בדיקה נוספת. בגוגל, למשל, אפשר לבקש בדיקה נוספת אחרי שערעור על השעיית פרופיל עסק נדחה.</li>
                    <li>אחרי שמוצו המסלולים בפלטפורמה אפשר לבחון צעד משפטי. אין ודאות שבית משפט יורה להחזיר חשבון.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-4 text-lg">
            <ul className="list-disc ps-6 space-y-2">
              <li><strong>A false review, or a competitor's false publication:</strong> may be defamation, and in the case of a competitor also a commercial tort. You can demand removal and compensation for them.</li>
              <li><strong>Blocking of an account:</strong> this is the platform's decision under its terms of use. You start with an appeal within the platform, and only if it does not succeed do you consider legal steps.</li>
            </ul>
            <p>It cannot be guaranteed that a review will be removed or that an account will be reinstated.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Which harm, which route</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {routesEn.map((r) => (
                <div key={r.what} className="bg-section-alt border border-border p-6">
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">What happened</dt>
                      <dd className="font-semibold text-foreground">{r.what}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">The first step</dt>
                      <dd>{r.first}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-accent mb-1">The possible legal basis</dt>
                      <dd>{r.basis}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">What to do when a business account is blocked</h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>1. An appeal within the platform</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Blocking or suspension is the platform's decision under its terms of use and policy rules.</li>
                  <li>The first step is almost always the appeal or request for review that the platform offers. Google, for example, has an appeal route for the suspension of a business profile (<a href="https://support.google.com/business/answer/4569145" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google's help page</a>).</li>
                  <li>Keep the blocking notice, and check whether it sets a deadline for an appeal.</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>2. A legal review, if the appeal is rejected</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong>The terms of use are a contract.</strong> Where it is a standard contract, a court may cancel or change an unfair term (Standard Contracts Law, 5743-1982, sections 3 and 19).</li>
                  <li><strong>You do not always need to sue abroad.</strong> The Supreme Court cancelled, as an unfair term, the clause in Facebook's terms of use that required suing only in California (LCA 5860/16 Facebook Inc v. Ben Hamo, 31.5.2018).</li>
                  <li><strong>What is examined:</strong> whether the blocking was justified is examined mainly according to the terms of use and community rules, and according to what actually happened in the account.</li>
                  <li><strong>The applicable law:</strong> which law will apply, Israeli or foreign, depends on the wording of the terms in the relevant period and on the type of user.</li>
                  <li><strong>A private account:</strong> the same principles also apply to a private account that was blocked.</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>3. What can be achieved</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>There is no way to guarantee that an account will be reinstated.</li>
                  <li>Sometimes the blocking is in line with the terms. Then it is better to invest in preserving the assets, such as content and advertising accounts, and in building an alternative presence.</li>
                </ul>
              </div>
              <p><strong>Content removed on a claim of copyright infringement.</strong> If content was removed from the account following such a complaint, check in the removal notice whether you can respond to the complaint (counter-notice). Before that, it is worth making sure that the rights in the content are indeed yours.</p>
              <div className="space-y-3">
                <p><strong>To limit damage even before anything happens:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>At least two admins for the business account, and two-step verification for each of them;</li>
                  <li>Periodic backup of the content;</li>
                  <li>The business documents at hand: the business registration, and the trademark certificate, if there is one. In an appeal they can show that the account is yours.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">False reviews and competitors' publications</h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>Defamation against a business</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A publication that may harm a person “in their business, occupation or profession” is defamation.</li>
                  <li>“Person” for this purpose also includes a corporation (Prohibition of Defamation Law, section 1). So a company can also sue over a false review.</li>
                </ul>
                <p><strong>Not every negative review is defamation.</strong> A customer's true review, even a harsh one, may be protected, for example:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>when it is true and there is a public interest in its publication (section 14);</li>
                  <li>when it was written in good faith in one of the circumstances in section 15.</li>
                </ul>
                <p>A central question is whether the writer stated an untrue fact, for example a transaction that never took place, or expressed an opinion.</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>When the writer is a competitor: the Commercial Torts Law</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong>The prohibition:</strong> a trader shall not publish information that they know, or should have known, is untrue, about the business, profession, asset or service of another trader (section 2).</li>
                  <li><strong>Application:</strong> the law applies only between traders. That is, when the publisher acted in the course of their business or in connection with it, and the harm is to your business (section 4).</li>
                  <li><strong>Compensation without proof of damage:</strong> up to ILS 100,000 per tort. Torts committed in a single series of acts are regarded as one tort (section 13).</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-foreground"><strong>A demand for payment in exchange for a review</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A threat to publish something, or to refrain from publishing it, in order to induce a person to do something, may be extortion by threats. This is an offence under section 428 of the Penal Law.</li>
                  <li>If someone demands payment, a discount or a benefit to remove a review or not to publish it: document the approach, do not respond to it before checking, and consider a complaint to the police.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">A page or account impersonating your business</h2>
            <ul className="list-disc ps-6 space-y-2">
              <li><strong>Reporting to the platform:</strong> the first step is an impersonation report, according to the platform's reporting procedure.</li>
              <li><strong>Passing off:</strong> if the page's operator is a trader, and the products or services they sell appear to be yours, this may be passing off under the Commercial Torts Law (section 1).</li>
              <li><strong>Trademark:</strong> if the business name or logo is registered as a trademark, their use by someone not entitled to it may be an infringement under the Trade Marks Ordinance (sections 1 and 46).</li>
              <li><strong>Copied images:</strong> if the page uses your photos or texts, your copyright may also have been infringed (see the <Link to={localePath("/practice-areas/copyright-digital-content")} className="text-accent hover:underline">Copyright & Digital Content page</Link>).</li>
              <li><strong>Customers who were harmed:</strong> if the impersonator collects money from customers in the business's name, consider a complaint to the police. Warn customers through the business's official channels.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">What to prepare before contacting us</h2>
            <div className="space-y-4">
              <ul className="list-disc ps-6 space-y-2">
                <li><strong>A link</strong> to the profile, the review, the publication or the impersonating page;</li>
                <li><strong>Screenshots</strong> that show the date and the name of the account that published;</li>
                <li><strong>The blocking or suspension notice</strong>, as received, and all correspondence with the platform, including appeals already filed and answers received;</li>
                <li><strong>Business documents</strong> showing that the name or the account is yours;</li>
                <li><strong>For a false review:</strong> if you checked your records and found no transaction with the writer, say so. There is no need to send customer lists;</li>
                <li><strong>The harm:</strong> a drop in inquiries, cancellations or lost income, if they can be shown.</li>
              </ul>
              <p><strong>Practical recommendation:</strong> if you reply to a review, a short and factual reply is better, without accusations and without personal details about the writer or about other customers.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Examples of situations the firm handles</h2>
            <div className="space-y-4">
              <p className="text-sm"><em>The examples are for illustration only. They are not client cases.</em></p>
              <ul className="list-disc ps-6 space-y-3">
                <li><strong>A restaurant that received dozens of one-star reviews within two days</strong> from new accounts, with no documented transaction. We consider a report to Google. If there are signs that a competitor is behind the reviews, we also consider a warning letter.</li>
                <li><strong>A service provider about whom a competitor wrote in a professional group</strong> that they are “not qualified”, contrary to the facts. We check for a cause of action under the Commercial Torts Law and the Prohibition of Defamation Law, and consider a warning letter.</li>
                <li><strong>An Instagram account using a shop's name and photos</strong> and offering deals in its name. We consider an impersonation report and copyright infringement in the photos. If customers were harmed, we also consider a complaint to the police.</li>
                <li><strong>A Google business profile that was suspended</strong>, and the first appeal was rejected without explanation. We check whether a further review can be requested and which documents show the business is active, and only then consider a legal step.</li>
              </ul>
            </div>
          </div>

          <div className="bg-section-alt border border-border p-8">
            <h2 className="text-xl font-display font-semibold text-foreground mb-3">How the firm works</h2>
            <div className="space-y-4">
              <ol className="list-decimal ps-6 space-y-2">
                <li><strong>Assessment:</strong> what kind of harm, what has been documented and what else can be documented, and what the deadlines are.</li>
                <li><strong>Recommendation of a route:</strong> a report or appeal on the platform, a warning letter or proceedings, with an explanation of the risks.</li>
                <li><strong>Execution:</strong> drafting the requests and letters, and representation in proceedings, if decided on.</li>
              </ol>
              <p><strong>Removal of a review or reinstatement of an account cannot be guaranteed.</strong> The decision is in the hands of the platform or the court.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Frequently asked questions</h2>
            <div className="space-y-6">
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>Can Google be made to remove a false review?</strong></h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A report to Google is examined according to Google's policy, and the decision is Google's.</li>
                  <li>If the writer is known, you can approach them with a warning letter. In suitable cases you can sue them and ask for an injunction.</li>
                </ul>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>Can a business sue over a false review?</strong></h3>
                <p>Yes. “Person” in the Prohibition of Defamation Law also includes a corporation (section 1). But in the Small Claims Court only an individual may sue, not a company (Courts Law, section 60(a)).</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>What is the difference between defamation and a commercial tort?</strong></h3>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-section-alt border border-border p-6">
                      <p className="font-semibold text-foreground mb-3">Defamation</p>
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>Who it applies to</strong></dt>
                          <dd>Any publisher: a customer, a competitor or another person</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>Compensation without proof of damage</strong></dt>
                          <dd>Up to ILS 50,000, linked to the index (section 7A)</dd>
                        </div>
                      </dl>
                    </div>
                    <div className="bg-section-alt border border-border p-6">
                      <p className="font-semibold text-foreground mb-3">Commercial tort</p>
                      <dl className="space-y-3 text-sm">
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>Who it applies to</strong></dt>
                          <dd>Only a trader who acted in the course of their business, against another trader</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-accent mb-1"><strong>Compensation without proof of damage</strong></dt>
                          <dd>Up to ILS 100,000 per tort (Commercial Torts Law, section 13)</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <p>Both causes of action may exist in the same case. How to frame the claim is decided according to the circumstances.</p>
                </div>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>Do you need to sue an international platform abroad?</strong></h3>
                <p>Not necessarily. The Supreme Court cancelled, as an unfair term, the California jurisdiction clause in Facebook's terms of use (LCA 5860/16). Whether it is worth suing, and what the chances are, is examined according to the wording of the terms, the law that will apply and the circumstances.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="text-foreground mb-2"><strong>The appeal was rejected. Is that the end of the road?</strong></h3>
                <div className="space-y-2">
                  <p>Not necessarily.</p>
                  <ul className="list-disc ps-6 space-y-2">
                    <li>Some platforms allow a further review. At Google, for example, you can request a further review after an appeal against the suspension of a business profile was rejected.</li>
                    <li>After the routes on the platform have been exhausted, a legal step can be considered. There is no certainty that a court will order an account to be reinstated.</li>
                  </ul>
                </div>
              </div>
            </div>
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

      <div>
        <h2 className="text-2xl font-display font-semibold text-foreground mb-3">{isHe ? "מדריכים בנושא" : "Guides on this topic"}</h2>
        <ul className="space-y-3">
          <li><Link to={localePath("/insights/review-blackmail")} className="text-accent hover:underline">{isHe ? "לקוח מאיים בביקורת שלילית אם לא יקבל החזר: סחיטה או זכות לגיטימית?" : "A Customer Threatens a Negative Review Unless Refunded: Extortion or a Legitimate Right?"}</Link></li>
          <li><Link to={localePath("/insights/competitor-defamation")} className="text-accent hover:underline">{isHe ? "לשון הרע בין מתחרים עסקיים בישראל: פרסום השוואתי, פוסטים ושמועות שקר" : "Defamation Between Business Competitors in Israel: Comparative Advertising, Posts and False Rumours"}</Link></li>
          <li><Link to={localePath("/insights/corporate-defamation")} className="text-accent hover:underline">{isHe ? "האם חברה יכולה לתבוע לשון הרע בישראל? ההבדלים מתביעה של אדם פרטי" : "Can a Company Sue for Defamation in Israel? The Differences from a Private Person's Claim"}</Link></li>
          <li><Link to={localePath("/insights/reputation-protection")} className="text-accent hover:underline">{isHe ? "איך מגינים על המוניטין של העסק ברשת? הכלים המשפטיים בישראל" : "How Do You Protect a Business's Reputation Online? The Legal Tools in Israel"}</Link></li>
          <li><Link to={localePath("/insights/business-defamation")} className="text-accent hover:underline">{isHe ? "לשון הרע נגד עסק בישראל: איך תובעים על ביקורת שקרית שפוגעת בהכנסות?" : "Defamation Against a Business in Israel: How Do You Sue Over a False Review That Hurts Revenue?"}</Link></li>
        </ul>
      </div>
    </PracticeAreaLayout>
  );
};

export default UserBlocking;
