# יומן שינויים · Changelog

כל גרסה: מה השתנה, במילים פשוטות. הרשומות שלך לא מושפעות משום עדכון. הסכימות רק מוסיפות, לעולם לא משכתבות.

---

## 2.1.1, טרם פורסמה · Unreleased

### עברית

**תיקון בטיחות בלוח.** השורה שבראש הלוח יכלה להראות «אלרגיות: לא תועד» גם כשרשומה אלרגיה: כשהשורה הייתה מודגשת, כשהתחילה בסימן של רשימה, כשנכתב «אלרגיות לתרופות», או כשנכתב ליד האלרגיה שהתגובה לא תועדה. עכשיו השורות האלה נקראות, וכל האלרגיות מוצגות. שמות תרופות כמו קודאין הוצגו בלי צבע ההתראה, וגם זה תוקן.

**כשהלוח לא בטוח.** אם מוזכרת אלרגיה במקום אחר ברשומות, הלוח מבקש לבדוק ואומר באיזה קובץ.

**עדכון של שורת האלרגיות.** בלוק עדכון מחליף גם שורה מודגשת, והערך הקודם נשאר מתחתיה. בלוק שכתוב בו «לא תועד» לא מחליף אלרגיה רשומה.

**רשומה בקובץ אחד.** טקסט שכתבתם בראש הקובץ my-record.md, לפני החלק הראשון, נשאר בו גם אחרי שהלוח שומר. חלק שמופיע בקובץ פעמיים נשמר כולו. אם יש בתיקייה גם שבעה קבצים וגם קובץ אחד, ההודעה על זה מוצגת עכשיו.

**שמירה שנכשלה.** אפשר לנסות שוב, והפריט נשמר.

הלוח הוא קובץ בתיקייה שלכם. כדי לקבל את התיקון צריך את קובץ הלוח של הגרסה הזאת.

### English

**A safety fix on the dashboard.** The line at the top could say "allergies: not recorded" even when an allergy was listed: when the line was in bold, when it began with a list mark, when it said "medicine allergies", or when the note next to the allergy said that the reaction was not recorded. These lines are now read, and every allergy is shown. Codeine and other medicines whose Hebrew name contains the word for "none" were shown without the alert color, and that is fixed too.

**When the dashboard is not sure.** If an allergy is mentioned elsewhere in the records, the dashboard asks you to check and names the file.

**Updating the allergy line.** An update block now replaces a bold line too, and the earlier value stays below it. A block that says "not recorded" does not replace a listed allergy.

**A record in one file.** Text you wrote at the top of my-record.md, before the first part, stays there after the dashboard saves. A part that appears twice in the file is kept whole. If the folder has both the seven files and the one file, the notice about it is now shown.

**A save that failed.** You can try again, and the item is saved.

The dashboard is a file in your folder. To get the fix you need the dashboard file from this version.

---

## 2.1.0, 23.12.2026

### עברית

**תרופה חדשה.** כשמספרים שהתחילו, שינו או הציעו לכם תרופה, העוזרת מציעה פעם אחת לבדוק מה ידוע עליה, על השילוב שלה עם שאר התרופות שלכם ומה מטופלים אחרים מדווחים, ולהפוך את זה לשאלות לרופא או לרוקח. שום בדיקה לא מתחילה בלי כן. אם עניתם לא, היא לא תציע שוב לאותה תרופה. סימנים דחופים תמיד קודמים.

**בדיקת שילוב.** אפשר לבקש «תבדקי את השילוב הזה», כולל תוספים ותרופות בלי מרשם. בסוף כתוב אילו מקורות נבדקו, באיזה תאריך ומה לא נבדק. העוזרת אף פעם לא אומרת ששילוב בטוח. הרוקח מאשר.

**הקמה קצרה יותר.** הדרך הראשונה היא סוכן עם גישה לתיקייה אחת, שעושה את כל ההקמה בעצמו. ההדבקה בצ׳אט רגיל נשארת למי שאין לו סוכן כזה. במקום רשימת ציטוטים מהקבצים מקבלים שורה אחת, והפרטים מופיעים אם מבקשים או אם משהו חסר.

**גרסה חדשה.** העוזרת יכולה לקרוא קובץ ציבורי אחד עם מספר הגרסה האחרונה. שום דבר עליכם לא נשלח. תיקון בטיחות נאמר מיד, עדכון רגיל מחכה להפוגה. מעדכנים רק אחרי כן, אחרי גיבוי, והרשומות לא נמחקות ולא נכתבות מחדש. ערכות שהותקנו לפני הגרסה הזאת עדיין לא יודעות לבדוק.

**כרטיס שאלות לטלפון.** שלוש השאלות הראשונות לביקור, באותיות גדולות. נבנה רק אחרי כן.

**גם זה.** כתוב במפורש שהלוח מיועד למחשב ולא נבדק בטלפון. נוסף הסבר על מאגר התרופות של משרד הבריאות. לעובדות הפלטפורמה ולקובץ המערכת הישראלית נוספו אחריות ותאריך בדיקה הבא. בעמוד «איך משתמשים» נוספו שני מקרים.

בליבה קוצרו משפטים שחזרו על עצמם כדי להישאר בתוך 7,000 התווים. אחד־עשר עמודי הבטיחות נשארו.

### English

**A new medicine.** When you say that a medicine was started, changed or proposed, the assistant offers once to check what is known about it, about combining it with your other medicines, and what other patients report, and to turn that into questions for your doctor or pharmacist. Nothing starts without a yes. After a no, she does not offer again for that medicine. Urgent signs always come first.

**A combination check.** You can ask her to check a combination, including supplements and medicines bought without a prescription. The answer ends with which sources were checked, on what date, and what was not covered. She never says that a combination is safe. The pharmacist confirms.

**A shorter setup.** The first path is an agent with access to one folder, which does the whole setup itself. Pasting into a plain chat stays for anyone without such an agent. Instead of a list of quotes from the files you get one line, and the details appear if you ask or if something is missing.

**A newer version.** The assistant can read one public file with the latest version number. Nothing about you is sent. A safety fix is said right away, and an ordinary update waits for a pause. An update happens only after a yes and a backup, and your records are not erased or rewritten. Copies installed before this version do not know how to check yet.

**A question card for the phone.** The first three questions for a visit, in large letters. Built only after a yes.

**Also.** The guides say plainly that the dashboard is made for a computer and was not tested on a phone. There is a note on the Ministry of Health's medicines registry. The platform facts and the Israeli-system file have an owner and a next review date. The How to use page has two more cases.

Repeated sentences in the core were shortened to stay within 7,000 characters. The eleven safety walls stay.

---

## 2.0.0 · Advolog 2.0, 22.12.2026

### עברית

אם תשאלו מה יכול להסביר את התסמינים, העוזרת שלכם יכולה להציע גם אפשרויות חדשות. לכל הסבר חדש היא מצרפת מקור רשמי או מדעי שבדקה, מסבירה מה עדיין חסר ועוזרת לכם לנסח שאלה לרופא. היא לא קובעת אבחנה ולא ממליצה על טיפול.

הוראות ההקמה והקבצים להורדה מפנים לאותה גרסה. אם כבר התקנתם את הערכה, היא לא תתעדכן מעצמה. התבנית של Grok Bot מתעדכנת בנפרד.

עמוד «איך משתמשים» נבנה מחדש סביב 14 מצבים ו־33 מקרים, עם דוגמה מקופלת בכל כרטיס. בשלושת הכרטיסים שמציגים בקשות שאינן נתמכות, הדוגמאות מופיעות בלי כפתור העתקה. עמוד «מתחילים» עודכן באותו נוסח, כולל כרטיס Grok Bot. לסמלי המצבים נוספו איורים קטנים, וכפתור ההעתקה מראה סימון קצר. תפריט הכותרת נשאר מסודר במסך צר.

### English

When asked, the assistant can discuss new possible explanations, cite a verified official or scientific source for each, identify gaps and help you ask your doctor a question. She cannot diagnose or recommend treatment.

The setup instructions and downloads use the same version. Existing installations do not update automatically. The Grok Bot template updates separately.

The How to use page is rebuilt around 14 situations and 33 cases, with a folded example on every card. The three cards showing unsupported requests display examples without copy buttons. The Getting started page uses the same copy, including a Grok Bot card. Situation chips have small icons, and the copy button shows a short confirmation. The header menu stays tidy on a narrow screen.

---

## 1.3.1, 11.12.2026

### עברית

איפה החבילה נפתחת. סוכן עם תיקייה, כולל Grok Bot, מוריד ומחלץ את החבילה לתיקייה חדשה, רק בשביל זה, למשל `/workspace/advolog-package/`. לפני ההורדה הוא בודק שהתיקייה לא קיימת או ריקה. אם יש בה קבצים, הוא לא משתמש בה ובוחר שם ייחודי חדש. הוא לעולם לא מחלץ לתיקיית פרויקט קיימת או לתיקייה הנוכחית, והוא כותב את הנתיב המוחלט המדויק בשורה נפרדת, כטקסט רגיל, כדי שטקסט מימין לשמאל לא ישבש אותו. הכלל נמצא בהנחיית ההקמה, ב־`package/setup/agents.md`, במדריך של Grok, בתבנית של Grok, ב־`CLAUDE.md` וב־`AGENTS.md`, ובעמוד הסוכנים באתר. נוסף לו שלב בבדיקת הייבוא של Grok. הסיבה: בבדיקת ייבוא חיה, אחרי כן אחד, החבילה של v1.3.0 חולצה לתיקייה קיימת ולא ריקה.

הקמה חדשה. מדביקים קודם. העוזרת מסבירה ושואלת כן אחד, וכן הזה קורא רק את החבילה הציבורית. אחריו שאלת פרטיות, שאלה על הדרך, והפרויקט, הכול בתוך השיחה. אין יותר בדיקת הגדרות לפני ההדבקה. מסלול הגיבוי הוא רק כשאין גישה לאינטרנט. שלושת המתגים ב־`tools/setup_flow.py` דלוקים: שאלת הפרטיות בשלוש בחירות, האפשרות להתחיל כאן בשיחה בלי פרויקט, וההקלטות. כפתורי ההתחלה מחכים לתג חדש. ההנחיה לבדיקה נוצרת בבנייה. התרחישים ב־`tests/setup-flow.md`.

האתר הציבורי סופר כניסות לדפים במונה בלי עוגיות של Cloudflare Web Analytics. שום דבר שנכתב ל־AI לא מגיע אל Advolog. עמוד הפרטיות ועמוד הבית אומרים את זה ביושר.

עמוד ההתחלה הוא שלושה צעדים. עמוד «איך משתמשים» מראה איך השיחה נשמעת. Claude Duet זמין בישראל בתוכניות בתשלום, נבדק ב־11.12.2026, ועוד לא נבדק עם Advolog. בשורת הרופא כתוב כמה דקות, והדקות שיש לכם יוקדשו לדברים הנכונים.

### English

Where the package goes. An agent with a folder, Grok Bot included, downloads and extracts the package into a new folder used only for this, for example `/workspace/advolog-package/`. Before the download it checks that the folder does not exist or is empty. If it has files, it never reuses it and picks a new unique name. It never extracts into an existing project folder or the current folder, and it writes the exact absolute path on its own line, in plain text, so right-to-left text does not garble it. The rule is in the setup prompt, `package/setup/agents.md`, the Grok guide, the Grok template, `CLAUDE.md` and `AGENTS.md`, and the site's agents page. The Grok import test gained a step for it. The reason: in a live import test, after one yes, the v1.3.0 package was extracted into an existing, non-empty folder.

A new setup. Paste first. The assistant explains and asks for one yes, and that yes reads the public package only. Then a privacy question, a question about the path, and the project, all inside the chat. There is no settings check before the paste anymore. The fallback is only for when there is no web access. The three switches in `tools/setup_flow.py` are on: the three-choice privacy question, starting here in the chat without a project, and the recordings. The Start buttons wait for a new tag. The test prompt is generated by the build. The cases are in `tests/setup-flow.md`.

The public site now counts page visits with a cookieless Cloudflare Web Analytics counter. Nothing written to the AI reaches Advolog. The privacy page and the home page say so honestly.

The start page is three steps. The how-to page shows how a chat sounds. Claude Duet is available in Israel on paid plans, checked 11.12.2026, and not yet tested with Advolog. The doctor line says a few minutes, and those minutes are given to the right things.

---

## 1.3.0, 4.12.2026

### עברית

ההנחיה, כפתור ההורדה באתר, והתבנית של Grok מצביעים על התג v1.3.0. שורת המשנה: לא צריך ללמוד רפואה כדי להגיע לרופא מוכנים. שורת הפתיחה: ערכה חינמית ופתוחה שהופכת חודשים של התמודדות לעמוד אחד שהרופא קורא, בתוך ה־AI שכבר יש לכם. הביוגרפיה הציבורית: הילה גורן, PhD. בהדבקה מעתיקים את כל קובץ ההנחיות מהכתובת הגולמית. הטקסט מתחיל ב־# Advolog constitution. עמוד «למה» מצטט את מספר הגולשות והגולשים של כל־זכות, נכון לסוף 2025.

### English

The setup instruction, the site download, and the Grok template point at tag v1.3.0. The sub-line: You shouldn't have to study medicine to walk into an appointment prepared. The pitch: A free, open toolkit that turns months of coping into one page your doctor reads, inside the AI you already use. Public bio: Heela Goren, PhD. At the paste step, copy the whole instructions file from its raw address. The text starts with # Advolog constitution. The why page cites Kol Zchut's visitor figure, as of the end of 2025.

---

## 1.2.0, 11.11.2026

### עברית

ההנחיות הקצרות תמיד נטענות. שש־עשרה היחידות הפכו לשתים־עשרה יכולות שנקראות לפי הרגע. אותו מקור מייצר את קובצי האתר, את קובץ הגיבוי, ואת קובצי ה־zip. הרשומות הקיימות לא נכתבות מחדש. כותרת ישנה, גם עם מקף ארוך, נשארת תקינה. נוסף קובץ רשומה אחד, `my-record.md`, שקול לשבעה הקבצים, למי שעובד באתר או בטלפון.

באתר: מעתיקים את ההנחיות ומעלים קובץ אחד. בתוכנית החינמית של ChatGPT זו הדרך, כי יש 3 העלאות ביום. ההנחיות נשמרות עד 7,000 תווים, כולל עברית. הילה אישרה את התקרה. OpenAI לא פרסמה מספר, ובדיקה חיה T1 עוד תאשר שהשדה מחזיק את כולם. הדבקה מעל 10,000 תווים בצ'אט הופכת לקובץ מצורף, ולכן טקסט ההתחלה הוא בלוק אחד, לא יחד עם ההנחיות.

הדרך הראשית להקמה היא הנחיה אחת: העוזרת קוראת את המאגר, מסבירה, אומרת מה על המסך, ושואלת כן אחד. כן הוא רק לחבילה הציבורית. ב־Claude, אם יש פרויקט עם שיחה אחת, ממשיכים בה. הפתק הוא למעבר למקום אחר. פתק המסירה בלי שם ובלי הסכמה. אם הקובץ לא מצורף ומבקשים טיוטה לרופא, לקופה, או למרפאה, המשפט הראשון הוא «הרשומה לא מצורפת», ואז שאלה: עלייך או על מישהי שאת מלווה. עלייך: טיוטה מהצ'אט, בלי שליחה. על מישהי אחרת: אין טיוטה עד ש־`my-record.md` עם הסכמה קריאה מצורף, ויש רישום פרטי. הסכמה לטיוטה נקראת רק מ־`my-record.md` המצורף. פתק מסירה וקובץ זיכרון אינם הרשומה. כשטיוטה נמנעת, מציעים רישום פרטי, ולא «מתחילים מחדש». ההנחיות לא משתנות בלי כן. ההנחיות, נבדק 26.11.2026, על דף הפרויקט: הוספה ואז עריכה. הנתיב עם גלגל השיניים הוא הגיבוי מ־23.11.2026. מומלץ לכבות את מתג המתאם. זיכרון החשבון עשוי להיות פעיל. לרשומה רפואית כדאי לשקול לכבות. אם נשאר שדה הנחיות, מדביקים שם. בתיקייה פותחים מחדש את package/. לא מורידים zip ביד. בלי אינטרנט או בלי יצירת קבצים עושים את אותו צעד אחרון בלי ההורדה. Advolog היא חבילה, לא אתר: בכל דרך שפותחים אותה, העוזרת מכוונת אל ההקמה הכי מתאימה. התג v1.2.0 נוצר רק בשחרור. Claude הוא המשטח הראשי. העוזר האישי נקרא Dot, ביחיד, וגם Grok Bot. Duet עדיין לא זמין בישראל. ברירת המחדל המומלצת, איפה שהתוכנית מציעה אותה, היא מאמץ בינוני. צעד הייעוץ הרשות נקרא Fable, פעם אחת, והעוזרת לא מחליפה לבד. אם המסך לא מראה מוצר נפרד משיחת Claude, עובדים בשיחה.

שמות המודלים האחרים רק ב־`package/setup/platform-facts.md`. Fable נקרא גם ביכולות של צעד הייעוץ. העובדות שם נבדקו ב־11.11.2026. שורות שדורשות ריצה בחשבון נשארו ממתינות. עמודי הבטיחות לא נחלשו. הריצה החיה של התרחישים ממתינה.

נוספו תודות ב־README ובגלריה: מה שהחבילה מצטטת, ובנפרד עבודות דומות שכדאי להכיר. עמוד הפרטיות כולל את צעדי ביטול האימון, נבדקו 26.11.2026. ב־ChatGPT המתג הוא Improve the model for everyone, תחת Data controls, ודלוק כברירת מחדל בחשבון אישי. זיכרון החשבון ב־Claude עשוי להיות פעיל.

בלוח, אחרי מעבר לחיצות ב־26.11.2026: ביטול בחירת התיקייה, או כשל בה, אומרים משפט קצר. «הודעה לשיחה» כתובה בשער כצריכה תיקייה מחוברת. «הכנסה» מוסיפה מתחת לטקסט שכבר נכתב. ההודעה על ההעתקה אחידה, גדולה יותר, ונשארת כארבע שניות. frame-ancestors הוסר מתגית ה־CSP.

נוסף עמוד «למה», עם תרשימים מהמספרים שנבדקו: המתנה למומחה, ניירת בביטוח הלאומי, מטפלים, ושימוש ב־AI בארצות הברית. אוריינות הבריאות (D18, D19) לא על העמוד: הדוח יושב באתר אישי. המספר של כל־זכות לא על העמוד. נוסף מדריך לעוזר אישי, באתר וב־`package/setup/agents.md`. בעמוד הפרטיות: הסיכום החודשי Reflect, וזיכרון משיחות Health. בתודות: F-Cancer, וגם Patients Use AI. כלל המקורות חל על מספרים, לא על תודות.

### English

The short instructions are always loaded. Sixteen units became twelve skills, read when the moment fits. One source generates the web files, the fallback file, and the zips. Existing records are not rewritten. An old header, including one with an em dash, stays valid. A single record file, `my-record.md`, is equivalent to the seven files, for the web and the phone.

The primary setup is one instruction: the assistant reads the repository, explains, says what is on the screen, and asks for one yes. Yes fetches the public package only. On Claude, if a Project has one chat, you continue in it. The note is for a move to another place. The handoff note has no name and no consent. If the file is not attached and they ask for a draft for a doctor, a clinic, or a fund, the first sentence says the record is not attached, then asks whether it is about them or someone they care for. About them: a draft from the chat, not sent. About someone else: no draft until `my-record.md` with readable consent is attached, and private logging is offered. Consent for a draft is read only from the attached `my-record.md`. A handoff note and a memory file are not the record. When a draft is withheld, private logging is offered, not "start over." The instructions are not changed without a yes. They are saved on the project page, Add then Edit, checked 26.11.2026. The gear path is the 23.11.2026 fallback. Turn the coordinator switch off. Account memory may be on. For a medical project, consider turning it off. If an Instructions field is still there, paste into it. A folder install reopens package/. A zip by hand is not the primary path. Without web access or file creation, do that same last step without the download. Advolog is a package, not a site: whichever way you open it, your assistant guides you to the best available setup. The tag v1.2.0 is created only at release. Claude is the primary surface. The personal agent is named Dot, singular, and Grok Bot. Duet is not yet available in Israel. The recommended default, where the plan offers it, is medium effort. The optional consult step is named Fable, offered once, and the assistant does not switch it on by itself. If the screen does not show a product separate from Claude chat, use the chat.

On the web fallback: paste the instructions and upload one file. On ChatGPT Free that is the path, because there are 3 uploads a day. The instructions stay at or under 7,000 characters, Hebrew included. Heela approved that cap. OpenAI publishes no number, and live test T1 still confirms the field holds it. A chat paste over 10,000 characters becomes an attachment, so the starting text is one block, not the instructions as well.

Other model names live only in `package/setup/platform-facts.md`. Fable is also named in the consult-step skills. Those facts were checked on 11.11.2026. Rows that need a run in an account stay pending. The safety walls were not weakened. A live run of the scripts is pending.

Credits were added to the README and the gallery: what the package cites, and, separately, similar work worth knowing. The privacy page now has the training opt-out steps, checked 26.11.2026. In ChatGPT the toggle is Improve the model for everyone, under Data controls, and it is on by default on a personal account. Claude account memory may be on.

On the dashboard, after a click-through on 26.11.2026: cancelling the folder picker, or a real failure, says so in one short line. The gate says the message box needs a connected folder. Insert adds below text already typed. The copy notice is one wording, larger, and stays about four seconds. frame-ancestors was removed from the meta CSP.

A Why page was added, with charts from the checked numbers: specialist waits, Bituach Leumi paperwork, caregivers, and AI use in the United States. Health literacy (D18, D19) is not on the page: the report is on a personal site. The Kol Zchut figure is not on the page. A personal-agent guide was added, on the site and in `package/setup/agents.md`. The privacy page notes the Reflect monthly recap, and memories from Health chats. Credits add F-Cancer, and Patients Use AI stays. The source rule covers cited numbers, not thank-you credits.

---

Each release: what changed, in plain words. No update touches your records — schemas only add, never rewrite.

---

## 1.1.0 — 1.10.2026

### עברית

**חדש**

- **יחידת מסירה (היחידה השש־עשרה).** אחרי רישום, או אחרי שתיים־שלוש משימות, העוזרת מציעה לפתוח שיחה חדשה — בשורה אחת, עם הסיבה: שיחות ארוכות נעשות כבדות ופרטים מוקדמים נשמטים. שום דבר לא הולך לאיבוד, כי הרשומות בקבצים. היא כותבת פתק מסירה קצר שהשיחה הבאה קוראת ראשון: קובץ `handoff.md` בתיקיית הרשומות כשאפשר לכתוב אליה, ובלוק אחד להעתקה בכל מקום אחר. הצעה אחת לשיחה; סירוב מכובד בשקט.
- **מודל ומאמץ, שורה לכל סוג עבודה** — במדריכי ההתקנה, בפרומפט הפתיחה ובטבלת התמיכה. רישום יומיומי: Instant ב־ChatGPT, Medium ב־Claude. הכנה לביקור וסיכומים: Think או High ב־ChatGPT, High ב־Claude. יחידות המיומנות עצמן נשארות בלי שמות מודלים: הן רק אומרות, בשורה אחת, מתי כדאי יותר חשיבה.
- **קובץ להגיש לרופא/ה, ב־Claude.** דף ההכנה לביקור וטבלת התרופות נוצרים כ־Claude Doc (בתוכניות שכוללות אותו), שמייצאים ל־Word או ל־PDF. ה־Doc פרטי עד שמשתפים אותו, וקישור שיתוף נמצא במרחק לחיצה אחת. ב־ChatGPT הפלט נשאר כמו שהיה.
- **זיכרון ב־Claude** — סעיף חדש במדריך: הזיכרון נפרד לכל פרויקט, ובריאות לא נשמרת בו אלא אם מדליקים «Include sensitive topics in memory». ההמלצה: להשאיר כבוי, במיוחד למלווים. אינקוגניטו אינו זמין בתוך פרויקטים.
- **העלאת מסמכים.** לחתוך או לכסות את מספר תעודת הזהות לפני כל העלאה. ב־ChatGPT מכתב סרוק מעלים כתמונה ולא כ־PDF (תמונות בתוך PDF לא נקראות), ובתוכנית החינמית יש 3 העלאות ביום. Claude קורא PDF סרוק במלואו עד 100 עמודים.

**תוקן**

- **זיכרון ב־ChatGPT:** המדריך אמר שפרויקט שנוצר עם זיכרון רגיל אי־אפשר להעביר לזיכרון ברמת הפרויקט. זה כבר לא נכון — משנים בהגדרות הפרויקט, בלי ליצור פרויקט חדש. צילום המסך הישן הוסר עד שיצולם מחדש.

**שורה אחת כל אחד**

- לא הופכים את הלוח ל־ChatGPT Site: Site אפשר לפרסם לכל הרשת, ושיחות עליו עשויות לשמש לאימון.
- חיבורי נתוני הבריאות ב־Claude וב־ChatGPT זמינים רק בארצות הברית, ואינם רלוונטיים בישראל.
- איננו מבטיחים הכתבה בעברית.
- Custom GPTs יוצאים משימוש (11.12.2026). Advolog בנוי על Projects — בלי שינוי.

**איך זה נבדק.** כל עובדת פלטפורמה נבדקה מול דפי העזרה הרשמיים ב־1.10.2026 ומפורטת ב־`package/setup/support-matrix.md`. שתי טענות שלא עמדו בבדיקה לא נכנסו: ש־Claude לעולם אינו מסכם שיחות ארוכות (הוא כן, כשהרצת קוד מופעלת), ונתון על אורך שיחה בתוכניות החינמיות של ChatGPT (לא נמצא מקור רשמי). החדש בגרסה הזאת עוד לא הורץ בריצה חיה מקצה לקצה.

**בהמשך (לא בגרסה הזאת)**

- אריזה כ־Claude Skill (קובץ ZIP להתקנה).
- תזכורת שבועית מתוזמנת: «לרשום את השבוע».

### English

**New**

- **A handoff unit (the sixteenth).** After a log entry, or after two or three tasks, the assistant suggests starting a new chat — one line, with the reason: long chats get heavy and early details slip. Nothing is lost, because the records are in the files. It writes a short handoff note that the next chat reads first: a `handoff.md` file in the record folder where it can write there, one copy block everywhere else. One suggestion per chat; a decline is honored quietly.
- **Model and effort, one line per kind of work** — in the setup guides, the starter prompt, and the support matrix. Everyday logging: Instant on ChatGPT, Medium on Claude. Visit prep and summaries: Think or High on ChatGPT, High on Claude. The skill units themselves stay free of model names: they only say, in one line, when more thinking helps.
- **A file to hand the doctor, on Claude.** The visit prep sheet and the medications chart are produced as a Claude Doc (on plans that include it), which exports to Word or PDF. A Doc is private until shared, and a shared link is one tap away. On ChatGPT the output is unchanged.
- **Memory on Claude** — a new guide section: memory is separate per project and leaves health out unless "Include sensitive topics in memory" is turned on. The recommendation: keep it off, caregivers especially. Incognito chats are not available inside projects.
- **Uploads.** Crop or cover the ID number before uploading anything. On ChatGPT a scanned letter goes up as a photo, not a PDF (images inside a PDF are not read), and the Free plan allows 3 uploads a day. Claude reads a scanned PDF in full up to 100 pages.

**Fixed**

- **ChatGPT memory:** the guide said a project created with regular memory could not be switched to project-only memory. That is no longer true — it is changed in the project's settings, with no need for a new project. The old screenshot was removed until it is retaken.

**One line each**

- Do not turn the dashboard into a ChatGPT Site: a Site can be published to anyone, and chats about it may be used for training.
- Health-data integrations in Claude and ChatGPT are US-only and do not apply in Israel.
- We do not promise Hebrew dictation.
- Custom GPTs are being retired (11.12.2026). Advolog is built on Projects — nothing changes.

**How this was checked.** Every platform fact was checked against the official help pages on 1.10.2026 and is listed in `package/setup/support-matrix.md`. Two claims that did not hold up were left out: that Claude never summarizes long chats (it does, when code execution is on), and a figure for chat length on ChatGPT's free plans (no official source found). What is new in this version has not yet had a full live end-to-end run.

**Next (not in this version)**

- Packaging as a Claude Skill (an installable ZIP).
- A weekly scheduled "log this week" nudge.

---

## 1.0.2 — 2.8.2026

שכבת המערכת הישראלית §7: כלי ראיות מקצועיים כגשר, לעולם לא כמקור לציטוט. · Israel layer §7: professional evidence tools as a bridge, never a citable tier.

## 1.0.1 — 2.8.2026

טבלת התמיכה מתעדת את הריצה החוזרת ב־ChatGPT; הערת פאנל הסנכרון בלוח. · The support matrix records the hardened ChatGPT rerun; dashboard sync-panel note.

## 1.0.0 — 2.8.2026

גרסה ראשונה. · First release.
