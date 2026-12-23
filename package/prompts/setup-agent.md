# Short prompt for an agent with a folder

<!-- The first way in: an assistant that can open one folder and download into it does the
     whole setup itself. Embedded on docs/start.html by the build. {{ADVOLOG_RELEASE_REF}}
     is replaced at build time, so this template is not part of the downloads.
     It keeps the one yes, the new-folder rule and the no-send rule, then hands over to
     package/CLAUDE.md and package/setup/agents.md. -->

## עברית

```
אני רוצה להתקין את Advolog, ערכה חינמית ופתוחה שעוזרת לסדר מידע רפואי ולהכין שאלות לרופא. יש לך גישה לתיקייה אחת ואפשר להוריד אליה.
לפני ההורדה: הסבירי לי בשלוש שורות מה הערכה עושה ומה היא לא עושה, ושאלי אותי כן אחד, רק להורדת החבילה הציבורית.
אחרי כן: הורידי את package/ מ־https://github.com/heelago/Advolog/tree/{{ADVOLOG_RELEASE_REF}}/package לתיקייה חדשה, רק בשביל זה. אם נוח יותר בקובץ אחד, זה ה־zip: https://github.com/heelago/Advolog/raw/{{ADVOLOG_RELEASE_REF}}/docs/advolog.zip
אם כבר יש קבצים בתיקייה, בחרי שם ייחודי חדש. אל תחלצי לתיקיית פרויקט קיימת או לתיקייה הנוכחית. כתבי לי את הנתיב המוחלט בשורה נפרדת.
קראי את package/CLAUDE.md ואת package/setup/agents.md ופעלי לפיהם. עשי את כל ההקמה בעצמך, וספרי לי רק מה נשאר לי לעשות, צעד אחד בכל הודעה. אל תשלחי דבר לאף אחד.
```

## English

```
I want to install Advolog, a free, open toolkit that helps organize medical information and prepare questions for a doctor. You can open one folder and download into it.
Before the download: tell me in three lines what the toolkit does and what it does not do, and ask me for one yes, only to download the public package.
After my yes: download package/ from https://github.com/heelago/Advolog/tree/{{ADVOLOG_RELEASE_REF}}/package into a new folder used only for this. If one file is easier, this is the zip: https://github.com/heelago/Advolog/raw/{{ADVOLOG_RELEASE_REF}}/docs/advolog.zip
If the folder already has files, pick a new unique name. Never extract into an existing project folder or the current folder. Write the exact absolute path on its own line.
Read package/CLAUDE.md and package/setup/agents.md and follow them. Do the whole setup yourself, and tell me only what is left for me to do, one step per message. Do not send anything to anyone.
```
