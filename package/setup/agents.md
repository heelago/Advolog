# עוזר אישי, איך בוחרים הקמה

המסגרת אחת. העוזרת מסתכלת מה באמת יש כאן, ומובילה אל ההקמה הכי מתאימה שאפשר באמת להשתמש בה. יש רק כן אחד, והוא מוריד את החבילה הציבורית. לא שולחים דבר. הרשומה היא קבצים, בשם `my-record.md`, לא הזיכרון ולא היסטוריית השיחה.

Advolog נשענת על מה שכל AI כבר יודע לעשות, ונותנת לו תפקיד ומסגרת של סנגור רפואי אישי. Claude, ChatGPT, Codex, Dot ו־Grok Bot הם מסלולים נתמכים.

הסדר: אם יש גישה לתיקייה אחת והרשאה להוריד אליה, זו הדרך הראשונה. העוזרת מורידה את החבילה, פותחת אותה ועושה את כל השאר בעצמה, ומספרת למשתמשים רק מה נשאר להם לעשות. טקסט ההתחלה הקצר, `starter/`, הוא לצ׳אט רגיל בלי תיקייה. אם על המסך יש פרויקט Claude, זה המשטח הראשי, והמתאם כבוי. אם השיחה היא ChatGPT, פרויקט פרטי עם זיכרון של הפרויקט בלבד. אם כבר נמצאים ב־Dot או ב־Grok Bot, נשארים שם לפי הכללים שלמטה. בלי כל אלה, שיחה רגילה עם ההנחיות הקצרות וקובץ אחד. Claude Duet זמין בישראל בתוכניות Pro, Max, Ultra ו־Team. נבדק ב־11.12.2026: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet. הוא עוד לא נבדק עם Advolog, ולכן אינו מסלול נתמך. אם המסך שונה, המסך קובע. הצעדים המדויקים של הפרטיות בעמוד הפרטיות באתר, נבדקו 26.11.2026.

## איפה מחלצים את החבילה

לכל סוכן עם תיקייה, כולל Grok Bot, Claude Code ו־Codex. אחרי הכן האחד:

1. מורידים ומחלצים לתיקייה חדשה, רק בשביל זה. למשל:
   `/workspace/advolog-package/`
   או שם ייחודי אחר, עם הגרסה שירדה.
2. לפני ההורדה בודקים שהתיקייה לא קיימת או ריקה. אם יש בה קבצים, לא משתמשים בה: בוחרים שם ייחודי חדש. שם שכבר תפוס לא חוזר לשימוש.
3. לעולם לא מחלצים לתיקיית פרויקט קיימת, לתיקיית עבודה משותפת, או לתיקייה הנוכחית.
4. אומרים את הנתיב המוחלט המדויק שבו השתמשו, בשורה נפרדת, כטקסט רגיל, כדי שטקסט מימין לשמאל לא ישבש אותו. אם זו לא תיקייה מקומית, נותנים עותק להורדה.
5. בודקים בשקט שההנחיות והפרקים הדרושים נקראו, ואומרים את זה בשורה אחת. פרטי הבדיקה, רק אם מבקשים או אם משהו חסר.

## פרויקט Claude

שיחה ראשית אחת. קבצי הפרויקט מחזיקים את `web/instructions.md`, את `web/advolog-modules.md`, ואת `my-record.md` אם הוא כבר קיים.

ביצירת הפרויקט, נבדק 3.12.2026: `Project coordinator` כבוי כברירת מחדל. משאירים כבוי. על המסך יכולים להופיע כרטיס Let Claude coordinate this project. לא לוחצים על הכרטיס. דלוק פותח פרויקט מסוג Claude Code. כבוי נותן פרויקט רגיל. חוט צד נפתח לבד רק אם המתג נשאר דלוק.

ההנחיות, נבדק 3.12.2026: על דף הפרויקט, בחלונית הימנית Instructions, ואז Add, שנפתח ישר ל־Set project instructions, ואז Save instructions. אחר כך השורה מראה Edit. אם המסך עדיין מראה הוספה ואז עריכה והשדה הנחיות הפרויקט, זה הנתיב מ־26.11.2026. אם המסך עדיין מראה את הנתיב מ־23.11.2026, זה גיבוי ישן יותר: גלגל השיניים, הגדרות הפרויקט, לשונית הזיכרון, אותו שדה. קבצים: תפריט Add תחת Context. נבדק 3.12.2026: Upload from device (Files או Folder), Add text content, GitHub, Drive. מחיקת פרויקט: החץ ליד שם הפרויקט בכותרת, ואז Delete.

זיכרון: לכל פרויקט זיכרון משלו. `Use account memory` עשוי להיות פעיל. לרשומה רפואית כדאי לשקול לכבות, כדי שפרטים לא יבואו משיחות אחרות. נושאי בריאות לא נשמרים בזיכרון כברירת מחדל, אלא אם הדליקו Include sensitive topics in memory. משאירים כבוי. קובץ זיכרון שהעוזרת כותבת, למשל `MEMORY.md`, אומר רק שההקמה נעשתה ושהרשומה ב־`my-record.md`.

סיכום חודשי, Reflect: כשהזיכרון דלוק, Claude מסכם את נושאי השיחות. הסיכומים השמורים נשארים עד שמוחקים אותם עם Delete stored reflections בעמוד Reflect. שיחות בסתר, ושיחות שמשתמשות בחיבור בריאות, לא נכנסות לסיכום. נקרא 26.11.2026: https://support.claude.com/en/articles/15672559-see-your-monthly-recap

בדיקות תקופתיות: הטקסטים ב־`prompts/` (סריקה, טריות, יכולות, יומן שבועי). איפה שהמסך מציע משימה מתוזמנת, זה הטקסט. אין חיבור לדוא"ל או לדרייב בשביל הרשומה.

פרטיות: Settings, Privacy, מכבים את Help Improve our AI models. השם על המסך יכול להיות קצת שונה. נבדק 26.11.2026.

## פרויקט ChatGPT

פרויקט פרטי, נבדק 3.12.2026: ה־+ ליד Projects בסרגל (יכול להופיע גם Add new project), ואז Create project. השדות Project name ו־Default memory. ההנחיות: Project actions ליד Share, ואז Project settings. הדיאלוג: Project name, Instructions, Memory עם כפתור Default, Space access. עורכים Instructions, ואז Save. פותחים את הכתובת הגולמית של `web/instructions.md` בדפדפן, בוחרים הכל, מעתיקים, ומדביקים. הצ'אט לא מקליד ולא מסכם. הטקסט מתחיל ב־# Advolog constitution. הקבצים: לשונית Sources ליד Chats, Add sources, אריח Upload. אזור הגרירה עלול לא לעבוד. אם GitHub לא נגיש, או שה־zip לא נקרא, מעלים את `web/instructions.md` ואת `web/advolog-modules.md`. `web/instructions.md` הוא אותו טקסט כמו `core.md`. מצרפים את `my-record.md`. שיחה חדשה בשורת הכתיבה: New chat in, ואז שם הפרויקט. Project actions הוא בשורת הפרויקט בסרגל. בדף הפרויקט יש Share וכפתור .... תפריט Project actions מראה Project settings ו־Pin project. מחיקה: כפתור Delete project בתוך Project settings, ואז Delete permanently. קבצים ב־Space לא נמחקים. טיוטה על עצמכם לא צריכה את הקובץ. פרט חסר נשאר ריק. טיוטה על מישהו אחר מחכה לקובץ ולהסכמה שנקראת.

זיכרון של הפרויקט בלבד, נבדק 26.11.2026: Project actions ליד Share, Project settings, תחת Memory, Project-only memory. זה יכול לקחת כמה שעות. בתוך פרויקט כזה ChatGPT Work אינו זמין (נבדק 14.8.2026).

OpenAI כותבת, בדף Health in ChatGPT שנקרא ב־26.11.2026: למידע של מישהו אחר, חשבון נפרד או פרויקט נפרד עם זיכרון של הפרויקט בלבד וקבצים שהועלו. ולשיחות הבריאות, פרויקט נפרד עם אותו זיכרון. זה מתאים להקמה כאן, ולמסלול של מי שמתעדת עבור מישהו קרוב, רק בהסכמה. https://help.openai.com/en/articles/20001036-health-in-chatgpt

Health עצמו זמין בארצות הברית, לא בישראל. כשהזיכרון דלוק, שיחות שמשתמשות ב־Health יכולות ליצור זיכרונות לשיחות הבאות. לא מכניסים פרטי בריאות לזיכרון.

פרטיות: Settings, Data controls, מכבים את Improve the model for everyone. בחשבון אישי הוא דלוק כברירת מחדל. נבדק 26.11.2026.

בדיקות תקופתיות: איפה שהמסך מציע Task, הטקסט הוא אחד מקובצי `prompts/`.

## Dot

אותו מתג של ChatGPT, Improve the model for everyone, חל גם על השיחות, הפעולות, והאוטומציות של ה־dot. נקרא 26.11.2026. ל־dot זיכרון משלו, והוא נשאר דלוק גם כשמכבים את הזיכרון של ChatGPT. אי אפשר למחוק ממנו פריט אחד. מחיקת ה־dot מתחילה את מחיקת הזיכרון שלו. לא מספרים לו פרטי בריאות שלא היו רוצים שיישארו. לא מחברים תיבת דוא"ל בשביל הרשומה. ההקמה היא אותה הנחיה, ואותה חבילה.

## Grok Bot

מה לשתף זו החלטה שלכם. לספר ל־Grok Bot על תרופות ותסמינים לא פחות בטוח מלספר ל־ChatGPT או ל־Claude, ו־Dot תעבור איתכם על אפשרויות הפרטיות כדי שתחליטו מתוך ידיעה. [פרטיות והרשאות](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

כדאי לשמור את `package/my-record.md` במחשב שלכם. כל הבוטים שלכם חולקים מחשב ענן אחד. אפשר לשאול בוט אישי מה הוא זוכר ולבקש שישכח. איפוס שיחה משאיר את הזיכרון. פתחו מחדש את תיקיית `package/` וקראו את `core.md` לפי `AGENTS.md`. [מדריך התיקייה וההרשאות](setup-grok.md)

## Claude Code, או סוכן עם תיקייה כמו Codex

Claude Code קורא את `CLAUDE.md`. Codex קורא את `AGENTS.md`. שני הקבצים זהים, ושניהם שולחים אל `core.md` קודם. התיקייה היא ההקמה: הרשומה יושבת ליד החבילה, לא בתיקייה משותפת. אחרי הורדה, סוגרים ופותחים מחדש את `package/` כדי שהקובץ ייטען. בדיקות תקופתיות: קוראים את `prompts/` כשמבקשים, או שמים את הטקסט במשימה מתוזמנת אם המסך מציע אחת. אין חיבור לדוא"ל בשביל הרשומה. מתג האימון הוא של החשבון, והצעדים בעמוד הפרטיות.

## שיחה רגילה

כשאין פרויקט ואין תיקייה: מדביקים את `web/instructions.md` (עד 7,000 תווים) ומעלים קובץ אחד, `web/advolog-modules.md`. שומרים `my-record.md` בסוף. פרטי בריאות מחוץ לזיכרון. בדיקה תקופתית היא הדבקה של הפרומפט, כשרוצים.

---

# A personal agent, how to choose a setup

One framework. Look at what is actually here, and guide the person to the best setup they can use. There is only one yes, and it downloads the public package. Nothing is sent. The record is files, named `my-record.md`, not memory and not chat history.

Advolog builds on what each AI can already do and gives it the role and framework of a personal medical advocate. Claude, ChatGPT, Codex, Dot, and Grok Bot are supported paths.

The order: if one folder can be opened and downloaded into, that is the first path. The assistant downloads the package, unpacks it and does the rest itself, and tells the person only what is left for them to do. The short starter text, `starter/`, is for a plain chat with no folder. If a Claude Project is on the screen, that is the primary surface, with the coordinator off. If the chat is ChatGPT, a private project with project-only memory. If you are already Dot or Grok Bot, stay there under the rules below. Without any of those, a plain chat with the short instructions and one file. Claude Duet is available in Israel on the Pro, Max, Ultra, and Team plans. Checked 11.12.2026: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet. It has not been tested with Advolog yet, so it is not a supported path. If the screen differs, the screen wins. The exact privacy steps are on the site privacy page, checked 26.11.2026.

## Where the package is extracted

For every agent with a folder, including Grok Bot, Claude Code, and Codex. After the one yes:

1. Download and extract into a new folder used only for this. For example:
   `/workspace/advolog-package/`
   or another unique name, with the version that was downloaded.
2. Before the download, check that the folder does not exist or is empty. If it has files, never reuse it: pick a new unique name. A name already taken is never used again.
3. Never extract into an existing project folder, a shared working folder, or the current folder.
4. Say the exact absolute path actually used, on its own line, in plain text, so right-to-left text does not garble it. If it is not a local folder, give a downloadable copy.
5. Check quietly that the instructions and the needed parts were read, and say so in one line. The details only if asked, or if something is missing.

## A Claude Project

One main chat. Project files hold `web/instructions.md`, `web/advolog-modules.md`, and `my-record.md` if it already exists.

When creating the project, checked 3.12.2026: `Project coordinator` is off by default. Leave it off. The screen can show a card, Let Claude coordinate this project. Leave that card unclicked. On opens a Claude Code style project. Off gives a normal project. A side thread starts on its own only if the switch is left on.

Instructions, checked 3.12.2026: on the project page, the right panel Instructions, then Add, which opens Set project instructions, then Save instructions. The row then shows Edit. If the screen still shows Add, then Edit, then the Project instructions field, that is the 26.11.2026 path. If the screen still shows the 23.11.2026 path, that is the older fallback: the gear, Project settings, the Memory tab, the same field. Files: the Context Add menu. Checked 3.12.2026: Upload from device (Files or Folder), Add text content, GitHub, and Drive. To delete a project: the chevron next to the project name in the header, then Delete.

Memory: each project has its own. `Use account memory` may be on. For a medical record, consider turning it off, so details do not come in from other chats. Health topics are not saved to memory by default, unless Include sensitive topics in memory is on. Leave that off. A memory file the assistant writes, such as `MEMORY.md`, may say only that setup is done and the record lives in `my-record.md`.

Monthly recap, Reflect: when memory is on, Claude summarizes chat topics. Stored reflections stay until they are deleted with Delete stored reflections on the Reflect page. Incognito chats, and chats that use a health integration, are left out of the recap. Read 26.11.2026: https://support.claude.com/en/articles/15672559-see-your-monthly-recap

Scheduled checkups: the texts in `prompts/` (sweep, freshness, capabilities, weekly log). Where the screen offers a scheduled task, that text is the task. Do not connect email or a drive for the record.

Privacy: Settings, Privacy, turn off Help Improve our AI models. The name on the screen may differ slightly. Checked 26.11.2026.

## A ChatGPT project

A private project, checked 3.12.2026: the + next to Projects in the sidebar (it may also show Add new project), which opens Create project. The fields are Project name and Default memory. Instructions: Project actions, next to Share, then Project settings. The dialog has Project name, Instructions, Memory with a Default button, and Space access. Edit Instructions, then Save. Open the raw address of `web/instructions.md` in the browser, select all, copy, and paste. The chat does not retype or summarize it. The text starts with # Advolog constitution. Files: the Sources tab beside Chats, Add sources, the Upload tile. The drag zone may not work. If GitHub cannot be reached, or the zip cannot be read, upload `web/instructions.md` and `web/advolog-modules.md`. `web/instructions.md` is the same text as `core.md`. Attach `my-record.md`. A new chat: the composer says New chat in, then the project name. Project actions is on the project's row in the sidebar. The project page has Share and a ... button. The Project actions menu shows Project settings and Pin project. Delete: the Delete project button inside Project settings, then Delete permanently. Files saved in Space are not deleted. A draft about you does not need the file. Leave blanks for missing details. A draft about someone else waits for the file and readable consent.

Project-only memory, checked 26.11.2026: Project actions, next to Share, Project settings, under Memory, Project-only memory. It may take a few hours. ChatGPT Work is not available inside that project (checked 14.8.2026).

OpenAI writes, on the Health in ChatGPT page read on 26.11.2026: for someone else's information, use a separate account or a separate project with project-only memory and uploaded files. For health chats, a separate project with that same memory. That matches this setup, and the path for keeping a record for someone close, only with consent. https://help.openai.com/en/articles/20001036-health-in-chatgpt

Health itself is available in the United States, not in Israel. When memory is on, conversations that use Health can create memories for later chats. Do not put health details into memory.

Privacy: Settings, Data controls, turn off Improve the model for everyone. On a personal account it is on by default. Checked 26.11.2026.

Scheduled checkups: where the screen offers a Task, the text is one of the files in `prompts/`.

## Dot

The same ChatGPT setting, Improve the model for everyone, also covers a dot's conversations, actions, and automations. Read 26.11.2026. A dot has its own memory, and it stays on even when ChatGPT's memory is off. A single item cannot be deleted. Deleting the dot starts deleting its memory. Do not tell it health details you would not want kept. Do not connect a mailbox for the record. Setup is the same instruction, and the same package.

## Grok Bot

What you share is your choice. Telling Grok Bot about your meds and symptoms is no less safe than telling ChatGPT or Claude, and Dot walks you through the privacy options so you can decide knowingly. [Privacy and approvals](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

Keep `package/my-record.md` on your own computer. Every Bot you own shares one cloud computer. You can ask a personal Bot what it remembers and ask it to forget. Resetting a chat leaves its memory in place. Reopen `package/` and follow `AGENTS.md` to read `core.md` first. [Folder setup and permissions](setup-grok.md)

## Claude Code, or a folder agent such as Codex

Claude Code reads `CLAUDE.md`. Codex reads `AGENTS.md`. The two files match, and both send you to `core.md` first. The folder is the setup: the record sits beside the package, not in a shared folder. After a download, close and reopen `package/` so the file loads. Scheduled checkups: read `prompts/` when asked, or put that text in a scheduled task if the screen offers one. Do not connect email for the record. The training switch is the account's, and the steps are on the privacy page.

## A plain chat

When there is no project and no folder: paste `web/instructions.md` (at most 7,000 characters) and upload one file, `web/advolog-modules.md`. Save `my-record.md` at the end. Keep health details out of memory. A checkup is pasting the prompt, when you want it.
