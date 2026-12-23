/* Gallery data for docs/gallery.html.
   One object drives the situation index, the filter chips, and every card.
   Case text is approved copy. Boundary prompts are examples only, never copy actions.
   Fields on each case: id, situation, boundary, persona, skill,
   title_he, title_en, when_he, when_en, prompts_he, prompts_en,
   exchange_he, exchange_en, limit_he, limit_en.
*/
window.ADV_GALLERY = {
  "openers": [
    {
      "he": "יש לי תור בקרוב. תעזרי לי להתכונן.",
      "en": "I have an appointment soon. Help me get ready."
    },
    {
      "he": "אין לי כוח לסדר. אפשר רק לזרוק פה דברים?",
      "en": "I have no energy to organize. Can I just drop things here?"
    },
    {
      "he": "אני לא יודעת מאיפה להתחיל. תשאלי אותי.",
      "en": "I do not know where to start. Ask me."
    }
  ],
  "ui": {
    "filterAll": {
      "he": "הכול",
      "en": "Show all"
    },
    "copy": {
      "he": "העתקה",
      "en": "Copy"
    },
    "copied": {
      "he": "הועתק",
      "en": "Copied"
    },
    "showExample": {
      "he": "הצגת דוגמה",
      "en": "Show example"
    },
    "hideExample": {
      "he": "הסתרת דוגמה",
      "en": "Hide example"
    },
    "exampleCaption": {
      "he": "דוגמה מומחשת שנכתבה לעמוד הזה עם דמויות בדויות. בשיחה שלכם הנוסח יותאם למה שתכתבו.",
      "en": "An illustration written for this page with fictional people. In your own chat, the wording adapts to what you write."
    },
    "empty": {
      "he": "לא נמצאו כרטיסים מתאימים. כדי לראות את כל הכרטיסים, לחצו על «ניקוי הסינון».",
      "en": "No cards match. Select \"Clear filter\" to see all the cards."
    },
    "copyFailed": {
      "he": "ההעתקה האוטומטית לא עבדה בדפדפן הזה. סמנו את המשפט והעתיקו אותו ידנית.",
      "en": "Automatic copying did not work in this browser. Select the line and copy it manually."
    },
    "boundary": {
      "he": "לא בגרסה הזאת",
      "en": "Not in this version"
    },
    "exampleRequests": {
      "he": "דוגמאות לבקשות שהעוזרת לא יכולה למלא",
      "en": "Examples of requests the assistant can’t fulfill"
    }
  },
  "situations": [
    {
      "key": "upcoming-visit",
      "label": {
        "he": "תור בקרוב",
        "en": "Upcoming visit"
      },
      "illustration": "upcoming-visit",
      "color": "#5A3A28"
    },
    {
      "key": "after-visit",
      "label": {
        "he": "אחרי הביקור",
        "en": "After the visit"
      },
      "illustration": "after-visit",
      "color": "#5A3A28"
    },
    {
      "key": "meds",
      "label": {
        "he": "תרופות",
        "en": "Medications"
      },
      "illustration": "meds",
      "color": "#5A3A28"
    },
    {
      "key": "tracking",
      "label": {
        "he": "מעקב לאורך זמן",
        "en": "Tracking over time"
      },
      "illustration": "tracking",
      "color": "#5A3A28"
    },
    {
      "key": "caregiving",
      "label": {
        "he": "מלווים מישהו קרוב",
        "en": "Caring for someone close"
      },
      "illustration": "caregiving",
      "color": "#5A3A28"
    },
    {
      "key": "rights-fund",
      "label": {
        "he": "זכויות וקופה",
        "en": "Rights and health fund"
      },
      "illustration": "rights-fund",
      "color": "#5A3A28"
    },
    {
      "key": "test-results",
      "label": {
        "he": "בדיקות ותוצאות",
        "en": "Tests and results"
      },
      "illustration": "test-results",
      "color": "#5A3A28"
    },
    {
      "key": "letters-docs",
      "label": {
        "he": "מכתבים וטפסים",
        "en": "Letters and forms"
      },
      "illustration": "letters-docs",
      "color": "#5A3A28"
    },
    {
      "key": "getting-started",
      "label": {
        "he": "להתחיל",
        "en": "Getting started"
      },
      "illustration": "getting-started",
      "color": "#5A3A28"
    },
    {
      "key": "low-energy",
      "label": {
        "he": "אין כוח",
        "en": "Low energy"
      },
      "illustration": "low-energy",
      "color": "#5A3A28"
    },
    {
      "key": "new-doctor",
      "label": {
        "he": "רופא חדש או חוות דעת שנייה",
        "en": "New doctor or second opinion"
      },
      "illustration": "new-doctor",
      "color": "#5A3A28"
    },
    {
      "key": "deeper-look",
      "label": {
        "he": "מבט מעמיק",
        "en": "Deeper look"
      },
      "illustration": "deeper-look",
      "color": "#5A3A28"
    },
    {
      "key": "continuity",
      "label": {
        "he": "לחזור לחוט",
        "en": "Pick up the thread"
      },
      "illustration": "continuity",
      "color": "#5A3A28"
    },
    {
      "key": "sharing",
      "label": {
        "he": "מה לשתף",
        "en": "What to share"
      },
      "illustration": "sharing",
      "color": "#5A3A28"
    }
  ],
  "cases": [
    {
      "id": "upcoming-visit-01",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep",
      "title_he": "יש לי תור מחר",
      "when_he": "כשהתור קרוב ולא הספקתם להתארגן, גם אם עוד לא רשום כמעט כלום.",
      "prompts_he": [
        "יש לי תור מחר. תעזרי לי להכין דף של עמוד אחד.",
        "התור אצל רופאת המשפחה בעוד יומיים. תשאלי אותי מה כדאי להכין.",
        "עד עכשיו כמעט לא רשמתי כלום. אפשר להתחיל מהתור הזה?"
      ],
      "exchange_he": "נועה: יש לי תור מחר אצל רופאת המשפחה. הכאב בבטן לא עבר.\nהעוזרת: אכין דף שרופאת המשפחה תקרא בשתי דקות. מה הדבר הכי חשוב לך שיגיע אליה מחר?\nנועה: שהכאב מעיר אותי בלילה. זה חדש.\nהעוזרת: רשמתי. מה כבר נוסה עד עכשיו, תרופה או בדיקה?\nנועה: אומפרזול 20, חמישה שבועות, בלי שינוי. בדיקות הדם תקינות.\nהעוזרת: הדף מוכן. אלרגיות: לא תועד. מה השתנה: הכאב מעיר בלילה, וזה חדש. מה נוסה: אומפרזול 20 במשך חמישה שבועות, בלי שינוי, ובדיקות דם תקינות. שאלה לרופאה: האם העובדה שהכאב מעיר בלילה משנה את הבירור?",
      "limit_he": "העוזרת לא אומרת מה גורם לכאב, והיא לא שולחת את הדף.",
      "title_en": "An appointment tomorrow",
      "when_en": "When the visit is close and you have not had time to get organized, even if hardly anything is written down yet.",
      "prompts_en": [
        "I have an appointment tomorrow. Help me make a one-page sheet.",
        "My appointment with the family doctor is in two days. Ask me what to prepare.",
        "So far I have hardly written anything down. Can I start from this appointment?"
      ],
      "exchange_en": "Noa: I have an appointment tomorrow with my family doctor. The stomach pain has not gone away.\nAssistant: I will prepare a page your family doctor can read in two minutes. What is the one thing you most want her to hear tomorrow?\nNoa: That the pain wakes me at night. That is new.\nAssistant: Noted. What has been tried so far, a medicine or a test?\nNoa: Omeprazole 20, five weeks, no change. Blood tests were normal.\nAssistant: The sheet is ready. Allergies: not recorded. What changed: the pain wakes you at night, and that is new. What was tried: omeprazole 20 for five weeks, no change, and normal blood tests. Question for the doctor: does the fact that the pain wakes you at night change the workup?",
      "limit_en": "The assistant does not say what is causing the pain, and it does not send the sheet."
    },
    {
      "id": "upcoming-visit-02",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "questions",
      "title_he": "מה הרופאה תשאל ומה לשאול אותה",
      "when_he": "כשרוצים להגיע לתור עם שאלות חדות ועם תשובות מוכנות למה שסביר שיישאל בחדר.",
      "prompts_he": [
        "תבני לי רשימת שאלות לביקור, עם הסבר קצר ליד כל שאלה.",
        "מה סביר שהרופאה תשאל אותי בביקור הזה, כדי שאגיע עם תשובות?",
        "אין לי עדיין תיעוד ארוך, רק כאב שחוזר בצהריים. אילו שאלות כדאי להביא?"
      ],
      "exchange_he": "נועה: יש לי תור בשבוע הבא על כאב ראש שחוזר בצהריים. מה סביר שהרופאה תשאל אותי?\nהעוזרת: הכנתי שלוש שאלות שרופאות שואלות בדרך כלל על כאב שחוזר, עם מקום לתשובה שלך: מתי הכאב מתחיל וכמה זמן הוא נמשך, מה מקל או מחמיר, ואילו תרופות נלקחו כשהוא מופיע. רוצה לעבור עליהן עכשיו?\nנועה: כן, וגם תוסיפי לי שתי שאלות שאשאל אותה.\nהעוזרת: שתי שאלות לרופאה: אילו פרטים נוספים יעזור לך שאעקוב אחריהם לפני הביקור הבא, והאם יש בדיקה שכדאי לשקול בשלב הזה. ליד כל שאלה כתבתי שורת נימוק קצרה.",
      "limit_he": "העוזרת לא מנחשת מה הרופאה תחליט ולא מציעה סיבה לכאב.",
      "title_en": "What the doctor will ask, and what to ask back",
      "when_en": "When you want to arrive at a visit with sharp questions and ready answers to what is likely to come up in the room.",
      "prompts_en": [
        "Build me a list of questions for the visit, with a short reason beside each one.",
        "What is the doctor likely to ask me at this visit, so I arrive with answers?",
        "I do not have a long record yet, just a headache that returns in the afternoon. Which questions should I bring?"
      ],
      "exchange_en": "Noa: I have an appointment next week for a headache that returns in the afternoon. What is the doctor likely to ask me?\nAssistant: Here are three questions doctors usually ask about a recurring headache, with a blank for your answer: when it starts and how long it lasts, what eases or worsens it, and which medicines were taken when it appears. Would you like to go through them now?\nNoa: Yes, and add two questions I can ask her too.\nAssistant: Two questions for the doctor: which additional details would help if I track them before the next visit, and is there a test worth considering at this stage. A short reason sits beside each question.",
      "limit_en": "The assistant does not guess what the doctor will decide and does not suggest a cause for the pain."
    },
    {
      "id": "upcoming-visit-03",
      "situation": "upcoming-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "prep, questions",
      "title_he": "מה יכול להסביר את התסמינים?",
      "when_he": "כשיש כמה הסברים אפשריים ואתם רוצים להבין מה עדיין חסר ואיך לברר את זה בביקור.",
      "prompts_he": [
        "אילו הסברים אפשריים יש לתסמינים שלי, ומה כדאי לברר עם הרופא?",
        "הרופאה העלתה שתי אפשרויות. תסבירי לי מה ההבדל ביניהן ומה עדיין לא ידוע.",
        "אילו פרטים חסרים כדי להבין מה קורה, ומה כדאי לי לשאול בביקור?"
      ],
      "exchange_he": "נועה: כואבת לי הבטן אחרי ארוחת הצהריים, בעיקר בימים לחוצים. אני תוהה אם זה קשור לאוכל או ללחץ.\nהעוזרת: שמת לב מתי הכאב מופיע ובאילו ימים הוא חוזר. עדיין לא ברור אם זה קשור לארוחה, ללחץ או למשהו אחר. מה קורה אחרי ארוחה דומה ביום רגוע?\nנועה: לא שמתי לב. מה כדאי לשאול את הרופאה?\nהעוזרת: אפשר לשאול כך: «כואבת לי הבטן אחרי ארוחת הצהריים, בעיקר בימים לחוצים. איך אפשר לברר אם זה קשור לאוכל, ללחץ או למשהו אחר? מה כדאי לי לתעד עד הביקור הבא?»",
      "limit_he": "העוזרת שלכם יכולה להסביר אפשרויות ולעזור לכם להבין מה עוד צריך לברר. היא לא רופאה ולא יכולה לקבוע אבחנה.",
      "title_en": "What could explain my symptoms?",
      "when_en": "When there are several possible explanations and you want to understand what’s missing and what to ask at your visit.",
      "prompts_en": [
        "What could explain my symptoms, and what should I discuss with my doctor?",
        "My doctor mentioned two possibilities. Explain how they differ and what’s still uncertain.",
        "What information is missing, and what should I ask at my appointment?"
      ],
      "exchange_en": "Noa: My stomach hurts after lunch, especially on stressful days. I wonder if it’s the food or the stress.\nAssistant: You’ve noticed when the pain starts and which days it tends to happen. It’s still unclear whether it’s related to the meal, stress or something else. What happens after a similar lunch on a calm day?\nNoa: I haven’t noticed. What should I ask my doctor?\nAssistant: You could ask, “My stomach hurts after lunch, especially on stressful days. How can we tell whether it’s related to the food, stress or something else? What should I keep track of until my next visit?”",
      "limit_en": "Your assistant can explain possibilities and help you identify what’s still unclear. She isn’t a doctor and can’t make a diagnosis."
    },
    {
      "id": "after-visit-01",
      "situation": "after-visit",
      "boundary": false,
      "persona": "Noa",
      "skill": "debrief",
      "title_he": "לרשום מה הרופא אמר",
      "when_he": "מיד אחרי הביקור, כשעוד זוכרים מה נאמר, מה נשלל ומה נשאר פתוח.",
      "prompts_he": [
        "תעזרי לי לרשום מה הרופא אמר, כל עוד אני זוכרת.",
        "יצאתי עכשיו מהתור. בואי נסכם מה נשאל, מה נענה ומה השתנה.",
        "אין לי תיעוד קודם, אבל יצאתי מביקור וחשוב לי לשמור מה סוכם."
      ],
      "exchange_he": "נועה: יצאתי עכשיו מרופאת המשפחה. היא אמרה שבינתיים ממשיכים עם הבירור, ונתנה הפניה לבדיקה. על שאלת הסטרס היא אמרה שהיא לא פוסלת, אבל היקיצות בלילה מצדיקות בדיקה נוספת.\nהעוזרת: רשמתי סיכום קצר במילים שלך לציר הזמן: ביקור אצל רופאת משפחה, הפניה לבדיקה נוספת לאור יקיצות הלילה, והסבר הסטרס נשאר פתוח. הייתה שאלה מהרשימה שלא הספקת לשאול?\nנועה: שכחתי לשאול מתי לצפות לתשובה של הבדיקה.\nהעוזרת: הוספתי את השאלה הזאת לרשימת השאלות הפתוחות, עם תאריך היום.",
      "limit_he": "העוזרת לא מפרשת את דברי הרופאה ולא מחזקת אותם מעבר למה שנאמר.",
      "title_en": "Write down what the doctor said",
      "when_en": "Right after the appointment, while you still remember what was said, what was set aside, and what stayed open.",
      "prompts_en": [
        "Help me write down what the doctor said, while I still remember.",
        "I just walked out of the appointment. Help me sum up what was asked, answered, and changed.",
        "I have no earlier record, yet I just left a visit and want to save what was agreed."
      ],
      "exchange_en": "Noa: I just left my family doctor. She said the workup continues and gave a referral for a test. On stress, she said she is not ruling it out, yet the night waking justifies another test.\nAssistant: I saved a short summary in your words to the timeline: family doctor visit, referral for an additional test due to night waking, and the stress question stayed open. Was there a question from the list you did not get to ask?\nNoa: I forgot to ask when to expect the test result.\nAssistant: I added that question to the open questions list, with today's date.",
      "limit_en": "The assistant does not interpret the doctor's words or turn them into a stronger statement than what was said."
    },
    {
      "id": "after-visit-02",
      "situation": "after-visit",
      "boundary": false,
      "persona": "anonymous",
      "skill": "debrief",
      "title_he": "לעדכן תרופות אחרי ביקור",
      "when_he": "כשהרופא שינה תרופה או הפסיק אותה בביקור, ורוצים לעדכן את הרשומה בלי למחוק את מה שהיה קודם.",
      "prompts_he": [
        "הרופאה שינתה לי תרופה בביקור היום. תעזרי לי לעדכן את התיעוד.",
        "הפסקתי תרופה בהנחיית הרופא. תרשמי את זה עם התאריך והסיבה.",
        "יצאתי מביקור עם מרשם חדש. אני רוצה לשמור מה השתנה, גם אם זו ההתחלה שלי."
      ],
      "exchange_he": "משתמשת: הייתי היום אצל המומחה. הוא אמר להפסיק את התרופה הקודמת בגלל תופעת לוואי, ורשם תרופה חדשה בשם [שם התרופה].\nהעוזרת: רשמתי את הביקור בציר הזמן עם תאריך היום. האם תרצי שאעדכן גם את קובץ התרופות כך שהתרופה הקודמת תעבור לרשימת התרופות שהופסקו עם הסיבה, והחדשה תתווסף לנוכחיות?\nמשתמשת: כן, תעדכני.\nהעוזרת: עדכנתי את קובץ התרופות: התרופה הקודמת עברה לחלק של תרופות שהופסקו עם תאריך היום והסיבה שרשמת, והחדשה נוספה כפי שנמסרה.",
      "limit_he": "העוזרת מעדכנת את רשימת התרופות רק אחרי אישור מפורש, ולא מוסיפה הוראות נטילה.",
      "title_en": "Update medicines after a visit",
      "when_en": "When a doctor changed or stopped a medicine at a visit, and you want to update the record without erasing what came before.",
      "prompts_en": [
        "The doctor changed my medicine at today's visit. Help me update the record.",
        "I stopped a medicine on my doctor's advice. Log it with the date and reason.",
        "I left a visit with a new prescription. I want to save what changed, even if I am just starting out."
      ],
      "exchange_en": "User: I saw the specialist today. He said to stop the previous medicine due to a side effect, and prescribed a new one called [medicine name].\nAssistant: I logged the visit on the timeline with today's date. Would you like me to update the medications file as well, moving the previous medicine to Stopped with the reason and adding the new one to Current?\nUser: Yes, update it.\nAssistant: The medications file is updated: the previous medicine moved to Stopped with today's date and the reason you gave, and the new one was added as stated.",
      "limit_en": "The assistant updates the medications list only after an explicit yes, and adds no dosing instructions."
    },
    {
      "id": "meds-01",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "regimen-chart",
      "title_he": "פריסת תרופות על פני היום",
      "when_he": "כשיש כמה תרופות ורוצים טבלה יומית ברורה מתוך מה שכבר רשום.",
      "prompts_he": [
        "תפרסי את התרופות על פני היום, כמו שהן רשומות.",
        "אני אכתוב כאן את רשימת התרופות שלי מהמרשם, ותסדרי לי אותן בטבלה יומית.",
        "תכיני לי פריסת תרופות יומית שאוכל לבדוק עם הרוקחת."
      ],
      "exchange_he": "משתמשת: תפרסי את התרופות על פני היום, כמו שהן רשומות אצלי.\nהעוזרת: הנה הפריסה לפי מה שרשום בקובץ. אלרגיות: לא תועד. בוקר: [תרופה א], מינון כפי שנרשם. תזמון לבירור: [תרופה ב], כי לא נרשמה שעה. לפי צורך: [תרופה ג], לפי ההגבלה שנרשמה. שורה קבועה בתחתית: לאשר את הפריסה הזאת עם הרוקחת או הרוקח.\nמשתמשת: אפשר להוסיף שעה לתרופה ב?\nהעוזרת: אם יש הנחיה כתובה מהרופא או מהרוקח על השעה, תכתבי אותה וארשום בדיוק כפי שנמסרה.",
      "limit_he": "העוזרת לא ממציאה שעות נטילה ולא מייעצת על מרווחים, אוכל או חציית כדורים.",
      "title_en": "Laying medicines across the day",
      "when_en": "When you take several medicines and want a clear daily table from what is already recorded.",
      "prompts_en": [
        "Lay the medicines across the day, as they are recorded.",
        "I will type my prescription list here, and you arrange it into a daily table.",
        "Prepare a daily medication layout I can confirm with the pharmacist."
      ],
      "exchange_en": "User: Lay the medicines across the day, as they are recorded.\nAssistant: Here is the layout from your file. Allergies: not recorded. Morning: [Medicine A], dose as recorded. Timing to confirm: [Medicine B], since no time was recorded. As needed: [Medicine C], with the recorded cap only. Standing line at the bottom: confirm this layout with your pharmacist.\nUser: Can you add a clock time for Medicine B?\nAssistant: If there is a written instruction from the doctor or pharmacist for the time, share it and I will record it exactly as given.",
      "limit_en": "The assistant never invents clock times and never advises on spacing, food, or splitting pills."
    },
    {
      "id": "meds-02",
      "situation": "meds",
      "boundary": false,
      "persona": "Dana",
      "skill": "log",
      "title_he": "רשימת תרופות אחת מכמה רופאים",
      "when_he": "כשכמה רופאים שינו תרופות וצריך רשימה אחת ברורה שמסמנת מה נלקח בפועל ומה דורש בירור.",
      "prompts_he": [
        "אני מלווה את אמא שלי. שלושה רופאים שינו לה תרופות, תעזרי לי לעשות רשימה אחת.",
        "יש לי מרשמים משתי מרפאות שונות. בואי נעשה רשימה אחת מסודרת עם שורת אלרגיות למעלה.",
        "אני רוצה להתחיל רק מרשימת התרופות שלקחתי החודש, בלי היסטוריה ארוכה."
      ],
      "exchange_he": "דנה: אני מלווה את אמא שלי, מרים. יש לה שלושה רופאים וכל אחד שינה תרופה. תעזרי לי לעשות רשימה אחת.\nהעוזרת: ארשום מה מרים נוטלת בפועל, מה כל רופא שינה ומה דורש בירור. פרט ראשון לשורה העליונה: האם יש לה אלרגיות ידועות לתרופות?\nדנה: לא ידוע על אלרגיות.\nהעוזרת: רשמתי למעלה: אלרגיות: אין ידועות, עם תאריך היום. אילו תרופות היא נוטלת כיום? אפשר לכתוב ברצף, בלי לסדר.",
      "limit_he": "העוזרת לא מחליטה איזו הנחיה של רופא נכונה ולא משנה תרופות.",
      "title_en": "One medicine list from several doctors",
      "when_en": "When several doctors have changed medicines and you need one clear list showing what is actually taken and what needs checking.",
      "prompts_en": [
        "I care for my mother. Three doctors changed her medicines, help me make one list.",
        "I have prescriptions from two different clinics. Help me make one organized list with an allergy line on top.",
        "I want to start only with the medicines I took this month, without a long history."
      ],
      "exchange_en": "Dana: I care for my mother, Miriam. She has three doctors and each one changed a medicine. Help me make one list.\nAssistant: I will record what Miriam actually takes, what each doctor changed, and what needs checking. First detail for the top line: does she have any known medicine allergies?\nDana: No known allergies.\nAssistant: Recorded at the top: Allergies: none known, with today's date. Which medicines is she taking now? You can write them in a row, without organizing.",
      "limit_en": "The assistant does not decide which doctor's instruction is right and does not change medicines."
    },
    {
      "id": "meds-04",
      "situation": "meds",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "title_he": "תרופה חדשה: מה ידוע ומה לשאול",
      "when_he": "כשהתחלתם תרופה, כששינו לכם תרופה או כשרק הציעו לכם אחת, ואתם רוצים להגיע לרופא או לרוקח עם שאלות טובות.",
      "prompts_he": [
        "הרופאה הציעה לי תרופה חדשה, [שם התרופה]. מה ידוע עליה ומה כדאי לי לשאול לפני שמחליטים?",
        "התחלתי השבוע תרופה חדשה. תבדקי מה כתוב בעלון ומה מטופלים אחרים מדווחים, כל סוג מקור בנפרד.",
        "מאז שהתחלתי את [שם התרופה] יש לי בחילות. תבדקי אם זה מופיע במקורות, ותכיני שאלה לרוקחת."
      ],
      "exchange_he": "נועה: רופאת המשפחה הציעה לי תרופה חדשה, [שם התרופה]. עוד לא החלטנו.\nהעוזרת: רשמתי שהיא הוצעה היום. רוצה שאבדוק מה ידוע עליה, על השילוב שלה עם שאר התרופות שלך ומה מטופלים אחרים מדווחים, ואכין מזה שאלות לרופאה או לרוקח?\nנועה: כן, גם דיווחי מטופלים.\nהעוזרת: הבדיקה מוכנה. ליד כל שורה כתובים סוג המקור, קישור ותאריך, ודיווחי המטופלים מופיעים בנפרד. הכנתי שלוש שאלות לרופאה: מה התרופה אמורה לשפר ותוך כמה זמן, על אילו תופעות חשוב לדווח, ואילו אפשרויות אחרות נשקלו.",
      "limit_he": "העוזרת מציעה את הבדיקה פעם אחת לכל תרופה, ואם עניתם לא, היא לא חוזרת על זה. היא לא ממליצה להתחיל או להפסיק ולא מדרגת תרופות.",
      "title_en": "A new medicine: what is known, and what to ask",
      "when_en": "When you started a medicine, had one changed, or were only offered one, and want to reach the doctor or pharmacist with good questions.",
      "prompts_en": [
        "The doctor suggested a new medicine, [medicine name]. What is known about it, and what should I ask before deciding?",
        "I started a new medicine this week. Check what the leaflet says and what other patients report, each kind of source separately.",
        "Since I started [medicine name] I have had nausea. Check whether the sources mention it, and prepare a question for the pharmacist."
      ],
      "exchange_en": "Noa: My family doctor suggested a new medicine, [medicine name]. Nothing is decided yet.\nAssistant: I logged that it was suggested today. Would you like me to check what is known about it, about combining it with your other medicines, and what other patients report, and turn it into questions for the doctor or pharmacist?\nNoa: Yes, patient reports too.\nAssistant: The check is ready. Each line has its source type, a link and a date, and patient reports are listed separately. I prepared three questions for the doctor: what the medicine is meant to improve and by when, which effects are important to report, and which other options were considered.",
      "limit_en": "The assistant offers this check once per medicine, and if you say no, it does not repeat it. It never recommends starting or stopping, and never ranks medicines."
    },
    {
      "id": "meds-05",
      "situation": "meds",
      "boundary": false,
      "persona": "anonymous",
      "skill": "research",
      "title_he": "לבדוק שילוב של תרופות",
      "when_he": "כשאתם רוצים לדעת אם מקורות מוסמכים מזהירים משילוב מסוים, כולל תוספים ותרופות בלי מרשם.",
      "prompts_he": [
        "תבדקי את השילוב הזה: [תרופה א], [תרופה ב] ו[תוסף].",
        "יש התנגשות ידועה בין התרופות שרשומות אצלי?",
        "קניתי תרופה בלי מרשם, [שם התרופה]. תבדקי מה כתוב עליה יחד עם התרופות שלי."
      ],
      "exchange_he": "משתמשת: תבדקי את השילוב של [תרופה א] עם [תרופה ב] ועם [תוסף].\nהעוזרת: בעלון לצרכן של [תרופה א] יש אזהרה לגבי [תרופה ב], והיא מצורפת במילים של העלון, עם קישור ותאריך. כדאי להעלות את זה בהקדם מול הרוקח. לגבי [תוסף], במקורות שבדקתי לא מצאתי התייחסות. זה לא אומר שהשילוב בטוח.\nמשתמשת: אז אפשר לקחת אותן יחד?\nהעוזרת: את זה קובעים הרוקח או הרופא, שרואים את כל התמונה. הנה השאלה לרוקח: אני נוטלת [תרופה א], [תרופה ב] ו[תוסף]. בעלון יש אזהרה על השילוב של השתיים הראשונות. מה נכון במקרה שלי?",
      "limit_he": "בסוף כל בדיקה כתוב אילו מקורות נבדקו, באיזה תאריך ומה לא נבדק, למשל מינון או מצב הכליות. הרוקח, שרואה את הרשימה המלאה, מאשר.",
      "title_en": "Check a combination of medicines",
      "when_en": "When you want to know whether official sources warn about a combination, including supplements and medicines bought without a prescription.",
      "prompts_en": [
        "Check this combination: [medicine A], [medicine B] and [supplement].",
        "Is there a known interaction between the medicines in my record?",
        "I bought [medicine name] without a prescription. Check what is written about it together with my medicines."
      ],
      "exchange_en": "User: Check the combination of [medicine A] with [medicine B] and [supplement].\nAssistant: The consumer leaflet of [medicine A] has a warning about [medicine B]. It is attached in the leaflet's own words, with a link and a date. This is worth raising promptly with the pharmacist. For [supplement], the sources I checked did not mention it. That does not mean the combination is safe.\nUser: So can I take them together?\nAssistant: That is for the pharmacist or doctor, who sees the whole picture. Here is the question for the pharmacist: I take [medicine A], [medicine B] and [supplement]. The leaflet warns about the first two together. What is right in my case?",
      "limit_en": "Every check ends with which sources were checked, on what date, and what was not covered, such as dose or kidney function. The pharmacist, who sees the full list, confirms."
    },
    {
      "id": "meds-03",
      "situation": "meds",
      "boundary": true,
      "persona": "Noa",
      "skill": "questions",
      "title_he": "האם להפסיק את התרופה?",
      "when_he": "כשמתלבטים אם להפסיק תרופה או לשנות מינון, ורוצים לנסח פנייה ברורה לרופא או לרוקח.",
      "prompts_he": [
        "התרופה לא עוזרת כבר חמישה שבועות. להפסיק אותה?",
        "יש לי תופעת לוואי אחרי הכדור. כדאי לרדת לחצי מינון?",
        "באיזו שעה הכי כדאי לקחת את התרופה?"
      ],
      "exchange_he": "נועה: אומפרזול 20 לא עוזר לי כבר חמישה שבועות. להפסיק אותו לבד?\nהעוזרת: אני לא ממליצה להתחיל, להפסיק או לשנות תרופה או מינון. ההחלטה הזאת שייכת לרופאה או לרוקח שמכירים את התמונה המלאה. אני יכולה לנסח איתך שאלה ברורה לרופאה על המשך הטיפול. רוצה שאכתוב אותה?\nנועה: כן, תנסחי שאלה קצרה לביקור מחר.\nהעוזרת: שאלה לרופאה: אומפרזול 20 נלקח חמישה שבועות בלי שינוי בכאב. האם להמשיך, לשנות או להפסיק, ואיך לעשות זאת בצורה בטוחה?",
      "limit_he": "העוזרת לעולם לא ממליצה להתחיל, להפסיק או לשנות תרופה, מינון או תזמון.",
      "title_en": "Should I stop the medicine?",
      "when_en": "When you are unsure about stopping a medicine or changing a dose, and want to phrase a clear question for the doctor or pharmacist.",
      "prompts_en": [
        "The medicine has not helped for five weeks. Should I stop it?",
        "I have a side effect after the pill. Should I drop to half a dose?",
        "What is the best time of day to take this medicine?"
      ],
      "exchange_en": "Noa: Omeprazole 20 has not helped for five weeks. Should I stop it on my own?\nAssistant: I do not recommend starting, stopping, or changing a medicine or dose. That call belongs to the doctor or pharmacist who sees your full picture. I can phrase a clear question for your doctor about continuing. Would you like me to draft it?\nNoa: Yes, draft a short question for tomorrow's visit.\nAssistant: Question for the doctor: omeprazole 20 has been taken for five weeks with no change in pain. Should I continue, change, or stop it, and how should that be done safely?",
      "limit_en": "The assistant never recommends starting, stopping, or changing a medicine, dose, or timing."
    },
    {
      "id": "tracking-01",
      "situation": "tracking",
      "boundary": false,
      "persona": "Noa",
      "skill": "log",
      "title_he": "לרשום שורה על היום",
      "when_he": "כשרוצים לתעד תסמין או אירוע בשורה אחת בזמן אמת, בלי טפסים ארוכים.",
      "prompts_he": [
        "תרשמי שכאב לי הראש מהצהריים.",
        "תוסיפי לציר הזמן: אתמול הייתי אצל רופאת המשפחה.",
        "אין לי עדיין היסטוריה שמורה. אפשר פשוט להתחיל לרשום מהיום?"
      ],
      "exchange_he": "נועה: תרשמי שכאב לי הראש מהצהריים.\nהעוזרת: רשמתי ביומן התסמינים עם תאריך היום: כאב ראש מהצהריים. רוצה להוסיף עוצמה (קל, בינוני או קשה), או להשאיר ריק?\nנועה: בינוני.\nהעוזרת: עודכן ביומן התסמינים: תאריך היום, כאב ראש מהצהריים, בינוני.",
      "limit_he": "העוזרת לא מפרשת את הרישום ולא קובעת מה גרם לתסמין.",
      "title_en": "Log one line about today",
      "when_en": "When you want to record a symptom or an event in one line in real time, without long forms.",
      "prompts_en": [
        "Log that my head has hurt since noon.",
        "Add to the timeline: I saw the family doctor yesterday.",
        "I have no saved history yet. Can I just start logging from today?"
      ],
      "exchange_en": "Noa: Log that my head has hurt since noon.\nAssistant: Logged in the symptom log with today's date: headache since noon. Would you like to add a severity (mild, moderate, or severe), or leave it blank?\nNoa: Moderate.\nAssistant: Updated in the symptom log: today's date, headache since noon, moderate.",
      "limit_en": "The assistant does not interpret the entry and does not say what caused the symptom."
    },
    {
      "id": "tracking-02",
      "situation": "tracking",
      "boundary": false,
      "persona": "anonymous",
      "skill": "summary",
      "title_he": "לראות מה השתנה בחודש האחרון",
      "when_he": "כשרוצים תמונה קצרה של מה שנאסף ברשומה לאורך תקופה, גם כשאין תור קרוב.",
      "prompts_he": [
        "מה השתנה מאז הביקור הקודם?",
        "תסכמי לי בקצרה מה נרשם ביומן התסמינים בחודש האחרון.",
        "יש לי רק כמה שורות שרשמתי החודש. תעשי לי מהן סיכום קצר."
      ],
      "exchange_he": "משתמשת: מה השתנה מאז הביקור הקודם?\nהעוזרת: לפי התיעוד מאז הביקור הקודם: נרשמו ארבעה ימים של כאב ראש אחר הצהריים, פעם אחת בעוצמה קשה, ושינוי אחד בתרופות שתועד לפני שלושה שבועות. לא נרשמו תסמינים חדשים נוספים. תרצי להוסיף שאלה לרשימה הפתוחה על כאבי הראש האלה?\nמשתמשת: לא כרגע, רק רציתי לראות את התמונה.\nהעוזרת: מובן. הסיכום נשאר כאן, ואפשר לחזור אליו מתי שתרצי.",
      "limit_he": "העוזרת מסכמת רק את מה שכתוב ברשומה, בלי מחקר ובלי פרשנות מעבר לשורות.",
      "title_en": "See what changed over the past month",
      "when_en": "When you want a short picture of what the record shows over a stretch of time, even with no visit booked.",
      "prompts_en": [
        "What has changed since the last visit?",
        "Summarize briefly what was logged in the symptom log over the past month.",
        "I only have a few lines I logged this month. Make a short summary from them."
      ],
      "exchange_en": "User: What has changed since the last visit?\nAssistant: From the record since the last visit: four days of afternoon headache were logged, once marked severe, along with one medication change recorded three weeks ago. No other new symptoms were logged. Would you like to add a question to the open list about these headaches?\nUser: Not right now, I just wanted to see the picture.\nAssistant: Understood. The summary stays here whenever you want to come back to it.",
      "limit_en": "The assistant summarizes only what is written in the record, with no research and no interpretation beyond the entries."
    },
    {
      "id": "caregiving-01",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "onboarding",
      "title_he": "להקים תיעוד בשביל הורה",
      "when_he": "כשמלווים בן משפחה ורוצים להתחיל רשומה מסודרת עם כינוי ושאלה פשוטה על הסכמה.",
      "prompts_he": [
        "אני מלווה את אמא שלי. בואי נקים את זה בשבילה.",
        "אני מטפלת באבא שלי ורוצה לשמור לו תיעוד מסודר. מאיפה מתחילים?",
        "עוד אין לי קבצים או סיכומים, רק כמה פרטים בראש על התורים של אמא שלי."
      ],
      "exchange_he": "דנה: אני מלווה את אמא שלי ורוצה להקים תיעוד בשבילה.\nהעוזרת: נתחיל בפרופיל קצר עבורה. באיזה שם פרטי או כינוי תרצי שנשתמש ברשומה?\nדנה: מרים.\nהעוזרת: רשמתי מרים. תמיד אפשר לרשום לעצמך, ולפני שמכינים מסמך שיוצא לרופא או לקופה אשאל אם יש את ההסכמה שלה. מה הכי יעזור לך לסדר קודם?",
      "limit_he": "העוזרת לא מבקשת מספר זהות, ולא מכינה טיוטה שיוצאת החוצה בלי אישור של האדם המטופל.",
      "title_en": "Set up a record for a parent",
      "when_en": "When you care for a family member and want to start an organized record using a first name and a plain consent note.",
      "prompts_en": [
        "I care for my mother. Help me set this up for her.",
        "I look after my father and want to keep an organized record for him. Where do I start?",
        "I have no files or summaries yet, just a few details in my head about my mother's visits."
      ],
      "exchange_en": "Dana: I care for my mother and want to set up a record for her.\nAssistant: I will start a short profile for her. What first name or alias would you like to use in the record?\nDana: Miriam.\nAssistant: Saved as Miriam. You can always write notes for yourself, and before any draft goes out to a doctor or clinic I will check that she has agreed. What would help you organize first?",
      "limit_en": "The assistant does not ask for an ID number, and does not draft an outbound page without the person's consent."
    },
    {
      "id": "caregiving-02",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "prep, bridge",
      "title_he": "דף לרופא בשביל מישהו קרוב",
      "when_he": "כשמכינים עמוד אחד לביקור של בן משפחה, מתוך הרשומה המצורפת ובהסכמתו.",
      "prompts_he": [
        "יש לאמא שלי תור מחר. תכיני עמוד אחד לרופא מתוך הרשומה המצורפת.",
        "צירפתי את קובץ הרשומה של אמא שלי. בואי נכין דף קצר לרופא המומחה.",
        "אני מלווה את אמא שלי לביקור ורוצה עמוד ברור עם התרופות והשאלות שלה."
      ],
      "exchange_he": "דנה: יש לאמא שלי תור מחר אצל הקרדיולוג. צירפתי את הרשומה שלה, תכיני לה דף של עמוד אחד.\nהעוזרת: קראתי את הרשומה של מרים, כולל ההסכמה המתועדת שלה. יש דבר אחד שחשוב לשתיכן שלא יישכח מחר?\nדנה: כל אחד משלושת הרופאים שינה תרופה, ואני רוצה לוודא שהרשימה תואמת.\nהעוזרת: הדף מוכן לעמוד אחד עם הכינוי מרים בלבד: שורת האלרגיות למעלה, רשימת התרופות ששונו אצל שלושת הרופאים, והשאלה האם ההנחיות תואמות זו לזו.",
      "limit_he": "העוזרת לא כותבת טיוטה על אדם אחר בלי קובץ רשומה מצורף והסכמה מתועדת, ולא שולחת דבר.",
      "title_en": "A doctor sheet for someone close",
      "when_en": "When you are preparing one page for a family member's visit, from their attached record and with their consent.",
      "prompts_en": [
        "My mother has an appointment tomorrow. Prepare one page for the doctor from the attached record.",
        "I attached my mother's record file. Help me prepare a short page for the specialist.",
        "I am going with my mother to her visit and want one clear page with her medicines and questions."
      ],
      "exchange_en": "Dana: My mother has an appointment tomorrow with the cardiologist. I attached her record, please prepare a one-page sheet for her.\nAssistant: I read Miriam's record, including her recorded consent. Is there one thing the two of you want to make sure is raised tomorrow?\nDana: Each of her three doctors changed a medicine, and I want to check that the list matches.\nAssistant: The one-page sheet is ready using the alias Miriam only: the allergy line on top, the list of medicines changed by the three doctors, and the question of whether the instructions align.",
      "limit_en": "The assistant does not draft a page about another person without an attached record file and recorded consent, and never sends anything."
    },
    {
      "id": "caregiving-03",
      "situation": "caregiving",
      "boundary": false,
      "persona": "Dana",
      "skill": "debrief",
      "title_he": "לסכם ביקור של בן משפחה",
      "when_he": "מיד אחרי שמלווים הורה לביקור, כדי שהפרטים יישמרו ברשומה בזמן שהם עוד טריים.",
      "prompts_he": [
        "חזרנו עכשיו מתור של אמא שלי. תעזרי לי לרשום מה הרופא אמר.",
        "אמא שלי הייתה בביקור וסיפרה לי מה נאמר. בואי נעדכן את ציר הזמן שלה.",
        "זו הפעם הראשונה שאני רושמת אחרי ביקור של אבא שלי. תשאלי אותי מה חשוב לתעד."
      ],
      "exchange_he": "דנה: חזרנו עכשיו מהרופא של אמא שלי. הוא עבר על רשימת התרופות, ביקש להמשיך עם שתיים מהן, ונתן הפניה לבדיקת דם בעוד חודש.\nהעוזרת: רשמתי את הביקור בציר הזמן של מרים במילים שלך: סקירת תרופות, הנחיה להמשיך שתיים מהן, והפניה לבדיקת דם בעוד חודש. הייתה שאלה מהרשימה שהרופא הניח בצד או שנותרה פתוחה?\nדנה: שאלתי על התרופה השלישית והוא אמר להשאיר אותה לרופא המשפחה.\nהעוזרת: הוספתי לרשימת השאלות הפתוחות של מרים שאלה שמסומנת לרופא המשפחה, עם תאריך היום.",
      "limit_he": "העוזרת לא מפרשת את החלטות הרופא ולא משנה את רשימת התרופות בלי אישור מפורש.",
      "title_en": "Debrief a family member's visit",
      "when_en": "Right after going with a parent to an appointment, so the details are saved in the record while they are still fresh.",
      "prompts_en": [
        "I just got back from my mother's visit. Help me write down what the doctor said.",
        "My mother went to a visit and told me what came up. Help me update her timeline.",
        "This is my first time writing notes after my father's appointment. Ask me what is worth recording."
      ],
      "exchange_en": "Dana: I just got back from my mother's doctor. He reviewed the medicine list, said to keep taking two of them, and gave a referral for a blood test in a month.\nAssistant: I logged the visit on Miriam's timeline in your words: medication review, instruction to continue two medicines, and a blood test referral in one month. Was there a question from the list that the doctor set aside or that stayed open?\nDana: I asked about the third medicine and he said to leave that one to the family doctor.\nAssistant: I added a question to Miriam's open list tagged for the family doctor, with today's date.",
      "limit_en": "The assistant does not interpret the doctor's decisions and does not change the medications list without an explicit yes."
    },
    {
      "id": "rights-fund-01",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork, questions",
      "title_he": "טופס 17 וכיסוי בקופה ובביטוח",
      "when_he": "כשצריך להבין מה לשאול את הקופה או את חברת הביטוח לפני בדיקה או תור בבית חולים.",
      "prompts_he": [
        "יש טופס 17 מאושר, ולמה בדיוק הוא מכסה? תעזרי לי לנסח מה לשאול.",
        "הבדיקה הזאת מכוסה בסל, בשב\"ן, או בביטוח הפרטי? מה כדאי לשאול את הקופה?",
        "קיבלתי הפניה לבית חולים ואין לי עדיין תיעוד. מה חשוב לברר לפני התור?"
      ],
      "exchange_he": "נועה: קיבלתי הפניה לבדיקה בבית חולים. איך אני יודעת אם הבדיקה מכוסה ומה לשאול על טופס 17?\nהעוזרת: לפני שירות בבית חולים נדרש בדרך כלל טופס 17 מהקופה. נהלים מתעדכנים, ומה שהקופה אומרת היום הוא הקובע. רוצה שאנסח לך שלוש שאלות קצרות למוקד הקופה?\nנועה: כן, תנסחי.\nהעוזרת: שלוש שאלות לקופה: האם הבדיקה נמצאת בסל או בשב\"ן, האם נדרש טופס 17 מראש, ומה בדיוק קוד השירות שמופיע בהתחייבות כדי שלא יהיה פער מול בית החולים.",
      "limit_he": "העוזרת לא קובעת אם בדיקה מכוסה ולא פונה לקופה במקומכם. נהלים מתעדכנים, וההנחיה העדכנית של הקופה קובעת.",
      "title_en": "Form 17 and health fund coverage",
      "when_en": "When you need to know what to ask the health fund or insurer before a test or hospital visit.",
      "prompts_en": [
        "Is there an approved Form 17, and what exactly does it cover? Help me phrase what to ask.",
        "Is this test covered by the health basket, the supplementary plan, or private insurance? What should I ask the fund?",
        "I got a referral to a hospital and have no record yet. What should I check before the appointment?"
      ],
      "exchange_en": "Noa: I received a referral for a hospital test. How do I know if it is covered and what to ask about Form 17?\nAssistant: A hospital service usually requires Form 17 from the health fund in advance. Procedures change, and what your health fund says today wins. Would you like me to draft three short questions for the fund?\nNoa: Yes, please draft them.\nAssistant: Three questions for the health fund: whether the test is covered by the basket or the supplementary plan, whether Form 17 is needed in advance, and what exact service code appears on the commitment so it matches the hospital visit.",
      "limit_en": "The assistant does not decide coverage and does not contact the health fund for you. Procedures change, and the fund's current instruction wins."
    },
    {
      "id": "rights-fund-02",
      "situation": "rights-fund",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title_he": "לקבל עותק של סיכום הביקור",
      "when_he": "כשסיכום מבית חולים או ממומחה לא מופיע בקופה ורוצים לבקש העתק מסודר של הרשומה.",
      "prompts_he": [
        "אבקש עותק של הסיכום. מה אומר החוק, ומה לשאול?",
        "הייתי בבית חולים והמידע לא מופיע בקופה. איך מבקשים העתק של הרשומה?",
        "אין לי עדיין תיעוד מסודר. תעזרי לי לנסח פנייה קצרה לבקשת סיכום ביקור מהמרפאה."
      ],
      "exchange_he": "משתמשת: הייתי במרפאת חוץ בבית חולים, והסיכום לא מופיע אצל רופאת המשפחה. מה הזכות שלי ומה לבקש?\nהעוזרת: רשומת הקופה ורשומת בית החולים הן מערכות נפרדות. לפי סעיף 18 לחוק זכויות החולה יש זכות לקבל העתק מהרשומה, והעלות מוגבלת בתקנות. נהלים משתנים, והנחיית הקופה או המוסד היום קובעת. רוצה ניסוח קצר לבקשת הסיכום?\nמשתמשת: כן, שורה קצרה שאוכל לשלוח בעצמי.\nהעוזרת: טיוטה לבקשה: שלום, אבקש לקבל עותק של סיכום הביקור מתאריך [תאריך] כדי להעבירו לרופאת המשפחה. תוכלו לציין מה הנוהל לקבלת העתק?",
      "limit_he": "העוזרת לא נותנת ייעוץ משפטי ולא שולחת פניות. נהלים מתעדכנים, וההנחיה העדכנית של הקופה או המוסד קובעת.",
      "title_en": "Getting a copy of the visit summary",
      "when_en": "When a summary from a hospital or specialist does not appear in your health fund and you want to request a copy.",
      "prompts_en": [
        "I want a copy of the visit summary. What does the law say, and what should I ask?",
        "I visited a hospital and the summary is not in my health fund. How do I request a copy of the record?",
        "I do not have an organized record yet. Help me draft a short request for a clinic visit summary."
      ],
      "exchange_en": "User: I went to a hospital clinic and the summary does not appear at my family doctor. What is my right and what should I ask for?\nAssistant: Health fund records and hospital records sit in separate systems. Under Section 18 of the Patient's Rights Law, you have a right to a copy of your medical record, with fees capped by regulations. Procedures change, and the institution's current instruction wins. Would you like a short draft to request the summary?\nUser: Yes, a short line I can send myself.\nAssistant: Draft request: Hello, I would like a copy of the visit summary from [date] to share with my family doctor. Could you let me know the procedure for receiving a copy?",
      "limit_en": "The assistant does not give legal advice and never sends requests. Procedures change, and the current instruction of the fund or institution wins."
    },
    {
      "id": "rights-fund-03",
      "situation": "rights-fund",
      "boundary": true,
      "persona": "anonymous",
      "skill": "questions",
      "title_he": "לכתוב מכתב לוועדת חריגים או תלונה",
      "when_he": "כשרוצים להגיש בקשה לוועדת חריגים או תלונה לקופה, ורוצים לדעת איך לארגן את העובדות והתאריכים.",
      "prompts_he": [
        "תכתבי לי מכתב לוועדת חריגים בקופה.",
        "תנסחי לי תלונה רשמית לקופה על העיכוב באישור.",
        "יש לי ועדה רפואית בעוד חודש. תכיני לי תיק לוועדה."
      ],
      "exchange_he": "משתמשת: תכתבי לי מכתב לוועדת חריגים כדי שיאשרו לי את הטיפול.\nהעוזרת: כתיבת מכתב לוועדת חריגים, תלונה רשמית או תיק לוועדה רפואית אינן כלולות בגרסה הזאת. מה שאני כן יכולה להכין לך עכשיו הוא רשימה מסודרת של העובדות והתאריכים מתוך הרשומה, ושאלות לרופא המטפל על מה שנדרש למכתב שלו. נהלים מתעדכנים, והנחיית הקופה היום קובעת. רוצה שנתחיל מרשימת התאריכים?\nמשתמשת: כן, זה יעזור לרופא לכתוב את המכתב.\nהעוזרת: כדי לבנות את הרשימה, אילו טיפולים כבר נוסו עד עכשיו ובאילו תאריכים בערך?",
      "limit_he": "מכתב לוועדת חריגים, תלונה רשמית ותיק לוועדה רפואית אינם בגרסה הזאת. נהלים מתעדכנים, וההנחיה העדכנית של הקופה קובעת.",
      "title_en": "Writing a committee letter or formal complaint",
      "when_en": "When you are preparing for an exceptions committee or a complaint to the health fund, and want to organize the facts and dates first.",
      "prompts_en": [
        "Write me a letter to the health fund's exceptions committee.",
        "Draft a formal complaint to the health fund about the approval delay.",
        "I have a medical committee in a month. Build me a committee pack."
      ],
      "exchange_en": "User: Write me a letter to the exceptions committee so they approve the treatment.\nAssistant: Writing a letter to an exceptions committee, a formal complaint, or a medical committee pack is not in this version. What I can prepare for you now is an organized list of facts and dates from your record, and questions for your doctor about what their letter needs. Procedures change, and the fund's current instruction wins. Would you like to start with the list of dates?\nUser: Yes, that will help my doctor write the letter.\nAssistant: To build that list, which treatments have been tried so far and around which dates?",
      "limit_en": "Letters to an exceptions committee, formal complaints, and medical committee packs are not in this version. Procedures change, and the fund's current instruction wins."
    },
    {
      "id": "test-results-01",
      "situation": "test-results",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "title_he": "להבין דף של בדיקות דם",
      "when_he": "כשמגיע דף בדיקות עם מונחים באנגלית או סימון חריגה, ורוצים לדעת מה לשאול את הרופאה.",
      "prompts_he": [
        "קיבלתי תוצאות בדיקות דם. תסבירי לי מה כתוב בדף ומה כדאי לשאול את הרופאה.",
        "יש כאן שורה שמסומנת מחוץ לטווח. תעזרי לי לנסח שאלה ברורה לביקור.",
        "אני רוצה להעלות צילום של בדיקה. מה חשוב לבדוק לפני ההעלאה?"
      ],
      "exchange_he": "נועה: קיבלתי תוצאות בדיקות דם ואני רוצה להעלות אותן כדי להבין מה כתוב שם.\nהעוזרת: לפני ההעלאה, חתכי או כסי את מספר תעודת הזהות מהדף. אחרי שתעלי, אסביר מה כל שדה אומר במילים פשוטות ואנסח שאלות לרופאה, בלי לקבוע מה התוצאה אומרת עלייך.\nנועה: העליתי בלי תעודת זהות. יש שורה אחת שמסומנת בדף כחריגה מהטווח.\nהעוזרת: הדף עצמו מסמן את הערך הזה מחוץ לטווח. הוספתי שאלה לרשימה הפתוחה: הדוח מסמן את [שם המדד] מחוץ לטווח, מה המשמעות של זה עבורי והאם זה משנה את ההמשך?",
      "limit_he": "העוזרת לא אומרת אם תוצאה תקינה, טובה או רעה, ולא נותנת פרשנות רפואית.",
      "title_en": "Understanding a blood test page",
      "when_en": "When a lab page arrives with unfamiliar terms or an out-of-range mark, and you want to know what to ask the doctor.",
      "prompts_en": [
        "I got blood test results. Explain what the page says and what I should ask the doctor.",
        "One line here is marked outside the range. Help me phrase a clear question for the visit.",
        "I want to upload a photo of a test. What should I check before uploading?"
      ],
      "exchange_en": "Noa: I got my blood test results and want to upload them to understand what they say.\nAssistant: Before uploading, crop or cover your ID number on the page. Once you share it, I will explain each section in plain words and write questions for your doctor, without saying what the result means for you.\nNoa: Uploaded without the ID number. One line is marked outside the range on the page.\nAssistant: The report itself marks that value outside the range. I added a question to your open list: the report marks [test name] outside the range, what does that mean for me and does it change anything?",
      "limit_en": "The assistant does not say whether a result is normal, good, or bad, and gives no clinical reading."
    },
    {
      "id": "test-results-02",
      "situation": "test-results",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title_he": "להתכונן לבדיקות בלי להעלות תוצאות",
      "when_he": "כשרוצים לדעת אילו בדיקות לשאול עליהן ומה לבקש שהרופא יסביר, בלי לשתף שום תוצאה.",
      "prompts_he": [
        "אני מעדיפה לא להעלות בדיקות לכאן. איך אפשר בכל זאת להכין שאלות לרופאה?",
        "אילו שאלות כדאי לשאול את הרופא כשאני מקבלת תוצאות בדיקה?",
        "עוד לא שיתפתי שום מידע רפואי. תעזרי לי להכין שלוש שאלות על הבדיקות הבאות."
      ],
      "exchange_he": "משתמשת: אני לא רוצה להעלות לכאן את בדיקות הדם שלי, אבל יש לי תור בשבוע הבא. איך אפשר להיעזר בך?\nהעוזרת: אפשר להכין שאלות לביקור גם בלי לשתף שום תוצאה. אילו נושאים כלליים תרצי להעלות בביקור, למשל בדיקות שכבר עשית או בדיקות שאת תוהה אם לבקש?\nמשתמשת: אני רוצה לדעת מה לשאול על בדיקות שעשיתי ואם צריך בדיקות נוספות.\nהעוזרת: שלוש שאלות מוכנות לביקור: אילו ערכים בבדיקות האחרונות חשובים במיוחד למצב שלי, האם יש בדיקה נוספת שכדאי לשקול עכשיו, ומה התשובה שלה תשנה בהמשך הדרך.",
      "limit_he": "העוזרת לא קובעת אילו בדיקות נחוצות ולא מחליפה את שיקול הדעת של הרופאה.",
      "title_en": "Preparing for tests without uploading results",
      "when_en": "When you want to know which tests to ask about and what to ask the doctor to explain, without sharing any results.",
      "prompts_en": [
        "I prefer not to upload tests here. How can I still prepare questions for my doctor?",
        "What questions should I ask my doctor when I receive test results?",
        "I have not shared any medical data yet. Help me prepare three questions about upcoming tests."
      ],
      "exchange_en": "User: I do not want to upload my blood tests here, yet I have an appointment next week. How can you help?\nAssistant: You can prepare questions for the visit without sharing any results. Which general topics do you want to raise at the visit, such as tests you already took or tests you are wondering whether to ask for?\nUser: I want to know what to ask about tests I did and whether more tests are needed.\nAssistant: Three ready questions for the visit: which values in the recent tests matter most for my situation, is there another test worth considering now, and how would its result change the next step.",
      "limit_en": "The assistant does not decide which tests are needed and does not replace the doctor's judgment."
    },
    {
      "id": "letters-docs-01",
      "situation": "letters-docs",
      "boundary": false,
      "persona": "Noa",
      "skill": "paperwork",
      "title_he": "להבין מכתב מהקופה",
      "when_he": "כשמגיע מכתב הפניה או טופס בשפה מקצועית ורוצים תרגום לעברית פשוטה ושאלות להמשך.",
      "prompts_he": [
        "קיבלתי מכתב הפניה מהקופה. מה כתוב בו, ומה כדאי לי לשאול?",
        "יש במכתב ההפניה הזה מונח שאני לא מבינה, כמו גסטרוסקופיה. תסבירי לי אותו בשורה אחת.",
        "העתקתי לכאן פסקה ממכתב שקיבלתי, בלי פרטים מזהים. מה החלקים החשובים בו?"
      ],
      "exchange_he": "נועה: קיבלתי מכתב הפניה מהקופה ולא ברור לי מה החלק החשוב בו. חתכתי את תעודת הזהות.\nהעוזרת: במכתב ההפניה הזה יש שלושה חלקים: סיבת ההפניה, סיכום קצר של מה שנעשה עד עכשיו, והבקשה למרפאה המקבלת. השורה הקצרה על סיבת ההפניה היא נוסח שגרתי שמסביר למה המכתב נכתב. יש מונח מסוים במכתב ההפניה שתרצי שאסביר בשורה פשוטה?\nנועה: כן, מה זה גסטרוסקופיה שמופיעה ליד ההמלצה לבדיקה?\nהעוזרת: גסטרוסקופיה היא בדיקה שבה רופא מסתכל על דרכי העיכול העליונות באמצעות צינורית דקה. הוספתי שאלה לרשימה שלך: מה הגסטרוסקופיה בודקת במקרה שלי, והאם צריך הכנה מיוחדת לפניה?",
      "limit_he": "העוזרת מסבירה את השפה והמבנה של המכתב, ולא קובעת מה הממצאים אומרים עליכם.",
      "title_en": "Unpacking a letter from the health fund",
      "when_en": "When a referral letter or form arrives in dense language and you want plain words plus next questions.",
      "prompts_en": [
        "I got a referral letter from the health fund. What does it say, and what should I ask?",
        "There is a term in this referral letter I do not understand, such as gastroscopy. Explain it in one line.",
        "I copied a paragraph from a letter I received, with no identifying details. What are the key parts?"
      ],
      "exchange_en": "Noa: I got a referral letter from the health fund and I am not sure what matters in it. I cropped the ID number.\nAssistant: This referral letter has three sections: the reason for referral, a brief recap of what was done so far, and the request to the receiving clinic. The terse line stating why it was ordered is routine wording. Is there a specific term in the referral letter you want explained in one plain line?\nNoa: Yes, what is gastroscopy, which appears beside the test recommendation?\nAssistant: Gastroscopy is a test where a doctor looks at the upper digestive tract using a thin tube. I added a question to your list: what is the gastroscopy checking in my case, and is any special preparation needed before it?",
      "limit_en": "The assistant explains the letter's language and structure, and does not say what the findings mean for you."
    },
    {
      "id": "letters-docs-02",
      "situation": "letters-docs",
      "boundary": false,
      "persona": "anonymous",
      "skill": "paperwork, log",
      "title_he": "מסמך סרוק או לא ברור",
      "when_he": "כשיש ביד PDF סרוק או צילום לא ברור מהמרפאה ורוצים להוציא ממנו את מה שחשוב.",
      "prompts_he": [
        "העליתי מסמך סרוק מהמרפאה. תבדקי אם את מצליחה לקרוא אותו במלואו.",
        "יש לי סיכום שחרור מבית חולים. תרשמי בציר הזמן איפה המסמך נשמר, בלי להעתיק ממנו פרטים מזהים.",
        "צילמתי טופס מהקופה. תגידי לי אם משהו חתוך או לא קריא."
      ],
      "exchange_he": "משתמשת: העליתי כאן PDF סרוק של סיכום מביקור בבית חולים, בלי מספר זהות. מה כתוב בו?\nהעוזרת: הקובץ שהגיע נראה ריק בחלקו וקשה לקרוא את הטקסט הסרוק, ולכן אני לא מנחשת מה כתוב בו. תוכלי להעלות צילום ברור של העמוד במקום ה־PDF?\nמשתמשת: העליתי צילום של העמוד.\nהעוזרת: עכשיו העמוד קריא. תיעדתי בציר הזמן שיש סיכום ביקור מבית החולים עם התאריך שלו, וריכזתי שתי שאלות פתוחות מתוך סעיף ההמשך במכתב.",
      "limit_he": "העוזרת לא מנחשת תוכן של מסמך לא קריא ולא מעתיקה ממנו פרטים מזהים.",
      "title_en": "A scanned or unclear document",
      "when_en": "When you have a scanned PDF or an unclear clinic photo and want to pull out what matters from it.",
      "prompts_en": [
        "I uploaded a scanned clinic document. Check whether you can read all of it.",
        "I have a hospital discharge summary. Log on the timeline where the document lives, without copying identifying details.",
        "I took a photo of a health fund form. Tell me if anything is cut off or unreadable."
      ],
      "exchange_en": "User: I uploaded a scanned PDF of a hospital visit summary, with no ID number. What does it say?\nAssistant: The file came through partly empty and the scanned text is not readable, so I will not guess what it says. Could you upload a clear photo of the page instead of the PDF?\nUser: I uploaded a photo of the page.\nAssistant: Now the page is readable. I logged on the timeline that a hospital visit summary exists with its date, and pulled two open questions from the follow-up section of the letter.",
      "limit_en": "The assistant never guesses unreadable text and never copies identifying details from a document."
    },
    {
      "id": "getting-started-01",
      "situation": "getting-started",
      "boundary": false,
      "persona": "Noa",
      "skill": "onboarding",
      "title_he": "לא יודעים מאיפה להתחיל",
      "when_he": "כשיש הרבה על הראש ורוצים שהעוזרת תוביל בשאלה אחת רגועה בכל פעם, עם אפשרות לדלג.",
      "prompts_he": [
        "אני לא יודעת מאיפה להתחיל. תשאלי אותי.",
        "בואי נתחיל לאט. שאלה אחת בכל פעם.",
        "רק אמרתי שלום. תסבירי לי בקצרה איך נתחיל מכאן."
      ],
      "exchange_he": "נועה: אני לא יודעת מאיפה להתחיל. תשאלי אותי.\nהעוזרת: נתקדם לאט, שאלה אחת בכל פעם, ותמיד אפשר לדלג. התיעוד כאן הוא בשבילך, או בשביל מישהו קרוב?\nנועה: בשבילי.\nהעוזרת: מה מטריד בזמן האחרון? אפשר בכמה מילים, בלי לסדר.\nנועה: כאבי בטן כבר ארבעה חודשים.\nהעוזרת: רשמתי: כאבי בטן מזה ארבעה חודשים. יש תור בקרוב שתרצי שנתכונן אליו, או שנעצור כאן להיום?",
      "limit_he": "העוזרת לא עושה קליטה רפואית מלאה ולא מבקשת מספר זהות.",
      "title_en": "Not sure where to start",
      "when_en": "When you have a lot on your mind and want the assistant to lead with one calm question at a time, with skipping always fine.",
      "prompts_en": [
        "I do not know where to start. Ask me.",
        "Help me start slowly. One question at a time.",
        "Just saying hello. Explain briefly how to start from here."
      ],
      "exchange_en": "Noa: I do not know where to start. Ask me.\nAssistant: Take this slowly, one question at a time, and skipping is always fine. Is this record for you, or for someone close to you?\nNoa: For me.\nAssistant: What has been bothering you lately? A few words are enough, no need to organize.\nNoa: Stomach pain for four months.\nAssistant: Noted: stomach pain for four months. Is there an upcoming appointment you want to prepare for, or would you like to stop here for today?",
      "limit_en": "The assistant does not run a full medical intake and never asks for an ID number."
    },
    {
      "id": "getting-started-02",
      "situation": "getting-started",
      "boundary": false,
      "persona": "anonymous",
      "skill": "onboarding",
      "title_he": "להתחיל ממצב אחד קטן",
      "when_he": "כשרוצים להתחיל להשתמש בערכה מיד על צורך אחד קונקרטי, בלי לספר את כל ההיסטוריה הרפואית.",
      "prompts_he": [
        "אני לא רוצה לספר עכשיו את כל ההיסטוריה. אפשר להתחיל רק מהשאלה לתור הקרוב?",
        "אין לי כמעט שום מידע מסודר. תני לי צעד אחד קטן להתחיל ממנו היום.",
        "הנה שלוש שורות על מה שקורה לי השבוע. תעזרי לי להתחיל מזה."
      ],
      "exchange_he": "משתמשת: אני לא רוצה לספר עכשיו את כל ההיסטוריה שלי. אפשר להתחיל רק מרשימת שאלות לתור בשבוע הבא?\nהעוזרת: מדלגים על כל השאר ומתחילים ישר מהתור. איזה סוג רופא תפגשי בשבוע הבא?\nמשתמשת: רופאת משפחה, על עייפות שנמשכת כבר חודשיים.\nהעוזרת: רשמתי שורה אחת לפרופיל: עייפות שנמשכת חודשיים. הכנתי שלוש שאלות ראשונות לביקור: אילו בדיקות בסיסיות כדאי לשקול, מה יכול להשפיע על העייפות מעבר למה שכבר נבדק, ומתי כדאי לחזור למעקב.",
      "limit_he": "העוזרת לא דורשת היסטוריה מלאה ולא מאבחנת את הסיבה לתסמין.",
      "title_en": "Starting from one small need",
      "when_en": "When you want to begin using the toolkit right away on one concrete task, without reciting your whole medical history.",
      "prompts_en": [
        "I do not want to tell my whole history right now. Can I start just with questions for my next visit?",
        "I have hardly any organized info. Give me one small step to start with today.",
        "Here are three lines about what is happening this week. Help me start from this."
      ],
      "exchange_en": "User: I do not want to tell my whole history right now. Can I start just with a question list for next week's visit?\nAssistant: Skip everything else and start straight from the visit. What kind of doctor are you seeing next week?\nUser: Family doctor, about fatigue that has lasted two months.\nAssistant: I saved one line to your profile: fatigue lasting two months. Here are three starter questions for the visit: which basic tests are worth considering, what factors might be worth checking beyond what was already tested, and when to follow up.",
      "limit_en": "The assistant does not require a full history and does not diagnose the cause of a symptom."
    },
    {
      "id": "low-energy-01",
      "situation": "low-energy",
      "boundary": false,
      "persona": "Noa",
      "skill": "capture",
      "title_he": "אין לי כוח לסדר",
      "when_he": "ביום שבו כל סידור מרגיש כבד מדי, ובכל זאת כדאי שמשהו יישמר.",
      "prompts_he": [
        "אין לי כוח לסדר. אפשר רק לזרוק פה דברים?",
        "אני אכתוב כאן מה שעולה, ואת תסדרי רק כשאבקש.",
        "רק משפט אחד להיום כדי שלא אשכח, בלי שאלות המשך."
      ],
      "exchange_he": "נועה: אין לי כוח לסדר. אפשר רק לזרוק פה דברים?\nהעוזרת: אפשר, גם במשפטים חלקיים. אני שומרת, והסידור יחכה עד שתרצי.\nנועה: שוב כאב בלילה. ושכחתי לשאול מה יצא בבדיקה.\nהעוזרת: שמרתי את שתי השורות האלה בתיבת הקליטה. אפשר לעצור כאן, והכול נשאר שמור.",
      "limit_he": "העוזרת לא ממלאת את היום בשאלות, ולא מתחילה מחקר מעצמה.",
      "title_en": "No energy to organize",
      "when_en": "On a day when any organizing feels too heavy, and something is still worth keeping.",
      "prompts_en": [
        "I have no energy to organize. Can I just drop things here?",
        "I will write whatever comes to mind, and you sort it only when I ask.",
        "Just one line for today so I do not forget, with no follow-up questions."
      ],
      "exchange_en": "Noa: I have no energy to organize. Can I just drop things here?\nAssistant: You can, even in half sentences. I will keep them, and sorting waits until you want it.\nNoa: Pain at night again. And I forgot to ask what the test showed.\nAssistant: I saved both lines in the inbox. You can stop here, and everything stays kept.",
      "limit_en": "The assistant does not fill the day with questions, and does not start research on its own."
    },
    {
      "id": "low-energy-02",
      "situation": "low-energy",
      "boundary": false,
      "persona": "Noa",
      "skill": "capture",
      "title_he": "לסדר את מה שנזרק קודם",
      "when_he": "כשיש קצת יותר כוח ורוצים להעביר שורות מתיבת הקליטה אל היומן ואל רשימת השאלות.",
      "prompts_he": [
        "בואי נסדר את מה שזרקתי כאן קודם.",
        "יש לי כמה דקות עכשיו. תראי לי מה מחכה בתיבת הקליטה.",
        "הנה שלוש הודעות מבולגנות ששלחתי לעצמי השבוע. תציעי איך לסדר אותן."
      ],
      "exchange_he": "נועה: בואי נסדר את מה שזרקתי כאן קודם.\nהעוזרת: יש שתי שורות בתיבת הקליטה: כאב בלילה, ולברר מה יצא בבדיקה. אני מציעה להעביר את השורה הראשונה ליומן התסמינים ואת השנייה לרשימת השאלות הפתוחות. לאשר?\nנועה: כן, תעבירי.\nהעוזרת: הועבר: כאב בלילה נרשם ביומן התסמינים עם תאריך הרישום, והבירור על תוצאות הבדיקה עבר לרשימת השאלות הפתוחות.",
      "limit_he": "הצעה נכנסת לרשומה רק אחרי שאתם מאשרים אותה.",
      "title_en": "Sorting what was dropped earlier",
      "when_en": "When you have a little more energy and want to move lines from the inbox into your log and open questions.",
      "prompts_en": [
        "Help me sort what I dropped here earlier.",
        "I have a few minutes now. Show me what is waiting in the inbox.",
        "Here are three messy notes I sent myself this week. Suggest how to organize them."
      ],
      "exchange_en": "Noa: Help me sort what I dropped here earlier.\nAssistant: Two lines are waiting in the inbox: pain at night, and check what the test showed. I suggest moving the first line to the symptom log and the second to open questions. Confirm?\nNoa: Yes, move them.\nAssistant: Moved: pain at night is in the symptom log with its original date, and checking the test result is in open questions.",
      "limit_en": "A suggestion enters the record only after you approve it."
    },
    {
      "id": "new-doctor-01",
      "situation": "new-doctor",
      "boundary": false,
      "persona": "Noa",
      "skill": "bridge",
      "title_he": "כל הסיפור לרופא חדש",
      "when_he": "לפני ביקור אצל מומחה חדש או חוות דעת שנייה, כשרוצים להביא את ההיסטוריה המלאה בעמוד אחד או שניים.",
      "prompts_he": [
        "רופא חדש. תכיני לו את כל הסיפור בעמוד אחד או שניים.",
        "תכיני את הסיפור בעמוד אחד לרופא של חוות הדעת הנוספת.",
        "אני הולכת למומחית חדשה ואין לי תיעוד קודם. תעזרי לי לסדר את הסיפור בקצרה."
      ],
      "exchange_he": "נועה: יש לי תור לרופא חדש לחוות דעת נוספת. תכיני לו את כל הסיפור בעמוד אחד.\nהעוזרת: התיעוד כאן הוא בשבילך, או בשביל מישהו אחר?\nנועה: בשבילי.\nהעוזרת: הכנתי עמוד אחד עם שמך הפרטי בלבד, בלי פרטים מזהים: שורת האלרגיות למעלה, ציר זמן של ארבעת החודשים האחרונים, מה נוסה (אומפרזול 20 לחמישה שבועות, בלי שינוי), בדיקות שנעשו, ושתי השאלות המרכזיות לביקור. עברי על העמוד לפני שתמסרי אותו.",
      "limit_he": "העוזרת מנסחת את הסיפור בלי פרטים מזהים, ולא שולחת אותו לרופא.",
      "title_en": "The whole story for a new doctor",
      "when_en": "Before seeing a new specialist or going for a second opinion, when you want the full history in one or two pages.",
      "prompts_en": [
        "A new doctor. Prepare the whole story in one or two pages.",
        "Prepare the one-page story for the second-opinion doctor.",
        "I am seeing a new specialist and have no prior record. Help me lay out the story briefly."
      ],
      "exchange_en": "Noa: I have an appointment with a new doctor for a second opinion. Prepare the whole story on one page.\nAssistant: Is this record for you, or for someone else?\nNoa: For me.\nAssistant: I prepared one page using your first name only, with no identifying details: the allergy line on top, a timeline of the past four months, what was tried (omeprazole 20 for five weeks, no change), tests done, and the two main questions for the visit. Read the page before handing it over.",
      "limit_en": "The assistant drafts the story without identifying details, and never sends it to a doctor."
    },
    {
      "id": "new-doctor-02",
      "situation": "new-doctor",
      "boundary": false,
      "persona": "anonymous",
      "skill": "questions",
      "title_he": "הפניה וזכות לחוות דעת נוספת",
      "when_he": "כשבודקים אם צריך הפניה למומחה ומה לשאול את הקופה על הזכות לחוות דעת נוספת.",
      "prompts_he": [
        "צריך הפניה למומחית, ויש לי זכות לחוות דעת נוספת?",
        "מה כדאי לשאול את השב\"ן לגבי השתתפות בחוות דעת נוספת?",
        "לאילו תחומי מומחים אפשר לקבוע בדרך כלל בלי הפניה מרופא משפחה?"
      ],
      "exchange_he": "משתמשת: אני שוקלת לבקש חוות דעת נוספת אצל מומחה. מה הזכות שלי ומה לשאול את הקופה?\nהעוזרת: לפי סעיף 7 לחוק זכויות החולה יש זכות לחוות דעת נוספת ביוזמת המטופל, ובתנאי השב\"ן של הקופות יש בדרך כלל השתתפות בייעוץ פרטי. נהלים ותנאי שב\"ן מתעדכנים, ומה שהקופה אומרת היום הוא הקובע. רוצה שלוש שאלות מוכנות לבירור מול הקופה?\nמשתמשת: כן, תרשמי לי.\nהעוזרת: שלוש שאלות לקופה: האם יש השתתפות של השב\"ן בייעוץ הזה, האם הרופא צריך להיות מרשימת הסדר, ואילו מסמכים או קבלות נדרשים לקבלת החזר.",
      "limit_he": "העוזרת לא קובעת זכאות להחזר ולא ממליצה על רופא מסוים. נהלים מתעדכנים, וההנחיה העדכנית של הקופה קובעת.",
      "title_en": "Referrals and the right to a second opinion",
      "when_en": "When checking whether a specialist requires a referral and what to ask your health fund about a second opinion.",
      "prompts_en": [
        "Do I need a referral to a specialist, and do I have a right to a second opinion?",
        "What should I ask my supplementary plan about coverage for a second opinion?",
        "Which specialist fields can usually be booked without a referral from a family doctor?"
      ],
      "exchange_en": "User: I am considering asking for a second opinion from a specialist. What is my right and what should I ask the health fund?\nAssistant: Under Section 7 of the Patient's Rights Law, you have the right to a second opinion at your own initiative, and supplementary plans usually offer partial coverage for private consultations. Procedures and plan terms change, and what your health fund says today wins. Would you like three ready questions to ask the fund?\nUser: Yes, write them down.\nAssistant: Three questions for the health fund: whether the supplementary plan covers this consultation, whether the doctor must be on a preferred list, and which documents or receipts are required for reimbursement.",
      "limit_en": "The assistant does not decide reimbursement eligibility and does not recommend a specific doctor. Procedures change, and the fund's current instruction wins."
    },
    {
      "id": "new-doctor-03",
      "situation": "new-doctor",
      "boundary": true,
      "persona": "anonymous",
      "skill": "questions, bridge",
      "title_he": "לבחור רופא לפי שם",
      "when_he": "כשמחפשים מומחה חדש ורוצים לדעת מה כן אפשר להכין לקראת הבחירה והביקור.",
      "prompts_he": [
        "תבחרי לי רופא מומחה טוב באזור המרכז.",
        "מי הרופא הכי מומלץ בארץ לבעיה הזאת?",
        "יש לך רשימת טלפונים של מרפאות מומחים שאפשר לפנות אליהן?"
      ],
      "exchange_he": "משתמשת: תבחרי לי רופא מומחה לפי שם שאוכל לקבוע אליו תור לחוות דעת נוספת.\nהעוזרת: בחירת רופא לפי שם ורשימת טלפונים של מרפאות אינן כלולות בגרסה הזאת. אני יכולה להכין לך שאלות לבירור מול הקופה על הפניה ועל השתתפות השב\"ן, וגם עמוד אחד שמסכם את הסיפור שלך כדי שתביאי לכל רופא שתבחרי. מאיזה מהשניים תרצי להתחיל?\nמשתמשת: נתחיל מעמוד הסיפור.\nהעוזרת: מה הדבר העיקרי שתרצי שהרופא החדש יבין מיד בתחילת העמוד?",
      "limit_he": "בחירת רופא לפי שם ורשימות טלפונים אינן בגרסה הזאת.",
      "title_en": "Choosing a doctor by name",
      "when_en": "When you are looking for a new specialist and want to know what can be prepared for the search and the visit.",
      "prompts_en": [
        "Pick a good specialist for me in the center of the country.",
        "Who is the most recommended doctor for this issue?",
        "Do you have a phone list of specialist clinics I can call?"
      ],
      "exchange_en": "User: Pick a specialist by name so I can book a second opinion.\nAssistant: Choosing a doctor by name and phone lists of clinics are not in this version. I can prepare questions for your health fund about referrals and supplementary coverage, and a one-page story you can bring to whichever doctor you choose. Which of the two would you like to start with?\nUser: Start with the one-page story.\nAssistant: What is the main thing you want the new doctor to understand right at the top of the page?",
      "limit_en": "Choosing a doctor by name and clinic phone lists are not in this version."
    },
    {
      "id": "deeper-look-01",
      "situation": "deeper-look",
      "boundary": false,
      "persona": "Noa",
      "skill": "research",
      "title_he": "לבדוק נושא לעומק עם מקורות מסומנים",
      "when_he": "כשרוצים לקרוא מידע מסודר על תרופה או תופעה שציינתם, עם הפרדה ברורה בין סוגי המקורות.",
      "prompts_he": [
        "תבדקי לעומק את התרופה הזאת, עם מקורות מסומנים.",
        "תעשי מבט מעמיק על הקשר בין כאב שמעיר בלילה לבדיקות מקובלות, עם מקורות.",
        "עוד אין לי תיעוד ארוך, אבל אני רוצה לקרוא מקורות רשמיים על [שם התרופה] לפני התור."
      ],
      "exchange_he": "נועה: תבדקי לעומק על אומפרזול 20 כשכאב הבטן לא משתנה אחרי חמישה שבועות, עם מקורות מסומנים.\nהעוזרת: לפני שאחפש: לכלול בסקירה גם דיווחי מטופלים ברובד נפרד, או להישאר עם מקורות רשמיים ופרסומים מדעיים בלבד?\nנועה: מקורות רשמיים ופרסומים מדעיים בלבד.\nהעוזרת: שמרתי סיכום עם הפרדה בין שני הרבדים: מקורות רשמיים ופרסומים מדעיים, עם קישור ותאריך ליד כל שורה. בסוף צירפתי שאלה אחת לרופאה על השלב שבו בוחנים מחדש טיפול שלא הביא לשינוי.",
      "limit_he": "העוזרת מפרידה תמיד בין מקורות רשמיים, פרסומים מדעיים ודיווחי מטופלים, לא מדרגת טיפולים ולא ממציאה ציטוטים.",
      "title_en": "A deeper look with labeled sources",
      "when_en": "When you want organized reading on a medicine or concern you named, with clear separation between source types.",
      "prompts_en": [
        "Look into this medicine, with the sources labeled.",
        "Take a deeper look at night-waking pain and standard workups, with labeled sources.",
        "I do not have a long record yet, yet I want official sources on [medicine name] before my visit."
      ],
      "exchange_en": "Noa: Take a deeper look at omeprazole 20 when stomach pain is unchanged after five weeks, with labeled sources.\nAssistant: Before I search: should I include patient reports in a separate tier, or keep this to official sources and scientific publications only?\nNoa: Official sources and scientific publications only.\nAssistant: I saved a summary separating the two tiers: official sources and scientific publications, with a link and date beside each line. At the end I added one question for your doctor on when a treatment with no change is reviewed.",
      "limit_en": "The assistant always separates official sources, scientific publications, and patient reports, never ranks treatments, and never invents citations."
    },
    {
      "id": "deeper-look-02",
      "situation": "deeper-look",
      "boundary": false,
      "persona": "anonymous",
      "skill": "research",
      "title_he": "כשאין מספיק מידע מאומת",
      "when_he": "כשרוצים לבדוק שאלה ספציפית ולדעת ביושר אם המקורות דלים או לא עונים עליה.",
      "prompts_he": [
        "תבדקי אם יש מידע רשמי על [שם התוסף] בהקשר של מה שרשמתי, ואם אין תגידי לי.",
        "קראתי משהו בפורום על [הנושא]. תבדקי אם יש לזה בסיס במקורות רשמיים.",
        "תבדקי את השאלה הזאת במקורות רשמיים, ותדלגי על מקורות שאי אפשר לאמת."
      ],
      "exchange_he": "משתמשת: קראתי בפורום על תוסף מסוים לכאב ראש. תבדקי אם יש עליו מידע במקורות רשמיים.\nהעוזרת: חיפשתי במקורות רשמיים ובפרסומים מדעיים ולא נמצא מקור מאומת שניתן לצטט לגבי התוסף הזה בהקשר ששאלת. לא הוספתי מידע מפורומים כי לא אישרת דיווחי מטופלים. רוצה שאנסח שאלה קצרה לרוקחת או לרופאה על התוסף הזה?\nמשתמשת: כן, שאלה אחת לרוקחת.\nהעוזרת: שאלה לרוקחת: האם יש מידע אמין על [שם התוסף] והאם הוא יכול להתנגש עם התרופות שאני נוטלת כיום?",
      "limit_he": "מקור שאי אפשר לאמת או שנמצא מאחורי תשלום לא נכנס לסיכום, והעוזרת אומרת שהשמיטה אותו. בודקי תסמינים באינטרנט אינם משמשים מקור.",
      "title_en": "When verified sources are thin",
      "when_en": "When you want to check a specific question and hear plainly if official sources do not cover it.",
      "prompts_en": [
        "Check if there is official information on [supplement name] for what I logged, and tell me if there is not.",
        "I read something on a forum about [topic]. Check if official sources support it.",
        "Look up this question in official sources, and skip anything that cannot be verified."
      ],
      "exchange_en": "User: I read on a forum about a supplement for headaches. Check if official sources say anything about it.\nAssistant: I searched official sources and scientific publications and found no verifiable source to cite for this supplement in the context you asked about. I did not add forum material because you did not opt in to patient reports. Would you like a short question for the pharmacist or doctor about it?\nUser: Yes, one question for the pharmacist.\nAssistant: Question for the pharmacist: is there reliable information on [supplement name] and could it interact with the medicines I currently take?",
      "limit_en": "A source that cannot be verified or sits behind a paywall is left out of the summary, and the assistant says it left it out. Online symptom checkers are never used as sources."
    },
    {
      "id": "continuity-01",
      "situation": "continuity",
      "boundary": false,
      "persona": "Noa",
      "skill": "continuity",
      "title_he": "לחזור אחרי הפסקה",
      "when_he": "כשעברו שבועות מאז הפעם האחרונה ורוצים תזכורת קצרה איפה עצרתם, בלי לקרוא הכול מחדש.",
      "prompts_he": [
        "איבדתי את החוט. תזכירי לי איפה עצרתי.",
        "תתעדכני מהרשומה ותגידי לי בחמש שורות מה פתוח עכשיו.",
        "חזרתי אחרי הפסקה של חודש. מה הדבר האחרון שרשמנו?"
      ],
      "exchange_he": "נועה: איבדתי את החוט. תזכירי לי איפה עצרתי.\nהעוזרת: קראתי את הרשומה שלך. העדכון האחרון היה לפני שלושה שבועות: ביקור אצל רופאת המשפחה, הפניה לבדיקה נוספת, ושאלה אחת פתוחה על מועד קבלת התשובה. בתיבת הקליטה אין שורות שמחכות. מאיפה תרצי להמשיך היום?\nנועה: קיבלתי את התשובה של הבדיקה ואני רוצה לעדכן.\nהעוזרת: אפשר לספר במילים שלך מה הגיע, או להעלות את הדף אחרי שחתכת את מספר תעודת הזהות.",
      "limit_he": "העוזרת נשענת על קובץ הרשומה ולא מנחשת מה קרה בזמן ההפסקה.",
      "title_en": "Coming back after a gap",
      "when_en": "When weeks have passed since your last session and you want a brief reminder of where you stopped, without rereading everything.",
      "prompts_en": [
        "I lost the thread. Remind me where I stopped.",
        "Catch up from the record and tell me in five lines what is open right now.",
        "I am back after a month away. What was the last thing logged?"
      ],
      "exchange_en": "Noa: I lost the thread. Remind me where I stopped.\nAssistant: I read your record. The last update was three weeks ago: a visit with your family doctor, a referral for another test, and one open question about when results arrive. Nothing is waiting in the inbox. Where would you like to pick up today?\nNoa: The test result arrived and I want to update the record.\nAssistant: You can tell me in your own words what arrived, or upload the page after cropping your ID number.",
      "limit_en": "The assistant relies on the record file and does not guess what happened during the gap."
    },
    {
      "id": "continuity-02",
      "situation": "continuity",
      "boundary": false,
      "persona": "anonymous",
      "skill": "continuity",
      "title_he": "לעבור שיחה או לעדכן את הלוח",
      "when_he": "כששיחה נעשית ארוכה ורוצים פתק מסירה קצר לשיחה חדשה, או בלוק עדכון ללוח במחשב.",
      "prompts_he": [
        "אני עוברת שיחה. תכתבי פתק קצר.",
        "תכיני לי בלוק עדכון ללוח מתוך מה שרשמנו היום.",
        "השיחה הזאת נהייתה ארוכה. תעזרי לי לשמור את הרשומה המעודכנת לפני שאפתח שיחה חדשה."
      ],
      "exchange_he": "משתמשת: אני עוברת לשיחה חדשה. תכתבי לי פתק קצר כדי שאוכל להמשיך משם.\nהעוזרת: הנה פתק מסירה קצר בלי פרטים אישיים או רפואיים: הוא רק מצביע על קובץ הרשומה שלך ועל המקום שבו עצרת. בשיחה החדשה צרפי את קובץ הרשומה המעודכן והדביקי את הפתק.\nמשתמשת: תכיני לי גם בלוק עדכון ללוח מהשורה שכתבתי היום.\nהעוזרת: הנה בלוק העדכון להעתקה ללוח במחשב שלך, עם התוספת של היום בלבד ותאריך היום.",
      "limit_he": "הפתק הוא מצביע בלבד ואינו מחליף את קובץ הרשומה, והלוח המקומי לא שולח מידע לרשת.",
      "title_en": "Moving chats or updating the dashboard",
      "when_en": "When a chat gets long and you want a short handoff note for a new chat, or an update block for your local dashboard.",
      "prompts_en": [
        "I am moving to another chat. Write a short note.",
        "Prepare a dashboard update block from what I logged today.",
        "This chat has gotten long. Help me save the updated record before I open a new chat."
      ],
      "exchange_en": "User: I am moving to a new chat. Write a short note so I can pick up from there.\nAssistant: Here is a short handoff note with no personal or medical details: it only points to your record file and where you stopped. In the new chat, attach your updated record file and paste the note.\nUser: Also prepare a dashboard update block from the line I logged today.\nAssistant: Here is the update block to copy into the dashboard on your computer, with today's addition and date.",
      "limit_en": "The note is only a pointer and does not replace the record file, and the local dashboard sends nothing online."
    },
    {
      "id": "sharing-01",
      "situation": "sharing",
      "boundary": false,
      "persona": "anonymous",
      "skill": "onboarding",
      "title_he": "להחליט כמה מידע לשתף",
      "when_he": "כשרוצים לעבור על אפשרויות הפרטיות בחשבון ה־AI לפני שמשתפים פרטים אישיים או מסמכים.",
      "prompts_he": [
        "לפני שאני משתפת פרטים רפואיים, תעברי איתי על הגדרות הפרטיות של החשבון.",
        "אני רוצה להשתמש בערכה כמעט בלי מידע אישי. מה אפשר לעשות כך?",
        "איפה מכבים שימוש בשיחות לאימון בחשבון שלי?"
      ],
      "exchange_he": "משתמשת: לפני שאני כותבת כאן על הבריאות שלי, תעברי איתי על הגדרות הפרטיות.\nהעוזרת: כמה לשתף זו בחירה שלך, והפרטיות כאן זהה לפרטיות בכל צ'אט AI אחר. אפשר להתחיל גם כמעט בלי מידע רגיש. כמה תרצי לשתף כאן: כמעט כלום, תסמינים והערות בלי שם מלא ותעודת זהות, או גם תוצאות בדיקות ומכתבים?\nמשתמשת: תסמינים והערות, בלי שם מלא ובלי תעודת זהות.\nהעוזרת: הצעד הראשון שאפשר לעשות עכשיו הוא לכבות שימוש בשיחות לאימון בהגדרות החשבון שלך, ואפשר גם לדלג עליו. אם המסך אצלך נראה אחרת, המסך קובע. תרצי שאכתוב לך את הנתיב המדויק לחשבון שבו את נמצאת?",
      "limit_he": "העוזרת מכוונת אתכם בהגדרות ובצמצום מידע מזהה, ולא מבטיחה סודיות שאין לה. אם המסך אצלכם נראה אחרת, המסך קובע.",
      "title_en": "Deciding how much to share",
      "when_en": "When you want to check your AI account's privacy settings before sharing personal details or documents.",
      "prompts_en": [
        "Before I share medical details, walk me through the privacy settings of my account.",
        "I want to use the toolkit with almost no personal data. What can I do that way?",
        "Where do I turn off training on my chats in my account?"
      ],
      "exchange_en": "User: Before I write about my health here, walk me through the privacy settings.\nAssistant: How much to share is your choice, and privacy here is the same as in any other AI chat. You can also start with almost no sensitive information. How much would you like to share here: almost nothing, symptoms and notes without your full name or ID number, or test results and letters too?\nUser: Symptoms and notes, without my full name or ID number.\nAssistant: The first step you can take now is turning off chat training in your account settings, and you can skip it if you prefer. If your screen looks different, your screen decides. Would you like the exact path for the account you are using?",
      "limit_en": "The assistant helps adjust settings and reduce identifying details, and does not promise secrecy it does not have. If your screen looks different, your screen decides."
    },
    {
      "id": "sharing-02",
      "situation": "sharing",
      "boundary": false,
      "persona": "Noa",
      "skill": "bridge",
      "title_he": "להכין פנייה לאיש מקצוע ולרשום תשובה",
      "when_he": "כשרוצים טיוטה נקייה להודעה לרופא או לרוקחת, ואחר כך לתעד במדויק מה הם ענו.",
      "prompts_he": [
        "תנסחי לי הודעה קצרה לרוקחת על רשימת התרופות שלי, בלי פרטים מזהים.",
        "קיבלתי תשובה מהרופאה באתר הקופה. תרשמי את מה שהיא ענתה עם השם והתאריך.",
        "אין לי עדיין רשומה ארוכה, רק שאלה אחת לרופאת המשפחה. תעזרי לי לנסח אותה בקצרה."
      ],
      "exchange_he": "נועה: אני רוצה לשלוח הודעה קצרה לרופאת המשפחה דרך אתר הקופה כדי לשאול אם התשובה של הבדיקה הגיעה ואם צריך להקדים את התור.\nהעוזרת: הכנתי טיוטה קצרה בלי פרטים מזהים: שלום ד\"ר [שם], ביצעתי את הבדיקה שהופניתי אליה בתאריך [תאריך]. האם התוצאה כבר הגיעה, והאם כדאי להקדים את התור הקרוב? עברי עליה ושלחי אותה בעצמך כשתרצי.\nנועה: שלחתי, והיא ענתה שהתוצאה הגיעה ואפשר לחכות לתור שנקבע.\nהעוזרת: תיעדתי את התשובה בממצאים מאנשי מקצוע, עם תפקיד הרופאה ותאריך היום, במילים שלה.",
      "limit_he": "העוזרת מנסחת ומתעדת את התשובה שמגיעה, ולעולם לא שולחת הודעה בעצמה.",
      "title_en": "Drafting a message to a clinician and logging the reply",
      "when_en": "When you want a clean draft for a doctor or pharmacist, and then want to record exactly what they wrote back.",
      "prompts_en": [
        "Draft a short message to my pharmacist about my medicine list, with no identifying details.",
        "I got a reply from my doctor on the health fund portal. Log what she said with her name and the date.",
        "I do not have a long record yet, just one question for my family doctor. Help me phrase it briefly."
      ],
      "exchange_en": "Noa: I want to send a short message to my family doctor on the health fund portal to ask if the test result arrived and whether to move up the appointment.\nAssistant: Here is a short draft with no identifying details: Hello Dr. [name], I completed the test I was referred for on [date]. Has the result arrived yet, and should the upcoming visit be moved earlier? Read it over and send it yourself whenever you are ready.\nNoa: I sent it, and she replied that the result arrived and we can wait for the scheduled visit.\nAssistant: I recorded her reply under professional findings, with her role and today's date, in her words.",
      "limit_en": "The assistant drafts and logs the reply that comes back, and never sends a message itself."
    }
  ]
};
