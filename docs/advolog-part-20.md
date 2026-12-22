חלק 20 מתוך 29. פותחים את החלק הזה כשמקימים פרויקט או בודקים מסך. החלק הזה ממשיך את חלק 19. קראו מחלק 17 עד החלק הזה כקובץ אחד.
Open this part when setting up a project or checking a screen. This part continues part 19. Read from part 17 through this part as one file.
הקבצים בחלק הזה: package/setup/setup-grok.md

===== FILE package/setup/setup-grok.md =====
# פתיחת Advolog בתיקייה עם Grok Bot

מה לשתף זו החלטה שלכם. לספר ל־Grok Bot על תרופות ותסמינים לא פחות בטוח מלספר ל־ChatGPT או ל־Claude, ו־Dot תעבור איתכם על אפשרויות הפרטיות כדי שתחליטו מתוך ידיעה. [פרטיות והרשאות](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

**איפה הרשומה?** בהקמה בתיקייה, הרשומה היא קובץ בשם `package/my-record.md`, ליד `core.md`. מומלץ לשמור את העותק העיקרי בתיקייה במחשב שלכם. אם התיקייה נמצאת במחשב הענן של Grok Bot, גם הקובץ נמצא שם וכל הבוטים שלכם יכולים לגשת אליו. בקשו מהבוט לציין באיזה מחשב ובאיזו תיקייה הקובץ נמצא. אם התיקייה בענן, בקשו עותק להורדה. הורדה משאירה את העותק שבענן במקומו. [המחשב והיישומים](https://docs.grok.com/grok-bot/computer-and-apps)

### פתיחת התיקייה ובחירת הרשאות

אם המסך אצלכם נראה אחרת, המסך קובע.

1. אם החבילה טרם הורדה, השתמשו ב[הנחיות ההקמה של גרסה v1.3.1](https://advolog.h2eapps.com/legacy/v1.3.1-privacy.1/package/web/setup-from-repo.md). ״כן״ אחד מוריד את [החבילה הציבורית](https://github.com/heelago/Advolog/releases/download/v1.3.1/advolog.zip), ורק אותה. הבוט מוריד ומחלץ לתיקייה חדשה, רק בשביל זה, למשל `/workspace/advolog-package/`. לפני ההורדה הוא בודק שהתיקייה לא קיימת או ריקה. אם יש בה קבצים, לא משתמשים בה: בוחרים שם ייחודי חדש. לעולם לא מחלצים לתיקיית פרויקט קיימת, לתיקיית עבודה משותפת כמו `/workspace/advolog/`, או לתיקייה הנוכחית. בקשו מהבוט לכתוב את הנתיב המוחלט המדויק בשורה נפרדת, כטקסט רגיל. אחרי החילוץ פתחו מחדש את התיקייה `package/` שבתוך הנתיב הזה. בקשו מהבוט לקרוא את `AGENTS.md` ואת `core.md` לפני שמתחילים. אם הוא לא מצליח לקרוא אותם, עוצרים כאן ולא ממשיכים בהקמה בתיקייה.
2. פתיחת תיקייה אינה דורשת ייבוא תבנית. אם בעתיד תבחרו להוסיף תבנית של צד שלישי, קראו קודם את התנאים המוצגים. הוספת התבנית היא הסכמה לתנאים. [תבניות ותנאים](https://docs.grok.com/grok-bot/bots)
3. במחשב, פתחו Settings → General → Bot והשאירו את Auto Review פעיל. זו בדיקה אוטומטית של כל פעולה לפני שהיא רצה. תחת Custom rules הוסיפו כלל נפרד לקריאת הרשומה וכלל לשיתוף קובץ מחוץ לשיחה. לכל כלל השדות הם When Grok Bot wants to: ואז It should:. הבחירה היא Allow automatically או Ask first, ואז Add Rule. בחרו Ask first. בכרטיס אישור בדקו את הקובץ והיעד. כל שליחה נשארת בידיכם. [כללי אישור](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
4. Connect apps נפתח מהסרגל הצד. בנייד: תמונת הפרופיל, ואז Connect apps. זו לא שורה ב־Settings. יישום מותקן עשוי עדיין לבקש כניסה לחשבון. אפשר לדלג. אין צורך לחבר דוא״ל או Drive בשביל הרשומה. במחשב: Settings → Computer → Your computer, ואז Execution on this computer. האפשרויות: Ask every time, Always allow, Never allow. Ask every time היא ברירת המחדל וההמלצה. לפני שמחשב מופיע ברשימה, הכיתוב עשוי להיות Execution on local computer. נקרא 3.12.2026. [המחשב והיישומים](https://docs.grok.com/grok-bot/computer-and-apps)
5. החבילה אינה כוללת משימות מתוזמנות מוכנות להפעלה. אחרי ההקמה אפשר לבחור בדיקה מתוך `prompts/` ולהדביק אותה כשרוצים. אם בהמשך תבחרו לתזמן אותה, לחצו על שם הבוט בראש השיחה כדי לפתוח את הפרטים. המשימות בלשונית Details, בשדות Instruction ו־When to run. נקרא 3.12.2026. [משימות מתוזמנות](https://docs.grok.com/grok-bot/skills-routines-and-automations)

## English | Open the Advolog folder with Grok Bot

What you share is your choice. Telling Grok Bot about your meds and symptoms is no less safe than telling ChatGPT or Claude, and Dot walks you through the privacy options so you can decide knowingly. [Privacy and approvals](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

**Where is the record?** In a folder setup the file is `package/my-record.md`, beside `core.md`. Keep the main copy in a folder on your own computer. If the folder is on Grok Bot’s cloud computer, the record lives there too, and every Bot you own can access it. Ask the Bot to name the computer and folder holding the file. For a cloud folder, ask for a downloadable copy. Downloading leaves the cloud copy in place. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)

### Open the folder and choose permissions

If your screen looks different, the screen wins.

1. If you need the package, use the [v1.3.1 setup instructions](https://advolog.h2eapps.com/legacy/v1.3.1-privacy.1/package/web/setup-from-repo.md). One yes downloads [the public package](https://github.com/heelago/Advolog/releases/download/v1.3.1/advolog.zip) only. The Bot downloads and extracts into a new folder used only for this, for example `/workspace/advolog-package/`. Before the download it checks that the folder does not exist or is empty. If it has files, it never reuses it: it picks a new unique name. It never extracts into an existing project folder, a shared working folder such as `/workspace/advolog/`, or the current folder. Ask the Bot to write the exact absolute path on its own line, in plain text. After extraction, reopen the `package/` folder inside that path. Ask the Bot to read `AGENTS.md` and `core.md` before starting. If it cannot read them, stop here and do not go on with the folder setup.
2. Opening a folder requires no template import. If you later choose to add a third-party template, read the terms shown first. Adding it accepts those terms. [Templates and terms](https://docs.grok.com/grok-bot/bots)
3. On desktop, open Settings → General → Bot and keep Auto Review on. It checks each action before it runs. Under Custom rules add one rule for reading your record and another for sharing a file outside the chat. For each rule the fields are When Grok Bot wants to: and then It should:. The choice is Allow automatically or Ask first, then Add Rule. Choose Ask first. Check the file and destination on any approval card. You handle all sending yourself. [Approval rules](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
4. Connect apps opens from the sidebar. On mobile: the avatar, then Connect apps. It is not a Settings row. An installed app may still ask you to sign in. You can skip it. The record needs no mailbox or Drive connection. On a computer: Settings → Computer → Your computer, then Execution on this computer. The choices are Ask every time, Always allow, and Never allow. Ask every time is the default and the recommendation. Before a desktop is listed, the label may read Execution on local computer. Read 3.12.2026. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)
5. No scheduled routines are packed. After setup, choose a check from `prompts/` and paste it whenever you want. If you later decide to schedule one, click the bot's name at the top of the chat to open its details. Routines are on the Details tab, in Instruction and When to run. Read 3.12.2026. [Routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)
===== END package/setup/setup-grok.md =====

===== END PART 20 =====
החלק הבא: advolog-part-21.md
