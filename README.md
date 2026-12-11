# Advolog

Advolog עוזרת למטופלים ולמלווים להגיע לרופא עם עמוד אחד מסודר: מה קרה, מה נוסה, ואילו שאלות חשוב לשאול. הקבצים נפתחים ב־Claude, ב־ChatGPT או בעוזר האישי שכבר יש לכם. השיחות נשמרות בחשבון הזה. לא מאבחנת, לא ממליצה על טיפול, לא שירות חירום.

לא צריך ללמוד רפואה כדי להגיע לרופא מוכנים.

## איך מתחילים

Claude הוא המשטח הראשי. בודקים אם יש פרויקט Claude: שיחה ראשית אחת, והיא מפעילה את העבודה בצד. שיחה ארוכה אחת נעשית כבדה. אם המסך עדיין מראה פרויקט עם שדה הנחיות, גם זה עובד. לא מורידים zip ביד.

מדביקים את הבלוק העברי ב־`package/web/setup-from-repo.md` בשיחה חדשה. העוזרת שואלת אם לקרוא את החבילה הציבורית. <!-- switch:flow-readme-he -->אחר כך שואלים כמה לשתף, ואיפה להתחיל.<!-- /switch:flow-readme-he -->

אם לעוזרת אין גישה לאינטרנט: מדביקים את `package/core.md` (עד 7,000 תווים) ומעלים את `package/web/advolog-modules.md`. ה־zip נשאר גיבוי לתיקייה שכבר מורידים ביד.

הפירוט, והספירה שטרם נמדדה בריצה חיה: [`docs/start.html`](docs/start.html).

## מה אפשר לבקש

במילים רגילות: דף לתור מחר, שאלות עם נימוק, רישום של מה שכואב, סידור כשאין כוח, מכתב מהקופה, סיפור לרופא חדש, עדכון אחרי הפסקה. הרשימה: [`docs/gallery.html`](docs/gallery.html).

## העקרונות שלא מתגמשים

- שאלות, לעולם לא עצות: שום אבחנה, שום המלצה טיפולית, שום מינון.
- רובדי ראיות מסומנים תמיד, לעולם לא מעורבבים: **מקורות רשמיים · פרסומים מדעיים · דיווחי מטופלים**.
- שום ציטוט מומצא. מקור שאי אפשר לאמת מושמט, בקול.
- ברגעי מצוקה: משאבים אמיתיים (101 · ער"ן 1201 · סה"ר), בלי שיטות, בלי בהלה.
- המשתמש/ת בשליטה, והכלי לעולם לא שולח דבר.

## פרטיות

שלוש שורות: שום דבר לא מגיע אל Advolog. השיחות נשמרות אצל החברה שכבר יש לכם. הערכה מוסיפה הרגלים, לא הבטחת סודיות. [כל הפרטים](docs/privacy.html).

## על המפתחת

את Advolog בנתה הילה גורן, PhD. במסגרת [h2eapps](https://h2eapps.com/about) היא מפתחת כלים פתוחים שעובדים בלי מומחיות טכנית ובלי להחליף שיקול דעת אנושי.

## תודות ומקורות השראה

Advolog לא נבנתה בחלל ריק. אלה העבודות שהיא נשענת עליהן, ועוד כמה שכדאי להכיר.

**ש־Advolog נשענת עליהן**

- [כל־זכות](https://www.kolzchut.org.il/he/): מאגר המידע החינמי על זכויות תושבי ישראל והדרך למימושן. העמודים שלו הם המקור לשכבה הישראלית של Advolog, למשל תרופות שאינן בסל וביטוח בריאות פרטי.
- [Ask Me 3](https://www.ihi.org/resources/tools/ask-me-3-good-questions-your-good-health) של Institute for Healthcare Improvement: שלוש שאלות לכל ביקור. הן הרצפה של דף ההכנה כשאין עדיין כמעט רשומה.
- [QuestionBuilder](https://www.ahrq.gov/questions/question-builder/index.html) של AHRQ: אפליקציה חינמית להכנת שאלות לפני ביקור, שהמידע בה נשאר במכשיר. הרעיון של שאלה שאפשר לתרגל מגיע משם.
- [Patients Use AI](https://patientsuseai.substack.com/) של Dave deBronkart: כתיבה של מטופלים על שימוש ב־AI מול מערכת הבריאות. הרעיון של רשימת בקשות פשוטות ומוכחות בעמוד «מה אפשר לבקש» מגיע משם.
- [Agent Skills](https://agentskills.io/specification): פורמט פתוח ליכולות של עוזרי AI. המיומנויות של Advolog כתובות בו.

**עבודות דומות שכדאי להכיר**

- [האגודה לזכויות החולה בישראל](https://www.patients-rights.org/): עמותה שנותנת מידע על זכויות רפואיות ומקבלת פניות לסיוע. כשצריך אדם ולא כלי, זו כתובת.
- [CareGivers Israel](https://www.caregivers.org.il/): הארגון לבני משפחה מטפלים, עם מידע, ייעוץ וליווי אישי. קשור למסלול של מי שמתעדת בשביל מישהו קרוב.
- [Open Notes Labs](https://www.opennotes.org/): מעבדה אקדמית שחוקרת מה קורה כשמטופלים קוראים את הרשומות שלהם. אותה אמונה: מי שקורא את הרשומה שלו מבין יותר ומגלה טעויות.
- [AI Rights for Patients](https://lightcollective.org/2024/04/08/advocacy-leaders-publish-first-of-its-kind-governance-framework-for-artificial-intelligence-ai-rights-for-patients/) של Light Collective: מסגרת עקרונות ל־AI בבריאות, שנכתבה בידי מטופלים.
- [Society for Participatory Medicine](https://participatorymedicine.org/): קהילה שמקדמת שותפות של מטופלים, מטפלים ואנשי מקצוע ברפואה.
- [Fight Health Insurance](https://fighthealthinsurance.com/) ([קוד](https://github.com/fighthealthinsurance/fighthealthinsurance)): כלי חינמי שמנסח ערעור על דחייה של ביטוח בריאות בארצות הברית. אותו עיקרון: ה־AI מנסח, ואתם מחליטים ושולחים.
- [Fasten](https://github.com/fastenhealth/fasten-onprem): מנהל רשומה רפואית אישית ומשפחתית בקוד פתוח, לאחסון עצמי. המאגר בארכיון. Advolog בחרה בקבצי טקסט פשוטים במקום חיבור למערכות.
- [medical-appointment-advocate](https://github.com/mohitagw15856/pm-claude-skills/blob/main/skills/medical-appointment-advocate/SKILL.md): מיומנות פתוחה, באותו פורמט, להכנה לתור אצל רופא, בשבילכם או בשביל מישהו קרוב.
- [F-Cancer](https://github.com/petergyang/fuck-cancer) של Peter Yang: מיומנות פתוחה, ברישיון MIT, לדף קצר על המטופל ולשאלות לתור, למי שמטפלת במישהו קרוב.

אם אתם מכירים עבודה שחסרה כאן, אפשר לספר על כך ב־GitHub.

## רישיון

MIT (`LICENSE`). הכלי אינו ייעוץ רפואי.

גרסה 1.3.1 (11.12.2026). מה השתנה: [`CHANGELOG.md`](CHANGELOG.md). אנגלית: [`README.en.md`](README.en.md).
