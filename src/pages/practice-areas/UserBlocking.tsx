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
  { what: "ביקורת כוזבת בגוגל או ברשת חברתית", first: "תיעוד, ודיווח לפלטפורמה", basis: "חוק איסור לשון הרע" },
  { what: "מתחרה מפרסם עליכם מידע לא נכון", first: "תיעוד, ומכתב התראה", basis: "חוק עוולות מסחריות, וגם חוק איסור לשון הרע" },
  { what: "דף או חשבון שמתחזה לעסק", first: "דיווח התחזות לפלטפורמה", basis: "גניבת עין לפי חוק עוולות מסחריות; סימן מסחר, אם רשום" },
  { what: "דרישת תשלום תמורת הסרת ביקורת", first: "תיעוד, ולא להיענות לפני בדיקה", basis: "עבירת סחיטה באיומים לפי חוק העונשין" },
  { what: "החשבון נחסם או הושעה", first: "ערעור בתוך הפלטפורמה", basis: "תנאי השימוש, שהם חוזה" },
];

const UserBlocking = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <PracticeAreaLayout
      icon={UserX}
      title="Online Harm to a Business Profile"
      titleHe="פגיעה בפרופיל עסקי ברשת"
      intro="False reviews, a competitor's false statements, impersonation, or a suspended or blocked business account each call for a different route. The firm reviews what happened, the platform's terms and the available legal options. Removal of content or reinstatement of an account cannot be guaranteed."
      introHe="ביקורות שקריות, מתחרה שמפרסם עליכם דברים לא נכונים, דף שמתחזה לעסק שלכם, או חשבון עסקי שנחסם: לכל אחד מהמצבים האלה מסלול אחר."
      seoTitle="Business Profile Harm & Account Blocking Lawyer | HY Law"
      seoTitleHe="עורך דין לפגיעה בפרופיל עסקי | ביקורות וחסימות | HY Law"
      seoDesc="False reviews, competitor statements, impersonation and suspended or blocked business accounts: what to do first and what to prepare."
      seoDescHe="ביקורות כוזבות, פרסום של מתחרה, דף מתחזה או חשבון עסקי שנחסם: מה אפשר לדרוש, מה עושים קודם ומה מכינים לפני פנייה לעורך דין."
      ctaTitle="Want us to review the harm to your profile?"
      ctaTitleHe="רוצים שנבחן את הפגיעה בפרופיל?"
      ctaDescHe="כתבו בקצרה מה קרה ומתי, והדביקו קישור לפרופיל או לפרסום. צילומי מסך והודעות מהפלטפורמה נבקש בהמשך, אם יהיה בהם צורך. נבדוק אילו מסלולים רלוונטיים ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/internet-defamation", labelEn: "Internet Defamation", labelHe: "לשון הרע ברשת" },
        { path: "/practice-areas/trademarks", labelEn: "Trademarks", labelHe: "סימני מסחר" },
        { path: "/practice-areas/copyright-digital-content", labelEn: "Copyright & Digital Content", labelHe: "זכויות יוצרים ותוכן דיגיטלי" },
        { path: "/practice-areas/technology-internet-law", labelEn: "Technology & Internet Law", labelHe: "דיני טכנולוגיה ואינטרנט" },
      ]}
    >
      {isHe && (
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
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">החשבון העסקי נחסם או הושעה</h2>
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
          <ul className="space-y-3">
            <li><Link to={localePath("/insights/review-blackmail")} className="text-accent hover:underline">לקוח מאיים בביקורת שלילית אם לא יקבל החזר: סחיטה או זכות לגיטימית?</Link></li>
            <li><Link to={localePath("/insights/competitor-defamation")} className="text-accent hover:underline">לשון הרע בין מתחרים עסקיים בישראל: פרסום השוואתי, פוסטים ושמועות שקר</Link></li>
            <li><Link to={localePath("/insights/corporate-defamation")} className="text-accent hover:underline">האם חברה יכולה לתבוע לשון הרע בישראל? ההבדלים מתביעה של אדם פרטי</Link></li>
            <li><Link to={localePath("/insights/reputation-protection")} className="text-accent hover:underline">איך מגינים על המוניטין של העסק ברשת? הכלים המשפטיים בישראל</Link></li>
            <li><Link to={localePath("/insights/business-defamation")} className="text-accent hover:underline">לשון הרע נגד עסק בישראל: איך תובעים על ביקורת שקרית שפוגעת בהכנסות?</Link></li>
          </ul>
        </div>
      )}
    </PracticeAreaLayout>
  );
};

export default UserBlocking;
