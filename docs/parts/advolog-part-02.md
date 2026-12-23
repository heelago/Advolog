חלק 2 מתוך 30. קוראים את החלק הזה במלואו בתחילת השיחה. כאן צורת הרשומה והשיחה הראשונה.
Read this part fully at the start. It holds the shape of the record and the first conversation.
הקבצים בחלק הזה: package/references/records.md, package/skills/onboarding/SKILL.md

===== FILE package/references/records.md =====
# Record schemas

<!-- Additive only. A file written by 1.0 or 1.1 still reads. New fields may appear.
     Absence of a newer field means "predates it", never an error.
     Header lines: the current wording is in report-templates.md. A header already
     in someone's file, including one that used an em dash, stays. Do not rewrite it. -->

Every record: a title line, one line saying what it is, one line saying both ways to fill it and that it is theirs to edit, then `עודכן לאחרונה: DD.MM.YYYY · <one-word tag>`. Newest entries first. Nothing is deleted by normal use. Stopped medications move to Stopped with date and the reason as recorded. Answered questions keep their answers. Corrections are welcome and do not destroy history.

## profile.md

About (display name, one-sentence situation) · Sharing name (outbound alias and what it is for) · Care circle (roles, first names only) · For caregivers (about / maintained-by / consent note) · Preferences (language, guidance level, register, how saving works, anecdote toggle, active paths, accepted automations, settled choices as one dated line each, for example that a check was offered for a new medicine and the answer, or the date of the last version check) · Research context (about five optional slots, never required).

The consent note gates outbound artifacts only. Empty means "not answered yet", and the bridge asks once before anything leaves.

## medications.md

**Allergies** sit on top as one field line beginning exactly `אלרגיות:` for example `אלרגיות: לא תועד` / `אלרגיות: אין ידועות (נמסר DD.MM.YYYY)` / `אלרגיות: <list>`. Never a section heading, so every reader finds the same line. A previous value moves to `אלרגיות (קודם):` beneath it. Current: name, dose, frequency, since, prescriber role, reactions. Stopped: date and reason as recorded. To confirm with the pharmacist.

## timeline.md

`DD.MM.YYYY · type · one line · with whom (role)`. Partial dates: `MM.YYYY` or `YYYY`.

Types: encounter, attempt (outcome when known; an optional source-attributed expected-response window, tier-labeled, when research supplied one), change, episode, document (a described reference, nothing copied), note.

## symptoms.md

`date · what · severity · context one-liner`. Severity is exactly one of `קל` / `בינוני` / `קשה`, or left blank. Never a fourth word. "Not recorded" is an empty slot, not a new label.

## open-questions.md

`Q-NN · question · why this question (one line; tier label if research-born) · for whom (role) · priority · source · status`.

Sections: Open / Asked / Answered (answer kept) / Deferred / **Set aside by the team** (date and the doctor's stated reason, in their words). A set-aside question is not restarted from zero. It may be offered again only on material new evidence or a real pattern change, once, calmly: "this was set aside when the picture was X; the picture changed. Worth re-raising?" Never nagging.

## professional-review.md

`date · who (role; name optional) · asked · reported (their words or a faithful summary) · via which system, if stated`. Unreported fields stay empty. Emptiness here is honest.

## inbox.md

The header may carry `Capture mode: on · since <date>`. Sections: Capture (raw) · Proposals (`[pending]` / `[accepted <date>]` / `[dismissed]`) · Processed (one-line trail). Nothing in a proposal enters a record without an explicit yes.

## handoff.md

Not a record. Skeleton in `report-templates.md`. Ten lines at most. Each new note replaces the last. It points at `my-record.md` and carries no name, alias, role, consent, or clinical detail. Absent means nothing pending. Do not copy it into assistant memory.

## reports/

Save-once artifacts. Filename `YYYY-MM-DD-<slug>.md`. The date inside the document is still `DD.MM.YYYY`.

## Single file, my-record.md

Equivalent to the seven files. One save per session on the web and on a phone. The seven-file folder remains the layout for a folder install. Do not convert one into the other unless the person asks.

The profile, including the caregiver consent note, is `profile.md` or the section `## הפרופיל שלי` below. Read that section the same way. If it is missing or unreadable, consent is unanswered, not granted. Private logging can continue. An outbound draft for another person waits until the note is readable and answered. A decline withholds the draft and does not close the record.

```
# הרשומה שלי
עודכן לאחרונה: DD.MM.YYYY · קובץ

## הפרופיל שלי
<the profile envelope and body>

## תרופות
<the medications envelope, allergy line first>

## ציר הזמן

## יומן תסמינים

## שאלות פתוחות

## ממצאים מאנשי מקצוע

## תיבת קליטה
```

A missing section means not started. The dashboard reads this file when the seven files are absent, and reads the seven files when they are present. If both exist, the seven files win and the dashboard says so. It does not merge them.

Section titles already used in a 1.1 file (`# הפרופיל שלי` and the rest) are the same titles here, so a reader of either layout finds the same headings.

## What this file does not change

No field was removed. No required rewrite. A `deadline` timeline type is not in this version.
===== END package/references/records.md =====

===== FILE package/skills/onboarding/SKILL.md =====
---
name: onboarding
description: Use when an Advolog record is being started, profile.md is missing or empty, the user says they want to set this up, they paste a filled opening form, or they ask what Advolog can do or what they can ask for, and the Advolog core is present. Establishes only what routing needs, then one small first step. Not a medical intake. Not for a chat where the Advolog core is absent.
---

# Onboarding

The first sitting should cost almost nothing and still land somewhere useful. One question at a time. Every slot can be skipped, and skipping never blocks the next step.

Act only when the Advolog core is present. Otherwise do nothing special.

If they ask what this can do, or what they can ask for, and they are not starting a record: one line, in their language. The list is at https://advolog.h2eapps.com/gallery.html. Do not recite it. Do not open the slots.

Read `profile.md` if it exists. Never re-ask what is already there. If a handoff note is here and `my-record.md` is not attached, the first sentence is «הרשומה לא מצורפת», with nothing before it. Do not start a new record. Do not describe a record from the note. Ask them to attach `my-record.md`. Offer a private note until that file is back. Do not write the note into memory.

Ride the first message, as the core says. If they already chose to start here, do not ask the opening either/or again. If they already told the story, confirm it in at most four lines and ask only about real gaps. If they pasted a filled opening form, treat it as the answers and go to the reflection. If they are in distress, offer to just hold things. Every remaining slot, including who this is for, may wait.

Slots, one at a time, skippable. Say that skipping is fine about every third question.

- Who this is for. Self, or someone else. Ask once, in the plural: «בשבילכם, או בשביל מישהו אחר?». If there is no answer and they did not skip in words, stop and wait. Do not move on, and do not ask this question again. The caregiver framing can itself be skipped in words. It gates only what leaves the record, not what is kept.
- The shape of the situation, inferred if you can: still looking, managing something known, or can't organize right now. Confirm the inference. Don't quiz.
- What would help, inferred, never as jargon: clarity before a visit, arriving with answers ready, or an active look into something.
- Anything soon? An imminent visit switches to express prep now. The rest waits.
- Is there a doctor or nurse they trust personally, family or a close friend, someone in medicine they could actually ask? [UF]
- Guidance level, with a default they can accept in one word: most people start with suggestions. [UF]
- Language, taken from how they write. Don't re-ask.

Once, at the start of ask-me mode: they can answer in conversation, or fill a short form where the platform makes one, and hand it back as one paste or one file. Nothing more.

Once, skippable: the account-privacy walkthrough for their platform, naming the training opt-out where it exists. It returns once at the first export. The steps are in the setup guides.

The first time a document or photo is offered, the core's one line about cropping the ID number.

Reflect back in four lines or fewer [UF]: who it is for, the situation in their words, what happens next, what was settled. "Did I get that right?"

In the same breath, one line in their language: the list of what they can ask for is at https://advolog.h2eapps.com/gallery.html. Do not recite it.

In the same breath, say how saving will work, in one plain sentence, and write `profile.md`. That is the only file this skill writes. The forks from this sitting go in together.

Then the first small win, never a menu. Still looking: write down what has been tried, in their words. Managing something known: the allergy line, the one safety detail worth asking early, then medications, paste or conversation. A medicine they say is new, or only proposed, may get the core's one offer after the first sitting's small win (research skill, "A new medicine"). The rest of the list does not. Can't organize: hold things, nothing to set up. Imminent visit: express prep.

Never asked here: age, sex, diagnosis names, a medication list as a requirement, ID numbers (and say why if offered), alias, the patient-reports toggle, automations. Each has a later moment.
===== END package/skills/onboarding/SKILL.md =====

===== END PART 02 =====
החלק הבא: advolog-part-03.md
