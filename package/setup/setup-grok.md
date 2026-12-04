# פתיחת Advolog בתיקייה עם Grok Bot

אפשר להתחיל ברשימת שאלות לביקור, לעקוב אחרי תסמינים ותרופות ולסדר מידע לקראת שיחה עם הרופא. אתם בוחרים אילו פרטים לרשום. אין צורך במסמכים רפואיים רגישים או בהרשאות מיוחדות כדי להכין רשימה כזאת.

**לפני שמצרפים מסמך:** Advolog עוזרת להשתמש בבינה מלאכותית בצורה מסודרת, יסודית וברורה יותר. רמת הפרטיות נשארת כמו בשימוש רגיל באותו מודל. מה שמקלידים או מעלים מועבר לשירות לצורך עיבוד. בדומה לפלטפורמות בינה מלאכותית אחרות, גם ב־Grok Bot יש הגדרות לשימוש בנתונים והרשאות גישה. השירות דורש אחסון נתונים. האפשרות לסרב לשימוש בנתונים לאימון תלויה בהגדרות הפרטיות של חשבון Cursor. מה שחל בחשבון אישי תלוי בהגדרות האלה, ולכן כדאי לבדוק אותן פעם אחת, לפני שמחליטים מה לשתף. [פרטיות והרשאות](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

**איפה הרשומה?** בהקמה בתיקייה, הרשומה היא קובץ בשם `package/my-record.md`, ליד `core.md`. מומלץ לשמור את העותק העיקרי בתיקייה במחשב שלכם. אם התיקייה נמצאת במחשב הענן של Grok Bot, גם הקובץ נמצא שם וכל הבוטים שלכם יכולים לגשת אליו. בקשו מהבוט לציין באיזה מחשב ובאיזו תיקייה הקובץ נמצא. אם התיקייה בענן, בקשו עותק להורדה. הורדה משאירה את העותק שבענן במקומו. שמרו פרטים רפואיים בקובץ במקום לבקש מהבוט לזכור אותם. [המחשב והיישומים](https://docs.grok.com/grok-bot/computer-and-apps)

### כמה לשתף

אפשר לשמור את המסמכים במחשב, לפתוח את Claude או ChatGPT ביישום למחשב ולבקש מהעוזרת לשאול על פרט מסוים. אתם קוראים אותו מהמסמך ובוחרים מה להקליד. אפשר גם לצלם מסמך ולחתוך מהצילום את השם, מספר הזהות ופרטים מיותרים לפני השיתוף. אפשרות נוספת היא לסדר מסמכים בתיקיות ולתת לעוזרת רשימה של שמות הקבצים בלבד, כדי שתפנה למסמך המתאים בלי לקרוא אותו. שימו לב שגם שם של קובץ יכול לחשוף פרט אישי.

אם בוחרים לשתף יותר, העוזרת יכולה להכין טיוטת דוא״ל שאתם בודקים ושולחים בעצמכם, לקרוא תוצאות בדיקות דם ולנסח שאלה על ערך מסוים, או להבחין בדפוס בין תאריכים שאולי לא יהיה גלוי לרופא עד שתציינו אותו. אתם מחליטים מה להביא לשיחה. מה זה אומר מבחינה רפואית, ומה עושים עם זה, מבררים עם הצוות המטפל.

### פתיחת התיקייה ובחירת הרשאות

הצעדים כתובים לפי התיעוד הרשמי, ועדיין לא הורצו בפועל. אם המסך אצלכם נראה אחרת, המסך קובע.

1. אם החבילה טרם הורדה, השתמשו ב[הנחיות ההקמה של גרסה v1.3.0](https://github.com/heelago/Advolog/blob/v1.3.0/package/web/setup-from-repo.md). ״כן״ אחד מוריד את החבילה הציבורית, ורק אותה. אחרי החילוץ פתחו מחדש את התיקייה `package/`. בקשו מהבוט לקרוא את `AGENTS.md` ואת `core.md` לפני שמתחילים. אם הוא לא מצליח לקרוא אותם, עוצרים כאן ולא ממשיכים בהקמה בתיקייה.
2. פתיחת תיקייה אינה דורשת ייבוא תבנית. אם בעתיד תבחרו להוסיף תבנית של צד שלישי, קראו קודם את התנאים המוצגים. הוספת התבנית היא הסכמה לתנאים. [תבניות ותנאים](https://docs.grok.com/grok-bot/bots)
3. במחשב, פתחו Settings → General → Bot והשאירו את Auto Review פעיל. זו בדיקה אוטומטית של כל פעולה לפני שהיא רצה. תחת Custom rules הוסיפו כלל נפרד לקריאת הרשומה וכלל לשיתוף קובץ מחוץ לשיחה. לכל כלל השדות הם When Grok Bot wants to: ואז It should:. הבחירה היא Allow automatically או Ask first, ואז Add Rule. בחרו Ask first. בכרטיס אישור בדקו את הקובץ והיעד. כל שליחה נשארת בידיכם. [כללי אישור](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
4. Connect apps נפתח מהסרגל הצד. בנייד: תמונת הפרופיל, ואז Connect apps. זו לא שורה ב־Settings. יישום מותקן עשוי עדיין לבקש כניסה לחשבון. אפשר לדלג. אין צורך לחבר דוא״ל או Drive בשביל הרשומה. במחשב: Settings → Computer → Your computer, ואז Execution on this computer. האפשרויות: Ask every time, Always allow, Never allow. Ask every time היא ברירת המחדל וההמלצה. לפני שמחשב מופיע ברשימה, הכיתוב עשוי להיות Execution on local computer. נקרא 3.12.2026. [המחשב והיישומים](https://docs.grok.com/grok-bot/computer-and-apps)
5. החבילה אינה כוללת משימות מתוזמנות מוכנות להפעלה. אחרי ההקמה אפשר לבחור בדיקה מתוך `prompts/` ולהדביק אותה כשרוצים. אם בהמשך תבחרו לתזמן אותה, לחצו על שם הבוט בראש השיחה כדי לפתוח את הפרטים. המשימות בלשונית Details, בשדות Instruction ו־When to run. נקרא 3.12.2026. [משימות מתוזמנות](https://docs.grok.com/grok-bot/skills-routines-and-automations)

## English | Open the Advolog folder with Grok Bot

Start with questions for an appointment, a symptom or medication log, or notes you want to organize for your doctor. You choose how much detail to record. Making a list takes no special permissions or sensitive medical documents.

**Before attaching a document:** Advolog makes using AI for medical advocacy more organized, thorough and clear. You have the same privacy as when using that model normally. Anything you type or upload goes to the service for processing. Grok Bot has the same kinds of data controls as other AI platforms, including account settings and access permissions. It requires data storage. Training opt-out depends on your Cursor account and privacy settings. What applies to a personal account depends on those settings, so check them once, before you decide what to share. [Privacy and approvals](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

**Where is the record?** In a folder setup the file is `package/my-record.md`, beside `core.md`. Keep the main copy in a folder on your own computer. If the folder is on Grok Bot’s cloud computer, the record lives there too, and every Bot you own can access it. Ask the Bot to name the computer and folder holding the file. For a cloud folder, ask for a downloadable copy. Downloading leaves the cloud copy in place. Keep medical details in the file instead of asking the Bot to remember them. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)

### Choose how much to share

Keep documents on your computer and ask Claude or ChatGPT in its desktop app to ask you about one specific detail. Read it yourself and choose what to type. Alternatively, photograph the document and crop out your name, ID number and unnecessary details before sharing. You can also organize documents in folders and give the assistant an index of file names only. It can point you to the right document without reading its contents. Keep in mind that a file name can reveal a personal detail too.

If you choose to share more, the assistant can draft an email for you to review and send, read blood test results and help you ask about a particular value, or spot a pattern across dates that your doctor might miss unless you mention it. You decide what to bring to the conversation. Your care team can help you interpret what it means and discuss treatment.

### Open the folder and choose permissions

These steps follow the official docs and have not been run here. As you go, if your screen looks different, the screen wins.

1. If you need the package, use the [v1.3.0 setup instructions](https://github.com/heelago/Advolog/blob/v1.3.0/package/web/setup-from-repo.md). One yes downloads the public package only. After extraction, reopen the `package/` folder. Ask the Bot to read `AGENTS.md` and `core.md` before starting. If it cannot read them, stop here and do not go on with the folder setup.
2. Opening a folder requires no template import. If you later choose to add a third-party template, read the terms shown first. Adding it accepts those terms. [Templates and terms](https://docs.grok.com/grok-bot/bots)
3. On desktop, open Settings → General → Bot and keep Auto Review on. It checks each action before it runs. Under Custom rules add one rule for reading your record and another for sharing a file outside the chat. For each rule the fields are When Grok Bot wants to: and then It should:. The choice is Allow automatically or Ask first, then Add Rule. Choose Ask first. Check the file and destination on any approval card. You handle all sending yourself. [Approval rules](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
4. Connect apps opens from the sidebar. On mobile: the avatar, then Connect apps. It is not a Settings row. An installed app may still ask you to sign in. You can skip it. The record needs no mailbox or Drive connection. On a computer: Settings → Computer → Your computer, then Execution on this computer. The choices are Ask every time, Always allow, and Never allow. Ask every time is the default and the recommendation. Before a desktop is listed, the label may read Execution on local computer. Read 3.12.2026. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)
5. No scheduled routines are packed. After setup, choose a check from `prompts/` and paste it whenever you want. If you later decide to schedule one, click the bot's name at the top of the chat to open its details. Routines are on the Details tab, in Instruction and When to run. Read 3.12.2026. [Routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)
