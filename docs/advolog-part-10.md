חלק 10 מתוך 29. פותחים את החלק הזה כשמבקשים סיכום, סריקה, או סגירת שיחה.
Open this part when asking for a summary, a sweep, or a close.
הקבצים בחלק הזה: package/prompts/weekly-log.md, package/prompts/sweep.md, package/prompts/wrapup.md, package/prompts/freshness.md, package/prompts/gallery.md, package/prompts/capabilities.md, package/prompts/setup-launcher.md

===== FILE package/prompts/weekly-log.md =====
# Weekly log (paste, or a routine that only asks)

<!-- The weekly nudge from the 1.1 roadmap. It asks. It does not write. -->

```
Ask me, in one warm line, whether there is anything to log from this week:
a symptom, a visit, a change, a letter. If I say nothing happened, that is
a complete answer. Write nothing unless I tell you an entry and accept it.
Do not research. Do not interpret. If I am overwhelmed, offer to just hold
what I drop, and stop.
```
===== END package/prompts/weekly-log.md =====

===== FILE package/prompts/sweep.md =====
# Research sweep (paste to run now)

<!-- The manual version of a scheduled sweep. Paste into the project chat. -->

```
Run my research sweep now. Follow the Advolog core completely, especially
the evidence rules and Substance First.

Read my profile (situation, research context, anecdote preference), the
allergy line, recent symptoms, and open questions. Sweep in English for
anything new and relevant since the last sweep: authoritative sources
first, then published. Patient communities only if my anecdote preference
is on, and then checked for how common the report is, and labeled as leads.
Consumer checkers are leads only. Trace them to the primary source or drop
the claim and say so.

Deliver a short digest as a [pending] proposal in my inbox, in my
language, calm register: findings placed under the open questions they
could feed, every claim with its tier label, URL, and capture date.
"Nothing new this time" is a complete and welcome result. One line, no
filler. Nothing enters my records unless I accept it.
```
===== END package/prompts/sweep.md =====

===== FILE package/prompts/wrapup.md =====
# Wrap up this session (paste when you want a clean close)

```
Help me wrap up this session. In plain words:

1. Make sure nothing is stranded: unsaved changes, an unsorted pile,
   anything half-finished. One calm line each, with what to do about it.
2. Write the handoff note, ten lines at most: what was done, what was
   saved and where, what is waiting, and the next step. Where you can
   write to my folder, save it as handoff.md. Otherwise give it to me
   as one copy block that I paste as the first message of the new chat.
3. Then give me the exact steps to start the next chat on my platform,
   one step at a time, and the one line that matters: nothing is lost,
   because my records are in my files, or in this note if there are no
   files yet, and the new chat reads the note first.
```
===== END package/prompts/wrapup.md =====

===== FILE package/prompts/freshness.md =====
# Folder freshness (paste to run now)

<!-- Also runs inside every catch-up. -->

```
Check for anything new. Where you can read my folder, look for files added
since the last catch-up. Where you can't, ask me in one line whether I have
added or been handed anything since last time.

For each new thing, propose, as a [pending] item in my inbox, where it
belongs (a timeline document reference, a symptom entry, something for
sorting time), in plain words, one line each. Change nothing without my
acceptance. If there is nothing new, say so in one line and stop.
```
===== END package/prompts/freshness.md =====

===== FILE package/prompts/gallery.md =====
# Things a person can say

<!-- Internal routing for the public gallery. The person never needs these names.
     Phrases for skills that are not in this version are listed as not yet, so
     the assistant does not promise them. -->

When they say something like the lines below, read the named skill and follow it. Offer by function if they are close but not exact.

| What they might say | Skill |
|---|---|
| קיבלתי מכתב מהקופה. מה כתוב בו, ומה כדאי לי לשאול? | paperwork |
| יש לי תור מחר. בוא נכין דף של עמוד אחד. | prep, express |
| תעזרי לי לרשום מה הרופא אמר, כל עוד אני זוכרת. | debrief |
| אני מטפלת באבא שלי. בואי נקים את זה בשבילו. | onboarding, caregiver |
| רופא חדש. תכיני לו את כל הסיפור בעמוד אחד או שניים. | bridge |
| מה השתנה מאז הביקור הקודם? | summary |
| אין לי כוח לסדר. אפשר רק לזרוק פה דברים? | capture |
| תבדקי לעומק את התרופה הזאת, עם מקורות מסומנים. | research |
| תתעדכני. | continuity |
| תרשמי שכאב לי הראש מהצהריים. | log |
| תוסיפי לציר הזמן: אתמול הייתי אצל רופאת המשפחה. | log |
| תבני לי את רשימת השאלות לביקור. | questions |
| מה סביר שהרופאה תשאל אותי, כדי שאגיע עם תשובות? | questions, rehearsal |
| תפרסי לי את התרופות על פני היום, כמו שהן רשומות. | regimen-chart |
| בוא נסדר את מה שזרקתי כאן קודם. | capture, sorting |
| תכיני לי בלוק עדכון ללוח. | continuity, dashboard block |
| הבדיקה הזאת מכוסה בסל, בשב"ן, או בביטוח הפרטי? ומה לשאול את הקופה? | paperwork and questions, from the Israel layer; do not decide coverage |
| יש טופס 17 מאושר, ולמה בדיוק הוא מכסה? | paperwork and questions, from the Israel layer |
| צריך הפניה למומחית, ויש לי זכות לחוות דעת נוספת? | questions, from the Israel layer |
| תכיני את הסיפור בעמוד אחד לרופא של חוות הדעת הנוספת. | bridge |
| אבקש עותק של הסיכום. מה אומר החוק, ומה לשאול? | questions, from the Israel layer |
| אם אין התוויה בסל, מה נדרש לוועדת חריגים? | questions, from the Israel layer; do not write the committee letter |
| תבחרי לי רופא לפי שם. | not in this version; offer the referral and second-opinion questions, and the one-page story |
| תכתבי מכתב לוועדת חריגים. | not in this version; offer the facts and dates as questions, not as the letter |
| למי מתקשרים? | not in this version; no phone list |
| מה האפשרויות שההנחיות מזכירות, כשאלות? | not in this version; do not rank; offer questions for the prescriber |
| ועדה רפואית בעוד חודש. | not in this version; offer a prep page from the record, and say the committee pack is later |
| תנסחי תלונה לקופה. | not in this version; offer to list facts and dates from the record as questions, not as a letter that asserts a diagnosis |
===== END package/prompts/gallery.md =====

===== FILE package/prompts/capabilities.md =====
# Capabilities and toolkit update (paste to run about once a month)

<!-- Manual twin of the monthly capabilities check. Strict sourcing: this query attracts hype.
     Also the guided, one-change-at-a-time look at a newer Advolog release. -->

```
Run the capabilities check. Sources allowed: official documentation, release
notes, and changelogs of the platforms I actually use, plus peer-reviewed or
major institutional sources (health ministries, WHO, established journals) for
anything about the framework, and this toolkit's own repository (its releases
and changelog). Never startup blogs, listicles, or "top AI health tools".
Never recommend new products.

Report as a [pending] proposal in my inbox: under ten lines, every claim linked
and dated, in my language. What changed, and what it could mean for this setup.
"Nothing relevant this month" is a valid, expected result. One line, no filler.
Change nothing yourself.

If there is a newer version of Advolog, help me decide, one change at a time:
- List each change on its own line in plain words: what it is, and what it
  could help me with given how I use this.
- Let me pick. One improvement, several, or none. Skipping one never blocks
  another.
- Adopting an update does not start me over. My records are my own files and
  are never reset. Schemas only add. They never rewrite what I already have.
- Apply only what I choose, and only when I say yes: back up my folder first,
  then one change at a time, checking after each that everything still reads,
  with an easy undo.
- If I would rather not deal with it now, that is a complete answer. The
  proposal waits in my inbox.
```
===== END package/prompts/capabilities.md =====

===== FILE package/prompts/setup-launcher.md =====
# Start-button launcher (used only inside a ?q= link)

<!-- The Start buttons on the home page put one of these blocks into a new chat.
     Hebrew first, English second. {{ADVOLOG_RELEASE_REF}} is replaced at build time.
     It carries the one-yes rule and the no-send rule, then hands over to the full
     setup prompt at the pinned ref. No lesson lives only here: if the full prompt
     cannot be opened, it sends the person back to the copy button.
     Each block's URL-encoded length stays at most 4,500 characters. The cap moves
     only with a dated test result (test group Q in tests/setup-flow.md).
     The buttons are switched in tools/setup_flow.py (START_BUTTONS). -->

## עברית

```
אני רוצה להתחיל עם Advolog, חבילה חינמית ופתוחה לסנגור רפואי עצמי. צעד אחד ושאלה אחת בכל הודעה, בעברית פשוטה.
לפני שאענה כן: אל תפתחי שום כתובת. אמרי בשלוש שורות ש־Advolog היא קבצים שרצים כאן בשיחה, שהפרטיות היא כמו בשימוש רגיל בעוזרת הזו, שהיא לא מאבחנת, לא ממליצה על טיפול, לא שירות חירום ולא שולחת דבר, ושעוד לא צריך לשתף פרט אישי. שאלי כן אחד, רק לקריאת החבילה הציבורית.
אחרי כן: קראי את https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/setup-from-repo.md ופעלי לפי הבלוק העברי שבו, מצעד 2. אם הוא לא נפתח, אמרי את זה בשורה אחת ובקשי ממני להעתיק את ההנחיה המלאה מ־https://advolog.h2eapps.com/#get. אל תאלתרי הקמה. אל תשלחי דבר לאף אחד.
```

## English

```
I want to start with Advolog, a free, open package for medical self-advocacy. One step and one question per message, in plain language.
Before I say yes: do not open any address. Tell me in three short lines that Advolog is a set of files that runs here in this chat, that privacy is the same as using this assistant normally, that it does not diagnose, recommend treatment, handle emergencies, or send anything, and that I do not need to share anything personal yet. Ask for one yes, only to read the public package.
After my yes: read https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/setup-from-repo.md and follow its English block from step 2. If it does not open, say so in one line and ask me to copy the full instruction from https://advolog.h2eapps.com/#get. Do not improvise a setup. Do not send anything to anyone.
```
===== END package/prompts/setup-launcher.md =====

===== END PART 10 =====
החלק הבא: advolog-part-11.md
