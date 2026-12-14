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
      intro="A photo, a text, a video, a graphic design or code is usually a work protected by copyright, without any need for registration. Whoever copies them, uploads them online or makes a derivative work from them without permission may be infringing the rights. This does not apply when the law permits the use, for example as fair use."
      introHe="תמונה, טקסט, סרטון, עיצוב גרפי או קוד הם בדרך כלל יצירה מוגנת בזכויות יוצרים, בלי צורך ברישום. מי שמעתיק אותם, מעלה אותם לרשת או עושה מהם יצירה נגזרת בלי רשות, עלול להפר את הזכויות. זה לא חל כשהחוק מתיר את השימוש, למשל כשימוש הוגן."
      seoTitle="Copyright Lawyer | Copied Content & Demand Letters | HY Law"
      seoTitleHe="עורך דין זכויות יוצרים | העתקת תוכן ומכתבי דרישה | HY Law"
      seoDesc="Were your photos, texts or videos copied, or did you receive a demand letter over the use of an image? Who the owner is, what is permitted, what compensation the law provides and what to do first."
      seoDescHe="העתיקו לכם תמונות, טקסטים או סרטונים, או שקיבלתם מכתב דרישה על שימוש בתמונה? מי הבעלים, מה מותר, מה הפיצוי שבחוק ומה עושים קודם."
      ctaTitle="Want us to review your case?"
      ctaDesc="Write briefly what happened and when: was your content copied, or did you receive a demand letter? Paste a link to the publication. We will ask for the letter and the documents later, if they are needed. We will review it and get back to you. Contacting us does not create an attorney–client relationship. Do not send confidential information at this stage."
      ctaTitleHe="רוצים שנבחן את המקרה?"
      ctaDescHe="כתבו בקצרה מה קרה ומתי: העתיקו לכם תוכן, או שקיבלתם מכתב דרישה? הדביקו קישור לפרסום. את המכתב ואת המסמכים נבקש בהמשך, אם יהיה בהם צורך. נבדוק ונחזור אליכם. הפנייה אינה יוצרת יחסי עורך דין–לקוח. אין לשלוח בשלב זה מידע חסוי."
      relatedLinks={[
        { path: "/practice-areas/intellectual-property", labelEn: "Intellectual Property", labelHe: "קניין רוחני" },
        { path: "/practice-areas/trademarks", labelEn: "Trademarks", labelHe: "סימני מסחר" },
        { path: "/practice-areas/user-blocking", labelEn: "Business Profile Harm", labelHe: "פגיעה בפרופיל עסקי ברשת" },
        { path: "/practice-areas/ai-and-law", labelEn: "AI & Law", labelHe: "בינה מלאכותית ומשפט" },
      ]}
    >
      {isHe ? (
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
      ) : (
        <>
          <div className="bg-section-alt border border-border p-6 space-y-3">
            <p><strong className="text-foreground">If your content was copied:</strong> you can demand removal, an injunction and compensation, even without proving damage, up to ILS 100,000 per infringement.</p>
            <p><strong className="text-foreground">If you received a demand letter:</strong> first check whether the demand is well-founded. Only then do you decide whether to pay, negotiate or defend.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">What is protected, and what is not</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">Protected</strong> (Copyright Law, 5768-2007, sections 1 and 4): original works fixed in some form, and also sound recordings. Original works include:</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">Literary:</strong> including texts and computer programs;</li>
                  <li><strong className="text-foreground">Artistic:</strong> including photographs, illustrations and graphic designs;</li>
                  <li><strong className="text-foreground">Dramatic:</strong> including films and videos;</li>
                  <li><strong className="text-foreground">Musical.</strong></li>
                </ul>
              </div>
              <div className="border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">Not protected</strong> (section 5):</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>An idea;</li>
                  <li>A process and a method of operation;</li>
                  <li>A mathematical concept;</li>
                  <li>A fact or data;</li>
                  <li>News of the day.</li>
                </ul>
              </div>
            </div>
            <p className="mt-4">Protection applies only to the <strong className="text-foreground">way they are expressed</strong>. So someone who wrote about the same subject in their own words has usually not infringed.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Who owns the rights</h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>The <strong className="text-foreground">author</strong> is the first owner (section 33).</li>
              <li><strong className="text-foreground">Employee:</strong> a work created by an employee for the purpose of and in the course of their employment belongs to the employer, unless agreed otherwise (section 34).</li>
              <li>
                <strong className="text-foreground">Commissioned work:</strong>
                <ul className="list-disc ps-6 mt-2 space-y-2">
                  <li><strong className="text-foreground">The rule:</strong> did you commission a logo, a website, photographs or texts from a freelancer? The rights remain with the creator, unless agreed otherwise, expressly or implicitly (section 35(a)).</li>
                  <li><strong className="text-foreground">The exception:</strong> a commissioned portrait or photograph of a family or private event belongs to the person who commissioned it, unless agreed otherwise (section 35(b)).</li>
                </ul>
              </li>
              <li>
                <strong className="text-foreground">Moral right</strong> (sections 45–46). The author has the right:
                <ul className="list-disc ps-6 mt-2 space-y-2">
                  <li>to have their name attributed to the work to the appropriate extent;</li>
                  <li>that no distortion or modification be made to the work that harms their honour or reputation.</li>
                </ul>
                <p className="mt-2">The right is personal and cannot be transferred, even when the economic rights have passed to someone else. It does not apply to computer programs.</p>
              </li>
            </ul>
            <p className="mt-4"><strong className="text-foreground">Practical recommendation:</strong> agree in writing, before the work begins, who owns the rights in a commissioned work and what each party may do with it.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Your content was copied: what can be done</h2>
            <div className="space-y-4">
              <p><strong className="text-foreground">1. Documentation.</strong> Screenshots with a date and address (URL), and your source files, showing when and how the work was created.</p>
              <p><strong className="text-foreground">2. Reporting to the platform.</strong> You can report to the website or network where the content was published, according to its reporting procedure. The decision is theirs.</p>
              <p><strong className="text-foreground">3. A demand letter.</strong> A demand to remove the content and stop the use, and sometimes also to pay compensation or arrange a paid licence.</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">4. Court proceedings:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">Injunction:</strong> in a claim for copyright infringement, the plaintiff is entitled to an injunction, unless the court finds reasons not to grant it (section 53).</li>
                  <li>
                    <strong className="text-foreground">Compensation without proof of damage:</strong> up to ILS 100,000 per infringement (section 56).
                    <ul className="list-disc ps-6 mt-2 space-y-2">
                      <li>The court considers, among other things, the scope of the infringement, its duration and severity, the damage, the infringer's profit and their good faith.</li>
                      <li>Infringements committed in a single series of acts are regarded as one infringement.</li>
                    </ul>
                  </li>
                  <li><strong className="text-foreground">Compensation for proven damage:</strong> whoever can prove damage may sue accordingly. Copyright infringement is a civil tort (section 52).</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">5. An anonymous infringer.</strong> In copyright, unlike defamation, the law provides a route for disclosing identity (sections 60A–60E):</p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>An application is filed with the District Court.</li>
                  <li>The court may order whoever holds the information, for example a platform or a provider, to hand over details that may identify the infringer.</li>
                  <li>The infringer's details will be given to the applicant only if it is shown, by prima facie evidence, that there is a real concern of infringement and a reasonable possibility that the claim will succeed.</li>
                </ul>
              </div>
              <p><strong className="text-foreground">6. Infringing websites.</strong> When most of the content on a website infringes copyright, the District Court may order internet access providers to restrict access to it (section 53A).</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Received a demand letter about the use of an image or content?</h2>
            <div className="space-y-4">
              <p>A familiar situation: a business uploaded to its website or social network an image it found online, and the rights holder, or someone representing them, demands payment.</p>
              <div>
                <p className="mb-2"><strong className="text-foreground">What to check before paying:</strong></p>
                <ol className="list-decimal ps-6 space-y-2">
                  <li><strong className="text-foreground">Who is demanding.</strong> A claim may be filed by the copyright owner, or by an exclusive licensee (section 54). You can ask the sender to specify what they base their right on.</li>
                  <li><strong className="text-foreground">Whether you had a licence.</strong> If you bought the image from a stock photo website, or received it from a supplier or a designer, check the licence terms and the correspondence.</li>
                  <li>
                    <strong className="text-foreground">Whether the law permits the use.</strong> Fair use is permitted for purposes such as criticism, review, journalistic reporting, quotation, research and private study (section 19).
                    <ul className="list-disc ps-6 mt-2 space-y-2">
                      <li>Fairness is assessed according to the purpose and character of the use, the character of the work, the extent of the use, and its effect on the value of the work and on its market.</li>
                      <li>This is an assessment that depends on the circumstances.</li>
                    </ul>
                  </li>
                  <li><strong className="text-foreground">Innocent infringer.</strong> A person who did not know, and should not have known, at the time of the infringement, that the work was protected by copyright will not be ordered to pay compensation (section 58). This defence does not exempt from removal or from an injunction.</li>
                  <li><strong className="text-foreground">The amount.</strong> The amount in the letter is a demand, not a ruling. A court awards according to the considerations in section 56.</li>
                </ol>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">And what to do in the meantime:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Do not ignore the letter, and also do not pay or admit anything before checking;</li>
                  <li>Consider removing the item. Removal does not erase the infringement that already occurred, but the duration of the infringement is one of the considerations in setting compensation (section 56(b)(2));</li>
                  <li>Keep whatever shows where the image came from and when it was uploaded.</li>
                </ul>
              </div>
              <div>
                <p className="mb-2"><strong className="text-foreground">“I gave credit” is not permission.</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Naming the photographer or the source does not replace permission from the rights holder. Infringement is use without the rights holder's permission, unless the law permits it (section 47).</li>
                  <li>On the other hand, use without naming the author may also infringe their moral right (section 46(1)).</li>
                </ul>
              </div>
              <p><strong className="text-foreground">“I found it on Google.”</strong> An image that is accessible online does not become free to use because of that.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">What to prepare before contacting us</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-section-alt border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">If your content was copied:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>A link to the infringing publication and a screenshot with a date;</li>
                  <li>The original work, and whatever shows that you created it or that the rights are yours: source files, an agreement with the creator;</li>
                  <li>If you have already contacted the infringer or the platform, what they answered.</li>
                </ul>
              </div>
              <div className="bg-section-alt border border-border p-6">
                <p className="mb-3"><strong className="text-foreground">If you received a demand letter:</strong></p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>The letter itself, including the deadline set in it;</li>
                  <li>A link to the use in question, and when it was uploaded;</li>
                  <li>Where the work came from: a purchase, a supplier, an employee or a stock photo website, and the licence terms, if any.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Examples of situations the firm handles</h2>
            <p className="text-sm mb-4"><em>The examples are for illustration only. They are not client cases.</em></p>
            <ul className="list-disc ps-6 space-y-3">
              <li><strong className="text-foreground">A photographer who found their photos on a business's website</strong>, without permission and without credit. We consider a demand letter. If there is no response, we consider a claim for infringement of copyright and of the moral right.</li>
              <li><strong className="text-foreground">A small business that received a payment demand over an image in an old blog post.</strong> We check who the owner is, whether there was a licence and whether there is a defence. Then we decide whether to settle, negotiate or defend.</li>
              <li><strong className="text-foreground">A company that built a website with a freelance designer and developer</strong>, and no agreement on the rights was signed. We check what was implicitly agreed, and arrange a written transfer of rights.</li>
              <li><strong className="text-foreground">A content creator whose videos were re-uploaded to another account.</strong> We consider a report to the platform. If the infringer is anonymous and the damage justifies it, we also consider an application to disclose their identity.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">How the firm works</h2>
            <ol className="list-decimal ps-6 space-y-2">
              <li><strong className="text-foreground">Initial review:</strong> who owns the rights, what exactly was done with the work, and what claims and defences exist.</li>
              <li><strong className="text-foreground">Recommendation of a route:</strong> a report, a letter, negotiation or proceedings, with an explanation of the risks and the possible exposure.</li>
              <li><strong className="text-foreground">Execution:</strong> drafting letters and agreements, and representation in proceedings, if decided on.</li>
            </ol>
            <p className="mt-4"><strong className="text-foreground">An outcome cannot be guaranteed.</strong> The decision is in the hands of the platform or the court.</p>
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-3">Frequently asked questions</h2>
            <div className="space-y-6">
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">Does copyright need to be registered?</h3>
                <p>No. The law protects an original work that has been fixed in some form, and does not make protection conditional on registration (section 4). It is worth keeping source files and documentation of the date of creation.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">I credited the photographer. Is that enough?</h3>
                <p>No. Credit is not permission. You need permission from the rights holder, unless the law permits the use, for example as fair use (sections 19 and 47).</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">How much compensation can be received, or paid?</h3>
                <ul className="list-disc ps-6 space-y-2">
                  <li><strong className="text-foreground">Without proof of damage:</strong> up to ILS 100,000 per infringement, according to the court's considerations. Infringements in a single series are regarded as one infringement (section 56).</li>
                  <li><strong className="text-foreground">Innocent infringer:</strong> will not be ordered to pay compensation (section 58).</li>
                </ul>
                <p className="mt-2">The actual amount depends on the circumstances.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">Who owns a logo or a website I commissioned?</h3>
                <p>Unless agreed otherwise, expressly or implicitly: the creator (section 35(a)). That is why a written agreement is important.</p>
              </div>
              <div className="border-b border-border pb-6">
                <h3 className="font-semibold text-foreground mb-2">Can I find out who the infringer is, if they are anonymous?</h3>
                <p>In copyright, yes, by an application to the District Court and under the conditions in the law (sections 60A–60E). In defamation there is no such route in the law (see the Internet Defamation page).</p>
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

      <div>
        <h2 className="text-2xl font-display font-semibold text-foreground mb-3">{isHe ? "מדריכים בנושא" : "Guides on this topic"}</h2>
        <ul className="space-y-3">
          <li><Link to={localePath("/insights/acum-copyright-infringement")} className="text-accent hover:underline">{isHe ? "אקו״ם והפרת זכויות יוצרים בישראל: מה כל עסק חייב לדעת" : "ACUM and Copyright Infringement in Israel: What Every Business Must Know"}</Link></li>
          <li><Link to={localePath("/insights/ip-ownership-startups")} className="text-accent hover:underline">{isHe ? "למי שייך ה-IP בסטארטאפ? בעלות של מייסדים, עובדים וקבלנים" : "Who Owns the IP in a Startup? Ownership by Founders, Employees and Contractors"}</Link></li>
          <li><Link to={localePath("/insights/ai-copyright-israel")} className="text-accent hover:underline">{isHe ? "זכויות יוצרים על תוכן AI בישראל 2026: מפת סיכונים לסטארטאפים" : "Copyright in AI Content in Israel 2026: A Risk Map for Startups"}</Link></li>
        </ul>
      </div>
    </PracticeAreaLayout>
  );
};

export default CopyrightDigitalContent;
