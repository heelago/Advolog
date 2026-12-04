# מפרט סרטוני ההדרכה — Advolog

<!-- The site does not have a #videos section yet. It returns when videos exist.
     The old second video (zip, a long paste, sixteen files) is retired. Version 1.2
     no longer uses that setup. The rest of this spec, including burned-in captions,
     is unchanged until the later video revision. -->

**עקרון־על:** הסרטונים מרגיעים, לא משווקים. קצב איטי, בלי מוזיקת מתח, בלי «וואו». מי שצופה בהם כנראה עייף/ה — כל סרטון עושה דבר אחד, לאט, פעמיים אם צריך.

## כללים לכל הסרטונים

- **אורך:** עד 90 שניות לסרטון. עדיף 60.
- **מסך בלבד.** בלי פנים, בלי מצלמה. סמן עכבר גדול ואיטי.
- **נתונים:** אך ורק נתוני הדגמה מומצאים (פרסונת נועה מהאתר). לעולם לא מסך עם מידע אמיתי, גם לא מטושטש.
- **שמע:** קריינות עברית שקטה או כתוביות בלבד. אם קריינות — כתוביות עברית צרובות בכל מקרה (נגישות). גרסה אנגלית: כתוביות מתורגמות על אותו וידאו.
- **פתיח/סגיר:** שנייה אחת של שם הכלי על רקע נקי. בלי לוגו־אנימציה.
- **פורמט:** MP4 1080p; מתארח בקובץ סטטי או בקישור — לא נטמע נגן חיצוני בדף (האתר בלי בקשות רשת).
- **טקסט על המסך:** מהעותק שבאתר, לא מנוסח מחדש.

## סרטון 1 · ההתחלה בלי הורדות (עדיפות ראשונה)

תסריט צילום: דף הבית ← גלילה לפרומפט ← «העתקת הפרומפט» ← מעבר לשיחה חדשה (Claude או ChatGPT, מסך נקי) ← הדבקה ← כתיבת «שלום» ← התשובה הראשונה נכנסת (שני משפטים + שאלה אחת). חיתוך. שורת סיום: «זהו. באמת.»

## סרטון 2 · התקנת החבילה בפרויקט

תסריט: הורדת ה־zip ← **החילוץ, בהדגשה איטית** (הרגע שהכי נופלים בו: להראות את ההבדל בין חלון תוכנת מכווץ לתיקייה אמיתית) ← יצירת פרויקט ← הדבקת המפה בהנחיות ← גרירת קובצי היחידות ← שיחה ראשונה. שורת סיום: «מכאן, פשוט מדברים.»

## סרטון 3 · חיבור הלוח לתיקייה

תסריט: לחיצה כפולה על dashboard.html ← «בחירת התיקייה» (או גרירה) ← אישור הדפדפן ← הרשומות מופיעות ← הדבקת בלוק עדכון ← «בדיקת הבלוק» ← החלה ← הקובץ שהשתנה נפתח בעורך טקסט להצצה («זה כל הקסם — קובץ טקסט שלך»). שורת סיום: «שום דבר לא נכנס בלי האישור שלך.»

## רשימת שוטים, פרויקט Claude

נבדק 26.11.2026 בחשבון אחד. שלושה רגעים, לא סרטון שלם. בלי פנים, בלי מידע רפואי אמיתי.

1. טופס היצירה, נבדק 3.12.2026. `Project coordinator` כבוי כברירת מחדל. משאירים כבוי. דלוק פותח פרויקט מסוג Claude Code. כבוי נותן פרויקט רגיל. באותו טופס, `Use account memory` נצפה דלוק בחשבון אחד. שורה: לרשומה רפואית שוקלים לכבות. בדקו את המסך.
2. הנחיות, נבדק 3.12.2026. על דף הפרויקט, בחלונית הימנית: `Instructions`, `Add`, `Set project instructions`, שנפתח ישר מ־Add, ואז `Save instructions`. אחר כך השורה מראה Edit. אם המסך מראה `Add` ואז `Edit` והשדה `Project instructions`, זה הנתיב מ־26.11.2026. אם הוא מראה גלגל שיניים ולשונית `Memory`, זה הנתיב מ־23.11.2026.
3. הוספת קבצים, נבדק 3.12.2026. תפריט `Add` תחת `Context`: `Upload from device` (Files או Folder), `Add text content`, `GitHub`, `Drive`. בדקו את המסך.

## English shot list, Claude Project

Checked 26.11.2026 on one account. Three moments, not a full video. No faces, no real medical information.

1. The creation form, checked 3.12.2026. `Project coordinator` is off by default. Leave it off. On opens a Claude Code style project. Off gives a normal project. On the same form, `Use account memory` was observed on, on one account. A line: for a medical project, consider turning it off. Check the screen.
2. Instructions, checked 3.12.2026. On the project page, in the right panel: `Instructions`, `Add`, `Set project instructions`, Save. If the screen shows `Add`, then `Edit`, then `Project instructions`, that is the 26.11.2026 path. If it shows a gear and a `Memory` tab, that is the 23.11.2026 path.
3. Adding files, checked 3.12.2026. The `Add` menu under `Context`: `Upload from device` (Files or Folder), `Add text content`, `GitHub`, `Drive`. Check the screen.

## הקלטות ההקמה, מאחורי המתג `RECORDINGS`

שתי הקלטות מסך שקטות, אחת ל־Claude ואחת ל־ChatGPT, שמראות רק את המעבר לפרויקט: יצירת הפרויקט, הדבקת ההנחיות, העלאת הקובץ. הן יושבות ב־`docs/start.html`. שום דבר עוד לא צולם. המתג ב־`tools/setup_flow.py`. כשהוא דלוק והקבצים עוד לא קיימים, בדף יש רק הערה נסתרת. כשהוא כבוי, אין גם אותה.

**כללים לצילום**

- מסך בלבד. בלי ערוץ שמע בכלל, גם לא מושתק. בלי פנים, בלי קול.
- חשבון בדיקה נקי ופרויקט זמני בשם «Advolog הדגמה».
- שום דבר אמיתי על המסך: לא שם חשבון, לא דוא״ל, לא תמונת פרופיל, לא כותרות של פרויקטים או שיחות אחרים, לא רשומה אמיתית. מסתירים את סרגל הסימניות. חותכים לאזור התוכן, או מסתירים בעריכה את הסרגל הצדדי ואת פינת החשבון.
- חלון בחירת הקבצים של המחשב מראה שמות תיקיות. חותכים אותו: קופצים מהלחיצה על העלאה אל הקובץ שכבר מופיע בפרויקט.
- ממשק באנגלית, זה שהתוויות המתוארכות נבדקו בו. Chrome בזום 125%. מזיזים את הסמן לאט על כל כפתור שיש לו שם.
- בלי טקסט צרוב בווידאו. הכיתוב בדף, בעברית ובאנגלית, כך שצילום אחד משרת את שתי השפות.
- לפני הצילום: ההנחיות בלוח (מהכפתור «העתקת ההנחיות» באתר), ו־`advolog-modules.md` שמור בתיקייה ריקה.
- אחרי הצילום: מוחקים את הפרויקטים הזמניים. מישהו שלא צילם בודק כל פריים לשמות, דוא״ל, כותרות ונתיבים לפני שהקובץ מתקרב למאגר.

**רשימת שוטים, Claude**

1. דף הפרויקטים. הסמן אל כפתור הפרויקט החדש, לחיצה.
2. טופס הפרויקט החדש. מקלידים את השם. הסמן עובר מעל `Project coordinator`, שכבוי, בלי ללחוץ. אם מופיע הכרטיס "Let Claude coordinate this project", הסמן לא נוגע בו. יצירה.
3. דף הפרויקט, החלונית הימנית. `Instructions`, `Add`. נפתח `Set project instructions`. הדבקה. השורה הראשונה `# Advolog constitution` נראית. `Save instructions`.
4. `Context`, `Add`, `Upload from device`. חותכים את חלון הבחירה. `advolog-modules.md` מופיע.
5. עצירה על דף הפרויקט הגמור: בשורת ההנחיות כתוב `Edit`, והקובץ מופיע.

**רשימת שוטים, ChatGPT**

1. הסרגל הצדדי, ה־+ ליד `Projects`. החלון `Create project`. מקלידים ב־`Project name`. `Default memory` נראה. יצירה.
2. דף הפרויקט. `Project actions`, `Project settings`. לוחצים בתוך `Instructions`, מדביקים. השורה הראשונה `# Advolog constitution` נראית. `Save`.
3. הלשונית `Sources`, `Add sources`, האריח `Upload`. חותכים את חלון הבחירה. `advolog-modules.md` מופיע.
4. שורת הכתיבה של הפרויקט החדש, `New chat in`. עצירה.

אם ביום הצילום המסך שונה מהרשימה, מצלמים את מה שעל המסך ורושמים את ההבדל. אז גם התוויות המתוארכות בהנחיה צריכות אותו עדכון, וזה שינוי תוכן ונעיצה מחדש.

**קבצים ומיקום**

- MP4, H.264, בלי ערוץ שמע, ברוחב 1280 פיקסלים או רוחב התוכן החתוך, 15 עד 24 פריימים בשנייה, יעד מתחת ל־1.5MB לכל אחד. ועוד תמונת PNG אחת לכל סרטון, הפריים האחרון.
- הנתיבים: `docs/media/setup-claude.mp4`, `docs/media/setup-claude.png`, `docs/media/setup-chatgpt.mp4`, `docs/media/setup-chatgpt.png`.
- בלי הפעלה אוטומטית. האדם לוחץ על נגן, הסרטון חוזר על עצמו, והתמונה מוצגת עד אז.
- ב־`docs/start.html`: Claude מיד אחרי רשימת המסלול הראשי, ChatGPT מיד אחרי פסקת ChatGPT. בדף הבית קישור אחד בלבד, בסוף שורת הגרסה. הסרטון לא מחליף אף פעם את הטקסט.
- להפעלה: שמים את ארבעת הקבצים, כותבים את תאריך הצילום ב־`RECORDED_ON` ב־`tools/setup_flow.py`, ומריצים `python3 tools/build.py` ו־`python3 tools/check.py`. הבדיקה נכשלת אם המתג דלוק, יש תאריך ואחד הקבצים חסר.
- צילומים גולמיים נשמרים מחוץ למאגר. `docs/media/raw/` חסום ב־`.gitignore`.

**מי עושה מה**

- **מצלמת:** הילה, או בודק שהיא קובעת, בחשבון שבשליטתו.
- **עורך:** סוכן על המחשב: חיתוך, הסתרה, הוצאת חלון הבחירה, הסרת ערוץ השמע, ייצוא, תמונת הפתיחה.
- **בודק פריימים:** קורא שני, ואחריו הילה רואה את הקבצים הסופיים לפני שהם נכנסים לקומיט.

## Setup recordings, behind the `RECORDINGS` switch

Two silent screen recordings, one for Claude and one for ChatGPT, showing only the Project handoff: create the project, paste the instructions, upload the file. They sit on `docs/start.html`. Nothing has been filmed. The switch is in `tools/setup_flow.py`. When it is on and the files do not exist yet, the page has only a hidden comment. When it is off, not even that.

**Rules for the take**

- Screen only. No audio track at all, not even a muted one. No face, no voice.
- A clean test account and a throwaway project named «Advolog הדגמה».
- Nothing real on screen: no account name, email or avatar, no other project or chat titles, no real record. Hide the bookmarks bar. Crop to the content area, or mask the sidebar and the account corner in the edit.
- The operating system's file picker shows folder names. Cut it: jump from the click on upload to the file listed in the project.
- English interface, the one the dated labels were checked on. Chrome at 125% zoom. Move the cursor slowly on each named control.
- No text burned into the video. Captions live in the page, in Hebrew and English, so one take serves both languages.
- Before filming: the instructions in the clipboard (from the site's copy button), and `advolog-modules.md` saved in an otherwise empty folder.
- After filming: delete the throwaway projects. Someone other than the person who filmed checks every frame for names, emails, titles and file paths before the file goes near the repo.

**Shot list, Claude**

1. Projects page. Cursor to the new project control, click.
2. New-project form. Type the name. The cursor passes over `Project coordinator`, which is off, without clicking. If the card "Let Claude coordinate this project" shows, the cursor does not touch it. Create.
3. Project page, right panel. `Instructions`, `Add`. `Set project instructions` opens. Paste. The first line, `# Advolog constitution`, is visible. `Save instructions`.
4. `Context`, `Add`, `Upload from device`. Cut the picker. `advolog-modules.md` is listed.
5. Hold on the finished project page: the instructions row shows `Edit`, and the file is listed.

**Shot list, ChatGPT**

1. Sidebar, the + next to `Projects`. The `Create project` dialog. Type in `Project name`. `Default memory` is visible. Create.
2. Project page. `Project actions`, `Project settings`. Click into `Instructions`, paste. The first line, `# Advolog constitution`, is visible. `Save`.
3. The `Sources` tab, `Add sources`, the `Upload` tile. Cut the picker. `advolog-modules.md` is listed.
4. The composer line of the new project, `New chat in`. Hold.

If a screen on the day differs from the list, film what the screen shows and note the difference. The dated labels in the prompt then need the same update, which is a content change and a re-pin.

**Files and placement**

- MP4, H.264, no audio stream, 1280 pixels wide or the cropped content width, 15 to 24 frames a second, target under 1.5 MB each. Plus one PNG poster per video, the last frame.
- Paths: `docs/media/setup-claude.mp4`, `docs/media/setup-claude.png`, `docs/media/setup-chatgpt.mp4`, `docs/media/setup-chatgpt.png`.
- No autoplay. The person presses play, the video loops, and the poster shows until then.
- On `docs/start.html`: Claude directly after the primary path list, ChatGPT directly after the ChatGPT paragraph. On the home page, one link only, at the end of the version line. The video never replaces the text.
- To turn them on: add the four files, write the filming date in `RECORDED_ON` in `tools/setup_flow.py`, and run `python3 tools/build.py` and `python3 tools/check.py`. The check fails if the switch is on, a date is set, and a file is missing.
- Raw takes stay out of the repo. `docs/media/raw/` is blocked in `.gitignore`.

**Who does what**

- **Films:** Heela, or a tester she names, on an account that person controls.
- **Edits:** an agent on the box: trim, crop or mask, cut the picker frames, strip the audio stream, export, make the poster.
- **Checks frames:** a second reader, then Heela sees the final files before they are committed.

## תרגום לאנגלית

אותם שלושה סרטונים, כתוביות אנגליות. ההפקה יכולה לעקוב אחרי הפרסום; החריצים באתר מסומנים «בקרוב» עד אז.
