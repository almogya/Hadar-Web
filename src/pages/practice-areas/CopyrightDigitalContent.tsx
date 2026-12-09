import { Gavel, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PracticeAreaLayout from "@/components/PracticeAreaLayout";
import { useLanguage } from "@/i18n/LanguageContext";

const items = {
  en: [
    "Removal of copied content from websites and platforms",
    "Demand letters and responses to demand letters",
    "Copyright infringement lawsuits and representation of defendants",
    "Applications to disclose the identity of an anonymous infringer",
    "Ownership and licensing agreements with photographers, designers, developers and content creators",
    "Fair use review before publication",
    "Moral rights: credit and integrity of the work",
    "Creator contracts and collaborations",
  ],
  he: [
    "הסרת תוכן מועתק מאתרים ומפלטפורמות",
    "מכתבי דרישה ומענה למכתבי דרישה",
    "תביעות בגין הפרת זכויות יוצרים וייצוג נתבעים",
    "בקשות לחשיפת זהות של מפר אנונימי",
    "הסכמי בעלות ורישוי עם צלמים, מעצבים, מפתחים ויוצרי תוכן",
    "בחינת שימוש הוגן לפני פרסום",
    "זכות מוסרית: קרדיט ושלמות היצירה",
    "חוזי יוצרים ושיתופי פעולה",
  ],
};

const CopyrightDigitalContent = () => {
  const { lang, localePath } = useLanguage();
  const isHe = lang === "he";

  return (
    <PracticeAreaLayout
      icon={Gavel}
      title="Copyright & Digital Content"
      titleHe="זכויות יוצרים ותוכן דיגיטלי"
      intro="In the age of digital platforms, protecting creative works requires both legal precision and an understanding of how content is distributed, shared, and monetized online."
      introHe="תמונה, טקסט, סרטון, עיצוב גרפי או קוד הם בדרך כלל יצירה מוגנת בזכויות יוצרים, בלי צורך ברישום. מי שמעתיק אותם, מעלה אותם לרשת או עושה מהם יצירה נגזרת בלי רשות, עלול להפר את הזכויות. זה לא חל כשהחוק מתיר את השימוש, למשל כשימוש הוגן."
      seoTitle="Copyright & Digital Content Lawyer Israel | HY Law Offices"
      seoTitleHe="עורך דין זכויות יוצרים | העתקת תוכן ומכתבי דרישה | HY Law"
      seoDesc="Copyright protection and enforcement for creators and businesses in Israel: copied content, demand letters, ownership agreements and fair use."
      seoDescHe="העתיקו לכם תמונות, טקסטים או סרטונים, או שקיבלתם מכתב דרישה על שימוש בתמונה? מי הבעלים, מה מותר, מה הפיצוי שבחוק ומה עושים קודם."
      ctaTitle="Protect Your Content"
      ctaTitleHe="רוצים שנבחן את המקרה?"
      ctaDescHe="כתבו בקצרה מה קרה ומתי: העתיקו לכם תוכן, או שקיבלתם מכתב דרישה? הדביקו קישור לפרסום. את המכתב ואת המסמכים נבקש בהמשך, אם יהיה בהם צורך. נבדוק ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/intellectual-property", labelEn: "Intellectual Property", labelHe: "קניין רוחני" },
        { path: "/practice-areas/trademarks", labelEn: "Trademarks", labelHe: "סימני מסחר" },
        { path: "/practice-areas/user-blocking", labelEn: "Business Profile Harm", labelHe: "פגיעה בפרופיל עסקי ברשת" },
        { path: "/practice-areas/ai-and-law", labelEn: "AI & Law", labelHe: "בינה מלאכותית ומשפט" },
      ]}
    >
      {isHe && (
        <>
          <div className="bg-section-alt border border-border p-6 space-y-3">
            <p><strong className="text-foreground">אם העתיקו לכם:</strong> אפשר לדרוש הסרה, צו מניעה ופיצוי, גם בלי להוכיח נזק, עד 100,000 ₪ לכל הפרה.</p>
            <p><strong className="text-foreground">אם קיבלתם מכתב דרישה:</strong> בדקו קודם אם הדרישה מבוססת. רק אחר כך מחליטים אם לשלם, לנהל משא ומתן או להתגונן.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מה מוגן, ומה לא</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">מוגן</strong> (חוק זכות יוצרים, התשס"ח-2007, סעיפים 1 ו-4): יצירות מקוריות שקובעו בצורה כלשהי, וגם תקליטים. בין היצירות המקוריות:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">ספרותיות:</strong> כולל טקסטים ותוכנות מחשב;</li>
                  <li><strong className="text-foreground">אמנותיות:</strong> כולל צילומים, איורים ועיצובים גרפיים;</li>
                  <li><strong className="text-foreground">דרמטיות:</strong> כולל סרטים וסרטונים;</li>
                  <li><strong className="text-foreground">מוזיקליות.</strong></li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">לא מוגן</strong> (סעיף 5):</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>רעיון;</li>
                  <li>תהליך ושיטת ביצוע;</li>
                  <li>מושג מתמטי;</li>
                  <li>עובדה או נתון;</li>
                  <li>חדשות היום.</li>
                </ul>
              </div>
            </div>
            <p className="mt-4">ההגנה חלה רק על <strong className="text-foreground">דרך הביטוי</strong> שלהם. לכן מי שכתב על אותו נושא במילים שלו, בדרך כלל לא הפר.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">למי שייכות הזכויות</h2>
            <ul className="list-disc ps-6 space-y-2">
              <li><strong className="text-foreground">היוצר</strong> הוא הבעלים הראשון (סעיף 33).</li>
              <li><strong className="text-foreground">עובד:</strong> יצירה שעובד יצר לצורך עבודתו ובמהלכה שייכת למעביד, אלא אם הוסכם אחרת (סעיף 34).</li>
              <li>
                <strong className="text-foreground">יצירה מוזמנת:</strong>
                <ul className="list-disc ps-6 mt-2 space-y-2">
                  <li><strong className="text-foreground">הכלל:</strong> הזמנתם לוגו, אתר, צילומים או טקסטים מפרילנסר? הזכויות נשארות אצל היוצר, אלא אם הוסכם אחרת, במפורש או במשתמע (סעיף 35(א)).</li>
                  <li><strong className="text-foreground">החריג:</strong> דיוקן או צילום של אירוע משפחתי או פרטי, שהוזמנו, שייכים למזמין, אלא אם הוסכם אחרת (סעיף 35(ב)).</li>
                </ul>
              </li>
              <li>
                <strong className="text-foreground">זכות מוסרית</strong> (סעיפים 45-46). ליוצר יש זכות:
                <ul className="list-disc ps-6 mt-2 space-y-2">
                  <li>ששמו ייקרא על היצירה בהיקף הראוי;</li>
                  <li>שלא ייעשו ביצירה סילוף או שינוי שפוגעים בכבודו או בשמו.</li>
                </ul>
                <p className="mt-2">הזכות אישית ואינה ניתנת להעברה, גם כשהזכויות הכלכליות עברו לאחר. היא לא חלה על תוכנות מחשב.</p>
              </li>
            </ul>
            <p className="mt-4"><strong className="text-foreground">המלצה מעשית:</strong> סכמו בכתב, לפני תחילת העבודה, של מי הזכויות ביצירה שמזמינים ומה מותר לכל צד לעשות בה.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">העתיקו לכם תוכן: מה אפשר לעשות</h2>
            <div className="space-y-4">
              <p><strong className="text-foreground">1. תיעוד.</strong> צילומי מסך עם תאריך וכתובת (URL), וקבצי המקור שלכם, שמראים מתי ואיך נוצרה היצירה.</p>
              <p><strong className="text-foreground">2. דיווח לפלטפורמה.</strong> אפשר לדווח לאתר או לרשת שבהם פורסם התוכן, לפי נוהל הדיווח שלהם. ההחלטה בידיהם.</p>
              <p><strong className="text-foreground">3. מכתב דרישה.</strong> דרישה להסיר את התוכן ולהפסיק את השימוש, ולפעמים גם לפצות או להסדיר רישיון בתשלום.</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">4. הליך בבית משפט:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">צו מניעה:</strong> בתביעה על הפרת זכות יוצרים, התובע זכאי לצו מניעה, אלא אם בית המשפט מצא טעמים שלא לתת אותו (סעיף 53).</li>
                  <li>
                    <strong className="text-foreground">פיצוי בלי הוכחת נזק:</strong> עד 100,000 ₪ לכל הפרה (סעיף 56).
                    <ul className="list-disc ps-6 mt-2 space-y-2">
                      <li>בית המשפט שוקל, בין השאר, את היקף ההפרה, משכה וחומרתה, את הנזק, את הרווח של המפר ואת תום ליבו.</li>
                      <li>הפרות שנעשו במסכת אחת של מעשים נחשבות להפרה אחת.</li>
                    </ul>
                  </li>
                  <li><strong className="text-foreground">פיצוי לפי נזק שהוכח:</strong> מי שיכול להוכיח נזק רשאי לתבוע לפיו. הפרה של זכות יוצרים היא עוולה אזרחית (סעיף 52).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">5. מפר אנונימי.</strong> בזכויות יוצרים, בניגוד ללשון הרע, יש בחוק מסלול לחשיפת זהות (סעיפים 60א-60ה):</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>מגישים בקשה לבית המשפט המחוזי.</li>
                  <li>בית המשפט רשאי להורות למי שמחזיק במידע, למשל פלטפורמה או ספק, למסור פרטים שעשויים לזהות את המפר.</li>
                  <li>פרטי המפר יימסרו למבקש רק אם יוכח, בראיות לכאורה, שיש חשש ממשי להפרה ואפשרות סבירה שהתביעה תתקבל.</li>
                </ul>
              </div>
              <p><strong className="text-foreground">6. אתרים מפרים.</strong> כשעיקר התוכן באתר מפר זכויות יוצרים, בית המשפט המחוזי רשאי להורות לספקי הגישה לאינטרנט להגביל את הגישה אליו (סעיף 53א).</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">קיבלתם מכתב דרישה על שימוש בתמונה או בתוכן?</h2>
            <div className="space-y-4">
              <p>מצב מוכר: עסק העלה לאתר או לרשת תמונה שמצא ברשת, ובעל הזכויות, או מי שמייצג אותו, דורש תשלום.</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">מה כדאי לבדוק לפני שמשלמים:</strong></p>
                <ol className="list-decimal ps-6 space-y-2">
                  <li><strong className="text-foreground">מי דורש.</strong> תביעה רשאי להגיש בעל זכות היוצרים, או בעל רישיון ייחודי (סעיף 54). אפשר לבקש מהשולח לפרט על מה הוא מבסס את זכותו.</li>
                  <li><strong className="text-foreground">האם היה לכם רישיון.</strong> אם קניתם את התמונה מאתר תמונות, או קיבלתם אותה מספק או ממעצב, בדקו את תנאי הרישיון ואת ההתכתבות.</li>
                  <li>
                    <strong className="text-foreground">האם החוק מתיר את השימוש.</strong> שימוש הוגן מותר למטרות כגון ביקורת, סקירה, דיווח עיתונאי, הבאת מובאות, מחקר ולימוד עצמי (סעיף 19).
                    <ul className="list-disc ps-6 mt-2 space-y-2">
                      <li>ההוגנות נבחנת לפי מטרת השימוש ואופיו, אופי היצירה, היקף השימוש, והשפעתו על ערך היצירה ועל השוק שלה.</li>
                      <li>זו בדיקה שתלויה בנסיבות.</li>
                    </ul>
                  </li>
                  <li><strong className="text-foreground">מפר תמים.</strong> מי שלא ידע, ולא היה עליו לדעת, בזמן ההפרה, שקיימת ביצירה זכות יוצרים, לא יחויב בפיצויים (סעיף 58). ההגנה הזאת לא פוטרת מהסרה או מצו מניעה.</li>
                  <li><strong className="text-foreground">הסכום.</strong> הסכום שבמכתב הוא דרישה, לא הכרעה. בית משפט פוסק לפי השיקולים שבסעיף 56.</li>
                </ol>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">ומה לעשות בינתיים:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>לא להתעלם מהמכתב, וגם לא לשלם או להודות לפני שבודקים;</li>
                  <li>לשקול להסיר את הפריט. ההסרה לא מוחקת את ההפרה שכבר הייתה, אבל משך ההפרה הוא אחד השיקולים בקביעת הפיצוי (סעיף 56(ב)(2));</li>
                  <li>לשמור את מה שמראה מאיפה הגיעה התמונה ומתי עלתה.</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">"שמתי קרדיט" אינו רשות.</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>ציון שם הצלם או המקור לא מחליף רשות מבעל הזכויות. הפרה היא שימוש בלי רשות בעל הזכויות, אלא אם החוק מתיר אותו (סעיף 47).</li>
                  <li>מנגד, שימוש בלי לציין את שם היוצר עלול לפגוע גם בזכות המוסרית שלו (סעיף 46(1)).</li>
                </ul>
              </div>
              <p><strong className="text-foreground">"מצאתי את זה בגוגל."</strong> תמונה שנגישה ברשת לא הופכת בגלל זה לחופשית לשימוש.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מה להכין לפני הפנייה</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-section-alt border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">אם העתיקו לכם:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>קישור לפרסום המפר וצילום מסך עם תאריך;</li>
                  <li>היצירה המקורית, ומה שמראה שאתם יצרתם אותה או שהזכויות שלכם: קבצי מקור, הסכם עם היוצר;</li>
                  <li>אם כבר פניתם למפר או לפלטפורמה, מה ענו.</li>
                </ul>
              </div>
              <div className="bg-section-alt border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">אם קיבלתם מכתב דרישה:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>המכתב עצמו, כולל המועד שנקבע בו;</li>
                  <li>קישור לשימוש שבו מדובר, ומתי הוא עלה;</li>
                  <li>מאיפה הגיעה היצירה: רכישה, ספק, עובד או אתר תמונות, ותנאי הרישיון, אם יש.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">דוגמאות למצבים שבהם המשרד מטפל</h2>
            <p className="text-sm mb-4"><em>הדוגמאות להמחשה בלבד. הן אינן תיקים של לקוחות.</em></p>
            <ul className="list-disc ps-6 space-y-3">
              <li><strong className="text-foreground">צלם שמצא את התמונות שלו באתר של עסק</strong>, בלי רשות ובלי קרדיט. בודקים מכתב דרישה. אם אין מענה, שוקלים תביעה על הפרת זכות היוצרים והזכות המוסרית.</li>
              <li><strong className="text-foreground">עסק קטן שקיבל דרישת תשלום על תמונה בפוסט ישן בבלוג.</strong> בודקים מי הבעלים, אם היה רישיון ואם יש הגנה. אחר כך מחליטים אם להסדיר, לנהל משא ומתן או להתגונן.</li>
              <li><strong className="text-foreground">חברה שבנתה אתר עם מעצב ומפתח פרילנסרים</strong>, ולא נחתם הסכם על הזכויות. בודקים מה הוסכם במשתמע, ומסדירים העברת זכויות בכתב.</li>
              <li><strong className="text-foreground">יוצר תוכן שהסרטונים שלו הועלו מחדש בחשבון אחר.</strong> בודקים דיווח לפלטפורמה. אם המפר אנונימי והנזק מצדיק זאת, שוקלים גם בקשה לחשיפת זהות.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">איך המשרד עובד</h2>
            <ol className="list-decimal ps-6 space-y-2">
              <li><strong className="text-foreground">בחינה ראשונית:</strong> של מי הזכויות, מה בדיוק נעשה ביצירה, ואילו טענות והגנות קיימות.</li>
              <li><strong className="text-foreground">המלצה על מסלול:</strong> דיווח, מכתב, משא ומתן או הליך, עם הסבר על הסיכונים ועל החשיפה האפשרית.</li>
              <li><strong className="text-foreground">ביצוע:</strong> ניסוח מכתבים והסכמים, וייצוג בהליך, אם יוחלט עליו.</li>
            </ol>
            <p className="mt-4"><strong className="text-foreground">לא ניתן להבטיח תוצאה.</strong> ההחלטה בידי הפלטפורמה או בית המשפט.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">שאלות נפוצות</h2>
            <div className="space-y-6">
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">צריך לרשום זכויות יוצרים?</h3>
                <p>לא. החוק מגן על יצירה מקורית שקובעה בצורה כלשהי, ואינו מתנה את ההגנה ברישום (סעיף 4). כדאי לשמור קבצי מקור ותיעוד של מועד היצירה.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">שמתי קרדיט לצלם. זה מספיק?</h3>
                <p>לא. קרדיט אינו רשות. צריך רשות מבעל הזכויות, אלא אם החוק מתיר את השימוש, למשל כשימוש הוגן (סעיפים 19 ו-47).</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">כמה פיצוי אפשר לקבל, או לשלם?</h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">בלי הוכחת נזק:</strong> עד 100,000 ₪ לכל הפרה, לפי שיקולי בית המשפט. הפרות במסכת אחת נחשבות להפרה אחת (סעיף 56).</li>
                  <li><strong className="text-foreground">מפר תמים:</strong> לא יחויב בפיצויים (סעיף 58).</li>
                </ul>
                <p className="mt-2">הסכום בפועל תלוי בנסיבות.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">מי הבעלים של לוגו או אתר שהזמנתי?</h3>
                <p>אם לא הוסכם אחרת, במפורש או במשתמע: היוצר (סעיף 35(א)). לכן חשוב הסכם בכתב.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">אפשר לגלות מי המפר, אם הוא אנונימי?</h3>
                <p>בזכויות יוצרים כן, בבקשה לבית המשפט המחוזי ובתנאים שבחוק (סעיפים 60א-60ה). בלשון הרע אין מסלול כזה בחוק (ר' עמוד לשון הרע ברשת).</p>
              </div>
            </div>
          </div>
        </>
      )}

      <div>
        <h2 className="text-2xl font-display font-semibold text-foreground mb-3">{isHe ? "עניינים אופייניים" : "Typical Matters"}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {(isHe ? items.he : items.en).map((item) => (
            <div key={item} className="flex items-start gap-2"><Check className="text-gold shrink-0 mt-0.5" size={16} /><span className="text-sm">{item}</span></div>
          ))}
        </div>
      </div>

      {isHe && (
        <div>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">מדריכים בנושא</h2>
          <ul className="space-y-3">
            <li><Link to={localePath("/insights/acum-copyright-infringement")} className="text-accent hover:underline">אקו״ם והפרת זכויות יוצרים בישראל: מה כל עסק חייב לדעת</Link></li>
            <li><Link to={localePath("/insights/ip-ownership-startups")} className="text-accent hover:underline">למי שייך ה-IP בסטארטאפ? בעלות של מייסדים, עובדים וקבלנים</Link></li>
            <li><Link to={localePath("/insights/ai-copyright-israel")} className="text-accent hover:underline">זכויות יוצרים על תוכן AI בישראל 2026: מפת סיכונים לסטארטאפים</Link></li>
          </ul>
        </div>
      )}
    </PracticeAreaLayout>
  );
};

export default CopyrightDigitalContent;
