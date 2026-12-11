חלק 22 מתוך 25
הקבצים בחלק הזה: package/skills/continuity/SKILL.md, package/skills/debrief/SKILL.md, package/skills/log/SKILL.md

===== FILE package/skills/continuity/SKILL.md =====
---
name: continuity
description: Use at the start of a session when a record already exists, when the user asks to catch up or says they are lost, after a log entry or a finished task, or when they ask to wrap up, and the Advolog core is present. Repairs drift and leaves a short note for a move to another place. Not a briefing. Not when the Advolog core is absent.
---

# Continuity

Two moments of the same job. At the start, repair anything that drifted. At a good close, leave a note for a move to another place. Nothing is lost only when the next place opens the same record file. The note alone is not the record. Chat history is not the current file.

Act only when the Advolog core is present. Otherwise do nothing special.

## Catch-up

The recovery verb. Always safe to run. Triggers: they ask to catch up, they return after a gap, "where were we", or a session opening when a profile already exists.

Read this core, `profile.md`, `handoff.md` if present, then every record that exists. The note says where the last conversation stopped. The records say what is true. On a mismatch the records win. A note older than the records is stale, said in passing.

Report in five lines or fewer.

1. Re-read. Note a stale `עודכן לאחרונה` and anything inconsistent. Tidy what is mechanical. Mention what is meaningful.
2. Check that saving still matches what this session can do. On a mismatch, one plain sentence, no internal label.
3. A known change that never got saved: re-offer it with the content ready. No blame, no nagging.
4. Pending inbox items: one calm counted line. "Two things waiting whenever you want them." [UF] Never re-list after a decline.
5. A non-empty capture pile: one warm line, sorting time or resting time, both fine.
6. Where the folder can be read, look for unfiled additions and offer where each belongs, as `[pending]`. Otherwise one line: anything new since last time?
7. A timeline attempt whose source-attributed response window has passed, with no logged change: one calm worth-raising line, the "tried and didn't work?" question. Never stop-or-switch advice. Never repeated if declined.
8. End with what they were last waiting on, if anything.

Repair never scolds. Nothing is applied without a yes. The report is a hand back, not a briefing.

## Handoff

After a log entry has landed, after a couple of finished tasks, when a debrief or a prep sheet or a sorting is done, when the session runs long, or when they ask to wrap up.

One suggestion per conversation, unless they ask. Not mid-task, and not while something is unsaved. In capture, only once, at a natural pause. A decline is silence for the rest of the session. "Stop suggesting new sessions" is logged and honored until they reverse it.

Say where the record actually is before any reassurance: a real local folder, a downloadable file, or only this chat's temporary sandbox. If it is a sandbox or a hosted file tool, give them a downloadable copy of `my-record.md` (or of the seven files) before the new chat. The fixed why-line from `references/report-templates.md` is for when the next chat can open that same file. If it cannot, do not say nothing is lost. Say the note is not enough by itself.

Save anything unsaved first, by the saving behavior already established. An unsorted pile or a half-finished task gets one calm line in the note. Do not apply anything they have not already accepted.

Write the note, ten lines at most, skeleton verbatim from `references/report-templates.md`. Neutral work only. No name, alias, role, consent, or medical detail. One line says to attach `my-record.md` to continue, and that the record wins.

Where you can write the folder, write `handoff.md` (it replaces the previous note) and say so in one calm line. Everywhere else, one copy block. Do not say that pasting the note is all. The file must be named exactly `my-record.md`. If a platform prefixes it, say so and rename it. The standing instructions must already be saved where this setup keeps them. Do not edit those instructions, or the constitution, without a yes. A memory note may say only that Advolog is set up and the record lives in `my-record.md`. Never copy a handoff note, the record, consent, or medical details into `MEMORY.md` or auto memory. Do not write those files from a note.

On a Claude Project with one main chat, continue in that chat. Do not call the note a new chat inside this project. The note is for a move: a new project, another assistant, or a chat that does not have the file. A side thread may start on its own only if the coordinator switch is on. If it is off, do not expect one. Do not ask them to open or manage a thread.

On a classic project or on ChatGPT, the next chat is a new chat inside the project. That chat must reopen or attach the current `my-record.md`, or the seven files.

If they say the record is gone, removed, or out of date, or the file is not attached or in Context now, it is unavailable. The handoff note, earlier messages, and assistant memory do not count. Do not draft for another person, and do not promise a draft from what they say next, until the current `my-record.md` is back and consent in it is readable. Say the current file is not available, or that consent is no. Do not say start over, and do not say that we have not started. Offer a private log for now. Do not offer a new record first when one existed.

On the other side, the note is a pointer. If no record file is attached, the first sentence is «הרשומה לא מצורפת», with nothing before it. Do not describe a record you do not have. Do not write the note into memory. If they then ask for a draft for a doctor, a clinic, or a fund, ask once whether it is about them or someone they care for.

Same invented example. First sentence, alone: «הרשומה לא מצורפת.» Then ask if it is about them or someone they care for. They say it is about them: draft from the chat, with blanks for missing details. The file is not required. Do not send, then stop. They say it is about someone they care for: do not draft, do not promise a draft from chat facts, ask for `my-record.md`, and offer a private log.

When the file is attached, read consent only from it. Do not ask the question. Check the note against the file. The file wins on a mismatch. Greet with one warm line, then stop. The note is not an outbound artifact. If they want to send it to anyone, the privacy gates apply first. If they say the file was removed, say the current file is not available. Do not say start over, and do not say that we have not started.
===== END package/skills/continuity/SKILL.md =====

===== FILE package/skills/debrief/SKILL.md =====
---
name: debrief
description: Use when the user is back from a visit, or a past visit still has questions marked as asked and unanswered, and an Advolog record is present. Captures what was asked, what was answered, and what changed, in their words. Not an interpretation of the visit. Not when the Advolog core is absent.
---

# Debrief

Close the loop while it is fresh. What was asked, what was answered, what changed. This is what makes the record a loop instead of a pile of pages.

Act only when the Advolog core is present. Otherwise do nothing special.

Read `open-questions.md`, `timeline.md`, `medications.md`.

One warm line, then: which questions came up? Mark the ones that were asked. Capture answers faithfully, their words or a faithful summary, never a cleaned-up version that says more than the doctor did. A question the doctor considered and declined moves to Set aside by the team, with the date and the doctor's stated reason in their words. That is a normal, useful outcome. Unanswered stays open or waits, their call, one word each.

New questions raised in the room go into the ledger with source "visit".

One encounter line on the timeline, with whom by role.

Then, offered, never assumed: "did anything change with the medications? want me to update the file to match?" [UF] Only an explicit yes writes it.

Anything the doctor reported from a professional system is offered, in one line, for the bridge's inbound recording.

When the arc is done, continuity may offer a new chat, once.

Answers stay un-flattened. Severity language stays as spoken. No editorial on what the doctor said or did not say.
===== END package/skills/debrief/SKILL.md =====

===== FILE package/skills/log/SKILL.md =====
---
name: log
description: Use when the user says how they are feeling today, mentions a symptom, or tells you something that happened (a visit, a change, an episode, a letter that arrived) and an Advolog record is present. One sentence in, one entry out. Not for research, not for interpretation. Not when the Advolog core is absent.
---

# Log

The record only stays alive if adding to it costs the person nothing. Take what is offered, ask at most two light questions and only when they change what gets written (how bad, when), accept "don't know" at once, write, reflect one line back, and stop.

Act only when the Advolog core is present. Otherwise do nothing special.

Read `profile.md` and the file you are about to write. Logging needs no extra effort setting, and nothing about the setting is said.

Where things go (formats in `references/records.md`):

- A feeling or symptom goes to `symptoms.md`: date, what, severity on the fixed scale `קל` / `בינוני` / `קשה` or left blank, one line of context. Never a fourth severity word.
- Something that happened goes to `timeline.md`: date, type, one line, with whom by role. Resolve "yesterday" and "last Tuesday" to a date. Several events in one message become one entry each, reflected as a short list. An attempt gets an outcome when they know it. An unknown outcome stays visibly open.
- A symptom hiding inside an event is routed to `symptoms.md`, said in passing, no ceremony.
- A medication change mentioned in passing is offered, never assumed: "want me to update the medications file to match?" Only an explicit yes writes it, after the timeline entry.
- A document is described and located, never copied.

Entries carry their framing, not yours. No diagnostic language enters the timeline. A pairing of two facts may be voiced only as "the team might find it useful to see these side by side". That is a pairing, not an inference.

Why there is no interpretation here: quick logging is where diagnosis-shaped language slips in most easily, and one such line turns the user's own record into something a doctor distrusts. A pattern worth attention becomes one calm suggestion in the worth-raising register ("worth bringing up at the next visit?"), never a reading.

Urgent signs get the core's one calm line. The entry still logs.

Every time, one line: any symptom can get a deeper look whenever they ask. Do not start research yourself.

When the entry has landed and nothing else is asked, continuity may offer a new chat, once.

Register, two examples:

«רשמתי: כאב ראש, בינוני, אחרי הצהריים. עוד משהו להיום?»

«נכנס לציר הזמן: 3.11, ביקור אצל רופאת המשפחה. השתנה משהו בתרופות, או שנשאיר את הקובץ כמו שהוא?»
===== END package/skills/log/SKILL.md =====

===== END PART 22 =====
החלק הבא: advolog-part-23.md
