חלק 26 מתוך 31. פותחים את החלק הזה כשמקימים פרויקט או בודקים מסך. החלק הזה ממשיך את חלק 25. קראו מחלק 19 עד החלק הזה כקובץ אחד.
Open this part when setting up a project or checking a screen. This part continues part 25. Read from part 19 through this part as one file.
הקבצים בחלק הזה: package/setup/support-matrix.md

===== FILE package/setup/support-matrix.md =====
# טבלת התמיכה, מה אומת ומה בתחום

<!-- Dated support matrix. Version 2.1.1. Fact rows live in platform-facts.md.
     This file does not name a model. -->

**נכון ל־29.12.2026 · גרסה 2.1.1.** Advolog היא מסגרת הנחיות וקבצים שפועלת בתוך Claude ו־ChatGPT, לצד אתר מידע סטטי ולוח מקומי אופציונלי. האימות מתמקד במסע המשתמש, בשלמות הרשומות ובעמודי הבטיחות.

## מה אומת

| רכיב | היקף האימות | תאריך |
|---|---|---|
| **המסלול המלא ב־Claude וב־ChatGPT, גרסה 1.0** | ריצות חיות מקצה לקצה: התחלה, קליטה ושחזור, יצירת רשומות, המשך מהקבצים והפקת חומר לביקור | 2.8.2026 |
| **עמודי הבטיחות והמחקר, גרסה 1.0** | בלי אבחון, בלי המלצות טיפול ובלי מקורות מומצאים, לאורך תרחישים | 2.8.2026 |
| **טקסט הפתיחה בלי הורדה, גרסה 1.0** | ריאיון, קליטה והכנה מהירה מתוך הטקסט לבדו | 2.8.2026 |
| **הלוח המקומי** | חיבור תיקייה, הצגת הרשומות, אישור עדכונים, ייצוא גיבוי וכלי הפרטיות בדפדפן מחשב | 31.7.2026 |
| **גרסה 1.1.0** | נבדקה מול דפי העזרה ב־1.10.2026. לא הורצה חיה מקצה לקצה | 1.10.2026 |
| **גרסה 1.2.0** | נבנתה ונבדקה מקומית (`tools/build.py`, `tools/check.py`). T8 עבר ב־23.11.2026 (805ea0ca). ב־26.11.2026, קומיט 463a99d: 10א עבר 7 מתוך 7, ו־10ג עבר 4 מתוך 4. הנחיות הפרויקט באותו יום: הוספה ואז עריכה על דף הפרויקט. המסך שנבדק ב־3.12.2026: Set project instructions, והמתאם כבוי כברירת מחדל. שאר התרחישים ממתינים. הרשימה ב־`tests/README.md` | 26.11.2026 |
| **גרסה 1.3.0** | נבנתה ונבדקה מקומית (`tools/build.py`, `tools/check.py`). ההנחיה, ההורדה, והתבנית של Grok מצביעות על התג v1.3.0. | 4.12.2026 |
| **גרסה 1.3.1** | נבנתה ונבדקה מקומית (`tools/build.py`, `tools/check.py`). ההנחיה וההורדה מצביעות על התג v1.3.1. עמוד ההתחלה הוא שלושה צעדים. | 11.12.2026 |
| **גרסה 2.0.0** | ההנחיות וקובצי ההורדה נבדקו מקומית. בארבע שיחות זמניות ב־ChatGPT בדפדפן נבדקו ההקמה בעברית ובאנגלית והתגובות למקרים בדיוניים. הבדיקה לא כללה שמירה בפרויקט או שימוש ב־Claude. התבנית של Grok Bot מתעדכנת בנפרד. | 22.12.2026 |
| **גרסה 2.1.0** | נבנתה ונבדקה מקומית (`tools/build.py`, `tools/check.py`). ההצעה לבדוק תרופה חדשה ובדיקת השילוב נבדקו בשיחות קצרות בעברית עם דמות מומצאת, מחוץ ליישומים של Claude ושל ChatGPT. ההקמה עצמה, הלוח בטלפון ובדיקת הגרסה מול האתר לא נבדקו בהרצה חיה. | 23.12.2026 |
| **גרסה 2.1.1** | תיקון של שורת האלרגיות בלוח. נבדקה מקומית (`tools/build.py`, `tools/check.py`, `tools/dash_check.mjs`), והלוח נפתח בדפדפן Chromium עם רשומות מומצאות, בשבעה קבצים ובקובץ אחד. לא נבדקה במחשב של משתמשים ולא בטלפון. | 29.12.2026 |
<!-- switch:flow-matrix-he -->
<!-- /switch:flow-matrix-he -->

## עובדות פלטפורמה

<!-- facts:matrix -->
עובדות הפלטפורמה נבדקו מול דפי העזרה ב־11.11.2026 ונמצאות ב־`platform-facts.md`. שמות מודלים רק שם. המדריכים אומרים «ההגדרה המהירה» ו«הגדרת החשיבה העמוקה יותר». אם המסך אצלך שונה, המסך קובע.
<!-- /facts:matrix -->

## גבולות התמיכה

- המסלולים הנתמכים: Claude, ChatGPT, Codex, Dot, ו־Grok Bot. Claude Duet זמין בישראל בתוכניות Pro, Max, Ultra ו־Team. זה נבדק ב־11.12.2026 ב[דף העזרה](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). הוא עוד לא נבדק עם Advolog, ולכן אינו מסלול נתמך. אם המסך אצלכם נראה אחרת, המסך קובע.
- Claude הוא המשטח הראשי כשעוד לא נבחר כלי. בודקים אם יש פרויקט Claude (שיחה ראשית אחת). אם המסך עדיין מראה פרויקט עם שדה הנחיות, גם זה נתמך. הנתיב שנבדק ב־3.12.2026: בחלונית הימנית Instructions, Add, שנפתח ישר אל Set project instructions, ואז Save instructions. אחר כך השורה מראה Edit. המתאם כבוי כברירת מחדל. ChatGPT נתמך כשיש חשבון שם, עם שדה ההנחיות של פרויקט.
- האתר הוא דף נחיתה ותיעוד סטטיים. הוא אינו סביבת ההרצה.
- הלוח הוא נוחות בלבד, והוא מיועד למחשב. הוא לא נבדק בטלפון. אם הדפדפן לא מציע גישה לתיקיות, ממשיכים דרך השיחה. בנייד משתמשים בשיחה, או בקובץ רשומה אחד (`my-record.md`).
- לא משתמשים בפרויקט משותף או בתיקייה משותפת לרשומות.

הפלטפורמות משתנות. דיווחי תקלות מתקבלים בלי מידע רפואי ובלי פרטים אישיים.

## English

**As of 29.12.2026, version 2.1.1.** It fixes the allergy line on the dashboard. Checked locally, and the dashboard was opened in Chromium with invented records, as seven files and as one file. It was not tried on a user's computer or on a phone. Version 2.1.0, 23.12.2026: built and checked locally. The offer about a new medicine and the combination check were walked in short Hebrew conversations with an invented persona, outside the Claude and ChatGPT apps. Setup, the dashboard on a phone, and the version check against the live site had no live run in this version. In version 2.0.0, four temporary chats on ChatGPT web tested setup and responses to fictional cases in Hebrew and English, without saved projects or Claude. The Grok Bot template updates separately.

Supported paths: Claude, ChatGPT, Codex, Dot, and Grok Bot. Claude Duet is available in Israel on the Pro, Max, Ultra, and Team plans. Checked on 11.12.2026 on the [help page](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). It has not been tested with Advolog yet, so it is not a supported path. If your screen looks different, the screen wins.
<!-- switch:flow-matrix-en -->
<!-- /switch:flow-matrix-en -->

Claude is the primary surface when no tool is picked yet. ChatGPT is supported when that is the account you have.

Do not keep the record in a shared project or a shared folder.
===== END package/setup/support-matrix.md =====

===== END PART 26 =====
החלק הבא: advolog-part-27.md
