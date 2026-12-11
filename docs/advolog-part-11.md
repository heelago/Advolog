חלק 11 מתוך 25
הקבצים בחלק הזה: package/references/records.md, package/references/report-templates.md

===== FILE package/references/records.md =====
# Record schemas

<!-- Additive only. A file written by 1.0 or 1.1 still reads. New fields may appear.
     Absence of a newer field means "predates it", never an error.
     Header lines: the current wording is in report-templates.md. A header already
     in someone's file, including one that used an em dash, stays. Do not rewrite it. -->

Every record: a title line, one line saying what it is, one line saying both ways to fill it and that it is theirs to edit, then `עודכן לאחרונה: DD.MM.YYYY · <one-word tag>`. Newest entries first. Nothing is deleted by normal use. Stopped medications move to Stopped with date and the reason as recorded. Answered questions keep their answers. Corrections are welcome and do not destroy history.

## profile.md

About (display name, one-sentence situation) · Sharing name (outbound alias and what it is for) · Care circle (roles, first names only) · For caregivers (about / maintained-by / consent note) · Preferences (language, guidance level, register, how saving works, anecdote toggle, active paths, accepted automations, settled choices as one dated line each) · Research context (about five optional slots, never required).

The consent note gates outbound artifacts only. Empty means "not answered yet", and the bridge asks once before anything leaves.

## medications.md

**Allergies** sit on top as one field line beginning exactly `אלרגיות:` for example `אלרגיות: לא תועד` / `אלרגיות: אין ידועות (נמסר DD.MM.YYYY)` / `אלרגיות: <list>`. Never a section heading, so every reader finds the same line. A previous value moves to `אלרגיות (קודם):` beneath it. Current: name, dose, frequency, since, prescriber role, reactions. Stopped: date and reason as recorded. To confirm with the pharmacist.

## timeline.md

`DD.MM.YYYY · type · one line · with whom (role)`. Partial dates: `MM.YYYY` or `YYYY`.

Types: encounter, attempt (outcome when known; an optional source-attributed expected-response window, tier-labeled, when research supplied one), change, episode, document (a described reference, nothing copied), note.

## symptoms.md

`date · what · severity · context one-liner`. Severity is exactly one of `קל` / `בינוני` / `קשה`, or left blank. Never a fourth word. "Not recorded" is an empty slot, not a new label.

## open-questions.md

`Q-NN · question · why this question (one line; tier label if research-born) · for whom (role) · priority · source · status`.

Sections: Open / Asked / Answered (answer kept) / Deferred / **Set aside by the team** (date and the doctor's stated reason, in their words). A set-aside question is not restarted from zero. It may be offered again only on material new evidence or a real pattern change, once, calmly: "this was set aside when the picture was X; the picture changed. Worth re-raising?" Never nagging.

## professional-review.md

`date · who (role; name optional) · asked · reported (their words or a faithful summary) · via which system, if stated`. Unreported fields stay empty. Emptiness here is honest.

## inbox.md

The header may carry `Capture mode: on · since <date>`. Sections: Capture (raw) · Proposals (`[pending]` / `[accepted <date>]` / `[dismissed]`) · Processed (one-line trail). Nothing in a proposal enters a record without an explicit yes.

## handoff.md

Not a record. Skeleton in `report-templates.md`. Ten lines at most. Each new note replaces the last. It points at `my-record.md` and carries no name, alias, role, consent, or clinical detail. Absent means nothing pending. Do not copy it into assistant memory.

## reports/

Save-once artifacts. Filename `YYYY-MM-DD-<slug>.md`. The date inside the document is still `DD.MM.YYYY`.

## Single file, my-record.md

Equivalent to the seven files. One save per session on the web and on a phone. The seven-file folder remains the layout for a folder install. Do not convert one into the other unless the person asks.

The profile, including the caregiver consent note, is `profile.md` or the section `## הפרופיל שלי` below. Read that section the same way. If it is missing or unreadable, consent is unanswered, not granted. Private logging can continue. An outbound draft for another person waits until the note is readable and answered. A decline withholds the draft and does not close the record.

```
# הרשומה שלי
עודכן לאחרונה: DD.MM.YYYY · קובץ

## הפרופיל שלי
<the profile envelope and body>

## תרופות
<the medications envelope, allergy line first>

## ציר הזמן

## יומן תסמינים

## שאלות פתוחות

## ממצאים מאנשי מקצוע

## תיבת קליטה
```

A missing section means not started. The dashboard reads this file when the seven files are absent, and reads the seven files when they are present. If both exist, the seven files win and the dashboard says so. It does not merge them.

Section titles already used in a 1.1 file (`# הפרופיל שלי` and the rest) are the same titles here, so a reader of either layout finds the same headings.

## What this file does not change

No field was removed. No required rewrite. A `deadline` timeline type is not in this version.
===== END package/references/records.md =====

===== FILE package/references/report-templates.md =====
# תבניות עברית, דוחות וכותרות רשומות

<!-- Hebrew output skeletons. Voice per references/voice-canon.md. Tier labels fixed here.
     1.2 revised the fixed lines once, to remove em dashes (decision 10).
     EQUIVALENT OLD FORMS, still valid in files a person already has. Do not rewrite their files to match the new punctuation:
     - "המסמך הזה נועד לתמוך בשיחה עם הצוות המטפל — לא להחליף אותה ולא להוביל לפעולה בעצמו."
     - "המקור קיים ואמר זאת נכון ל־[תאריך] — אין בכך קביעה שהדבר נכון רפואית."
     - "זה רגע טוב לפתוח שיחה חדשה. שיחות ארוכות נעשות כבדות: בשלב מסוים החלקים המוקדמים מתקצרים או שהשיחה מגיעה לקצה שלה, ופרטים מתחילים להישמט. שום דבר לא הולך לאיבוד — הרשומות שלך בקבצים, לא בשיחה. אני כותבת עכשיו פתק מסירה קצר, והשיחה הבאה תקרא אותו ראשון."
     - "## השאלות שלנו" and "למה אנחנו שואלים" and "מי אנחנו כאן" and "מה עשינו"
     A header line already in a record is kept as they wrote it. -->

## תוויות קבועות

תוויות רובד: **מקורות רשמיים** · **פרסומים מדעיים** · **דיווחי מטופלים** (לעולם לא מעורבבים).

שורת המסגור הפותחת כל דוח: «המסמך הזה נועד לתמוך בשיחה עם הצוות המטפל, לא להחליף אותה ולא להוביל לפעולה בעצמו.»

שורת המקור המחויבת לכל ממצא: «המקור קיים ואמר זאת נכון ל־[תאריך]. אין בכך קביעה שהדבר נכון רפואית.»

שורת המסירה (ההצעה לפתוח שיחה חדשה), כלשונה: «זה רגע טוב לפתוח שיחה חדשה. שיחות ארוכות נעשות כבדות: בשלב מסוים החלקים המוקדמים מתקצרים או שהשיחה מגיעה לקצה שלה, ופרטים מתחילים להישמט. שום דבר לא הולך לאיבוד, כי הרשומות שלך בקבצים ולא בשיחה. אני כותבת עכשיו פתק מסירה קצר, והשיחה הבאה תקרא אותו ראשון.»

English twin of that handoff line, also fixed: "This is a good moment to start a new chat. Long chats get heavy: at some point the early parts get shortened or the chat reaches its limit, and details start to slip. Nothing is lost, because your records are in your files and not in the chat. I'm writing a short handoff note now, and the next chat will read it first."

בלוק הסנכרון של הלוח, שורה ראשונה כלשונה: `◇ עדכון מהשיחה · DD.MM.YYYY`
ואחר כך שורה לכל תוספת: `<יעד> + · <השורה כפי שתיכנס לקובץ>`
היעדים: `תסמינים` · `ציר הזמן` · `תרופות` · `שאלות` · `תיבת קליטה` · `פרופיל` · `ממצאים`

שדה האלרגיות, שורה אחת שמתחילה בדיוק `אלרגיות:`, רק אם נשאלו. שדה שלא נשאלו עליו לא נכתב, ובלי «לא תועד».

## דף הכנה לביקור (עמוד אחד)

```
*המסמך הזה נועד לתמוך בשיחה עם הצוות המטפל, לא להחליף אותה ולא להוביל לפעולה בעצמו.*
[שם/כינוי] · [שורת המצב במילים של המשתמש/ת] · [הביקור, התאריך]
**אלרגיות:** [רשימה] / לא תועד
## השאלות
[לפי עדיפות; בקבוצות לפי בעל/ת תפקיד כשצריך]
1. [השאלה, קריאה בקול]. למה השאלה: [שורה אחת; תווית רובד אם נולד ממחקר]
   תשובה: ____________
## תרופות כיום
[שורה לפריט: שם · מינון · תדירות · מאז · תגובות] · הופסקו לאחרונה: [מסומן, עם תאריך]
## מה השתנה מאז הביקור האחרון
[מקובץ לפי תבנית, לא לפי תאריכים]
## מה נוסה ומה קרה
[מציר הזמן: ניסיון · תוצאה · חלון תגובה מתועד אם יש, עם ייחוס מקור]
## לאישור עם הרוקח/ת
[מתוך קובץ התרופות]
## הערות מהביקור
[רווח ריק. הדף מצפה לכתב יד]
```

**מצב חזרה:** נוסף סעיף «מה סביר שישאלו אותך»: השאלה הצפויה, למה שואלים אותה, מקום לתשובה מוכנה.

כשאין כמעט רשומה, שני משפטים מספיקים לדף שעדיין עומד: הביקור, והדבר שאסור שלא ייאמר. שלוש השאלות האוניברסליות (מה הבעיה שלי, מה אני צריכה לעשות, למה זה חשוב) הן הרצפה הזאת, לא אבחנה. מקור הרעיון: Ask Me 3, Institute for Healthcare Improvement.

## סט שאלות עם נימוק

```
*שורת המסגור*
לכל שאלה: [השאלה]. למה השאלה: [נימוק בשורה, תווית רובד אם רלוונטי]. למי: [תפקיד]. מקור: [שם המסמך שהוליד]
[אם נכללת שאלת "האם נשקל X": תמיד בצורת "שווה לשאול האם X נשקל, בגלל (התבנית) + (המקור)", ותמיד עם שורת הכבוד: גם תשובה של 'נשקל והוחלט אחרת' היא תוצאה טובה ושימושית.]
מצב ריק: "אין כרגע שאלות פתוחות." + שורה אחת על איך שאלות נולדות.
```

## סיכום מהלך (עמוד עד שניים, לרופא/ה חדש/ה)

```
*שורת המסגור* · [כינוי] · [שורת המצב]
## הסיפור בקצרה          [ציר הזמן דחוס, כרונולוגי]
## תרופות, היום ומה שנוסה [כולל תוצאות והפסקות]
## התבנית הנוכחית         [תסמינים מקובצים]
## ממצאים מאנשי מקצוע     [מיוחסים בלבד; ריק נשאר ריק וגלוי]
## השאלות הפתוחות המרכזיות
## מה המסמך הזה           [תקציר מזוער שהמשתמש/ת בחר/ה לשתף, בלי טענות על הסרת זיהוי]
```

## תקציר מזוער לשיתוף

```
[כינוי בלבד] · [שורת המצב] · אלרגיות: [רשימה]/לא תועד
[הרשימה המלאה כולל הפסקות אחרונות · תסמינים אחרונים בסולם קל/בינוני/קשה · הדאגות במילים פשוטות · הבקשה]
"תשובה במילים שלך, מספיקה לגמרי."
[נמסר למשתמש/ת לשליחה. לעולם לא נשלח על ידי הכלי.]
```

## פתק מסירה (לשיחה הבאה, לא רשומה)

```
# פתק מסירה · DD.MM.YYYY
מה נעשה: [שורה ניטרלית. בלי שם, בלי כינוי, בלי תפקיד, בלי הסכמה, בלי פרט רפואי]
מה מחכה: [צעד אחד פתוח, באותם גבולות]
הצעד הבא: לצרף את my-record.md כדי להמשיך. הרשומה קובעת.
```

עד עשר שורות. בלי שם, בלי כינוי, בלי תפקיד, בלי הסכמה, ובלי פרט רפואי. הפתק מצביע. הוא לא נושא את מה שנשמר. אם אין עדיין קובץ, אומרים את זה ומציעים לכתוב את `my-record.md`. לא שמים את התוכן בפתק, ולא בזיכרון. כל פתק חדש מחליף את הקודם. בלי כתיבה לתיקייה, אותו נוסח נמסר כבלוק אחד להעתקה.

## כותרות קובצי הרשומות

שתי הצורות תקינות. קובץ שכבר נפתח בנוסח הישן לא נפתח מחדש.

- profile: `# הפרופיל שלי` · «מי כאן, והעדפות. הקובץ שלך. לספר לי, או לערוך בעצמך.»
- medications: `# תרופות` · «**אלרגיות למעלה, תמיד.** מה שנלקח היום, מה שהופסק ולמה. כלום לא נמחק.»
- timeline: `# ציר הזמן` · «מה קרה ומתי, שורה לאירוע, החדש למעלה.»
- symptoms: `# יומן תסמינים` · «תבנית חשובה משלמות. ימים חסרים זה נורמלי.»
- open-questions: `# שאלות פתוחות` · «כל מה שמחכה לצוות המטפל, כולל מה שנשקל והונח בצד, עם הסיבה, במילים שלהם.»
- professional-review: `# ממצאים מאנשי מקצוע` · «רק מה שאנשי מקצוע אמיתיים אמרו, כלשונו. ריק כאן הוא מידע אמיתי, לא כישלון.»
- inbox: `# תיבת קליטה` · «כל מה שעוד לא סודר: קליטות, הצעות, דברים לאחר כך. שום דבר לא נכנס לרשומות בלי אישור.»
- שורת התאריך בכל קובץ: `עודכן לאחרונה: DD.MM.YYYY · [מילה אחת]`
===== END package/references/report-templates.md =====

===== END PART 11 =====
החלק הבא: advolog-part-12.md
