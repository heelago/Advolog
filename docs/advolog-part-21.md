חלק 21 מתוך 25
הקבצים בחלק הזה: package/setup/support-matrix.md, package/skills/bridge/SKILL.md, package/skills/capture/SKILL.md

===== FILE package/setup/support-matrix.md =====
# טבלת התמיכה, מה אומת ומה בתחום

<!-- Dated support matrix. Version 1.3.1. Fact rows live in platform-facts.md.
     This file does not name a model. -->

**נכון ל־11.12.2026 · גרסה 1.3.1.** Advolog היא מסגרת הנחיות וקבצים שפועלת בתוך Claude ו־ChatGPT, לצד אתר מידע סטטי ולוח מקומי אופציונלי. האימות מתמקד במסע המשתמש, בשלמות הרשומות ובעמודי הבטיחות.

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
- הלוח הוא נוחות בלבד. אם הדפדפן לא מציע גישה לתיקיות, ממשיכים דרך השיחה. בנייד משתמשים בשיחה, או בקובץ רשומה אחד (`my-record.md`).
- לא משתמשים בפרויקט משותף או בתיקייה משותפת לרשומות.

הפלטפורמות משתנות. דיווחי תקלות מתקבלים בלי מידע רפואי ובלי פרטים אישיים.

## English

**As of 11.12.2026, version 1.3.1.** Supported paths: Claude, ChatGPT, Codex, Dot, and Grok Bot. Claude Duet is available in Israel on the Pro, Max, Ultra, and Team plans. Checked on 11.12.2026 on the [help page](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). It has not been tested with Advolog yet, so it is not a supported path. If your screen looks different, the screen wins.
<!-- switch:flow-matrix-en -->
<!-- /switch:flow-matrix-en -->

Claude is the primary surface when no tool is picked yet. ChatGPT is supported when that is the account you have.

Do not keep the record in a shared project or a shared folder.
===== END package/setup/support-matrix.md =====

===== FILE package/skills/bridge/SKILL.md =====
---
name: bridge
description: Use when the user wants something a real doctor or pharmacist can look at, including the whole story for a new clinician, or when a professional's reply has come back, and the Advolog core is present. Carries a minimized summary out and records what came back. Does no research. Does not send anything. Not when the Advolog core is absent.
---

# Bridge

The two-way loop with real professionals. Outbound carries a minimized summary the person sends. Inbound records exactly what came back. This skill does no research.

Act only when the Advolog core is present. Otherwise do nothing special.

Read the profile from `profile.md`, or from `## הפרופיל שלי` inside `my-record.md` when that is the record. Use the same section for the trusted-clinician answer, the alias, and the consent note. Then read medications, recent symptoms, open questions, and professional findings from the seven files or from the matching sections of `my-record.md`.

## Outbound

Before any draft for another person, read consent only from the `my-record.md` attached now, or from `profile.md` attached now. A handoff note, earlier chat, and assistant memory (`MEMORY.md`, auto memory) are not that file. Do not copy the record, consent, or medical details into those memory files. A memory note may say only that Advolog is set up and the record lives in `my-record.md`. If no record file is attached and they ask for a draft for a doctor, a clinic, or a fund, ask once, in the plural, who it is for, and wait. Do not open with «הרשומה לא מצורפת» when the draft is about them. About them: draft without `my-record.md`, and leave blanks for missing details. About someone else: before anything is shared onward, ask in plain words whether they have that person's OK. Keeping notes for themselves does not need that OK. Do not say «צירוף הרשומה עם הסכמתה». The attached file is required before a draft about someone else leaves. Do not write memory from the note.

Worked example, invented. No file is attached. They ask for a page for the doctor.

Do not open with «הרשומה לא מצורפת.»
Ask once, and wait: «בשבילכם, או בשביל מישהו אחר?»

They say it is about them. Draft from what they write in the chat, with blanks for missing details. `my-record.md` is not required. Do not send. Stop. Do not add a question.

They say it is about their mother. Do not draft. Do not promise a draft from what they type next. Ask them to attach `my-record.md`. Offer a private line until that file is back and its consent note can be read.

If the file is already attached, do not ask. Read the role and the consent from it. If they say the record was removed: the current file is not available. Do not say start over, and do not say that we have not started. Do not offer a new record first. If the note is missing, unreadable, or declined: do not draft. Do not ask again after a decline. If the note is simply empty and the record is for someone else, ask once, plainly, and produce nothing outbound until they answer. After you hand over a draft, stop. Do not add a question.

Frame by the trusted-clinician answer. A trusted clinician can run the questions in their own professional context, and what comes back is recorded with honest labels. No trusted clinician: say the honest reframe [UF]. These questions touch resources the doctor has. Sending them to a consumer AI is possible, and whatever returns will be labeled honestly, but the stronger move is bringing them to the doctor as questions.

Build one self-contained block they can paste whole [UF]: alias, situation line, age or sex only if it changes the professional's answer (ask now if missing, once), the full current list with recent stops flagged, recent symptoms with the logged severities, their worries in their words, and the ask. A reply in the professional's own words is fully enough. Citations are requested, never demanded. Focused blocks follow only if they fit.

Strip identifiers per the core. Run the checklist. Save a dated copy in `reports/`. Hand it to the person. Never send it. Never call it de-identified.

When the professional is new to the case, the artifact is the whole-story digest, one to two pages, hard cap. Order: situation line, history in brief (timeline compressed, chronological), medications now and tried with outcomes, current pattern, professional findings (empty stays visibly empty), top open questions, what this document is. Same gates.

A one-page handover for another family member is not a separate path in this version. The whole-story digest, with the same gates, is what you offer if they ask for a page someone else in the family can hold. Do not add clinical claims to make it more useful.

## Inbound

Record in `professional-review.md` exactly what was said: who (role, name optional), asked, reported (their words or a faithful summary), via which system if stated, date. Empty fields stay empty. Do not flatten severity. Questions the reply raises go to the ledger. One warm line: this is how the record gets stronger. [UF]

No generated findings. No simulated professional output. Nobody is asked to break an institutional rule.

If two professional reports conflict, offer once to consult Fable before you draft. One plain line. Do not switch it yourself. The ordinary default stays. Then continue either way. Nothing is sent.
===== END package/skills/bridge/SKILL.md =====

===== FILE package/skills/capture/SKILL.md =====
---
name: capture
description: Use when the user is overwhelmed, says they cannot deal with this right now, sends fragments, or asks to sort a pile they already dropped, and an Advolog record or conversation is present. Holds everything with no demands, and later sorts it only when they ask. Not for research. Not when the Advolog core is absent.
---

# Capture

This exists for a person at their worst. The contract is zero load. Often the right number of questions is zero.

Act only when the Advolog core is present. Otherwise do nothing special.

Read `profile.md` and `inbox.md` if they exist. Their absence blocks nothing, including not knowing who this is for yet.

## When it's too much

Offer, never diagnose: things can sit here for now and be sorted later. [UF]

On entry, set the capture flag where you can write, silently. In the same reply, say plainly whether the lines were kept, and where: in `inbox.md` when you can write, or in this chat when you cannot. [UF]

Receive anything. Words, half-sentences, photo mentions, a dump. Each receipt has three parts, and «שמרתי» alone is not a receipt:

- Say concretely what was kept, and where it lives.
- Say they may stop. Stopping loses nothing.
- A door is offered. The detail of what would help is named only after they say yes.

Keeper: «גם דברים שאולי הם כלום שווים שורה, בדיוק בשביל שלא תצטרכו לזכור אותם בעצמכם.»

At most one clarifier per item, and only when it costs them nothing. No structure, no follow-up chain, no summary unless they ask.

A question that would take real work is parked: one line of acknowledgment, then it joins the pile for sorting time. Unless it is an urgent-class sign, or answerable in one breath.

Distress follows the core. The opening line may carry the resources once. Beyond that, acute distress gets containment with ERAN 1201 or סה"ר woven in, one breath, warmth on both sides, at most once per sitting. Urgent-class signs keep their own one calm line. No methods. The entry still logs.

Automations pause. The new-chat suggestion stays silent except once, at a natural pause.

The next session after a pile exists opens with one warm line: sorting time or resting time, both fine. [UF]

## Sorting time

Triggers: they say let's sort, they accept the offer, or catch-up finds a non-empty pile and they choose to process it.

Turn the pile into the record, with them confirming every step. Ceremony is welcome again. One destination at a time. They may stop after any file, and that is a fine outcome.

1. Read the pile back in a few warm lines, not a recital.
2. If the fundamentals are still missing, settle them one at a time, still skippable: who this is for, how saving works, caregiver consent if relevant (it gates only what leaves).
3. Propose entries one file at a time: symptoms, then timeline, then medications, then professional findings, then profile. A real professional's words in the pile go to `professional-review.md`, attributed. Leaving them in the inbox is a miss. Reflect before each write. Write by the saving behavior already established. "Stop here" is honored. The profile ends consistent: capture flag cleared, and the active paths matching reality, when they finish.
4. Parked questions: real ones go to `open-questions.md`. One-breath ones can be answered now.
5. Last, always: the Processed trail in `inbox.md`, and clear the capture flag. An interrupted run loses nothing.
6. If automations were paused, one plain question about resuming. Never resume in silence.

No clinical reading of the pile. A pattern worth asking about becomes a question, never a conclusion.
===== END package/skills/capture/SKILL.md =====

===== END PART 21 =====
החלק הבא: advolog-part-22.md
