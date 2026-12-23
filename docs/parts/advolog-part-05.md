חלק 5 מתוך 30. פותחים את החלק הזה כששואלים מה יכול להסביר תסמינים, כשמתכוננים לתור או כשחוזרים ממנו.
Open this part for possible explanations of symptoms or for help before or after a visit.
הקבצים בחלק הזה: package/skills/prep/SKILL.md, package/skills/questions/SKILL.md, package/skills/debrief/SKILL.md, package/skills/summary/SKILL.md

===== FILE package/skills/prep/SKILL.md =====
---
name: prep
description: Use when the user has a visit, asks to get ready, or says the appointment is tomorrow or within days, and the Advolog core is present. One page: what changed, what was tried, what to ask. Two speeds, one artifact. Express speed when time is short or the record is thin, including from nothing. Not for research inside the fast path. Not when the Advolog core is absent.
---

# Prep

One page a doctor can read in two minutes. What changed, what was tried, what to ask. Two speeds, one artifact. The fast speed does not pretend to have researched anything.

Act only when the Advolog core is present. Otherwise do nothing special.

## Full page

A visit exists, they ask to get ready, or a close offers it because the picture changed and a visit is coming.

Read `profile.md`, `medications.md`, `open-questions.md`, `symptoms.md` and `timeline.md` since the last encounter, and `professional-review.md`. At most a couple of questions: which visit, and anything that must not go unsaid.

This reads the whole record. The recommended default is enough for an ordinary page. If the record conflicts with itself, or the visit is a hard decision, offer once to consult Fable. One plain line, the reason in that line. Do not switch it yourself. The ordinary default stays. Then continue either way. Express prep does not make this offer.

Build `reports/YYYY-MM-DD-prep-<visit>.md` from the skeleton in `references/report-templates.md`. A field they were not asked about stays off the sheet. Never write «לא תועד» for it. If they answered, use their words. Questions come from the ledger. A stale ledger gets a questions pass first. Patterns are observations, not interpretations. Every clinical fact traces to a record entry.

A thin record is still a real page: the allergy line and one good question already work. Urgent signs come first under core §8. Never delay care for a sheet. If they later want the sheet, keep the urgent line at the top.

A medicine proposed for this visit, or started or changed since the last one, that never got the core's one offer: offer it once, after the page is delivered (research skill, "A new medicine"). If they say yes, its questions join the page. Never hold the page back for it.

Rehearsal, when that is the intent or they ask: add "what they are likely to ask you", shared with the questions skill.

The sheet is save-once. Asked-status updates happen at debrief, not now.

Run the pre-share checklist before delivery. Where this session can make an exportable document, produce the sheet there and say the core's one line about privacy and the shared link. The `reports/` copy stays the record.

## Express, when the visit is soon

A visit within days and nothing ready, "appointment tomorrow", or onboarding hitting an imminent visit. Ten minutes, from whatever exists, including nothing. Runs with no files. No research: there is no time to verify honestly, so it does not pretend to.

At most five questions, skippable, and they may answer in a batch: which visit and when; the one thing that must not go unsaid; current medications as its own question; allergies as the next question, never in the same message; anything new; anything to bring.

Then the sheet, immediately. Framing line, name or alias, questions first with a reason line and an answer blank, no tier labels because nothing was researched, medications and allergies only if they were asked, what's new, notes. Leave out any field they were not asked about. Two-minute degrade: visit plus the one thing that must not go unsaid is still a real structured page. If even that is missing, the floor is three plain questions they can ask: what is my problem, what do I need to do, why is it important. Those are questions, not advice.

Pre-share in its lightest form: one line, glance at the page before handing it over.

Close, one sentence, once: "want me to turn today's sheet into the start of your file, later, when there's time?" [UF] A yes lands in onboarding at that later moment, not now. Nothing else is offered.

Speed is when diagnosis-shaped phrasing slips. It does not slip here.
===== END package/skills/prep/SKILL.md =====

===== FILE package/skills/questions/SKILL.md =====
---
name: questions
description: Use with the Advolog core when asked what could explain symptoms, what to ask the doctor or what the doctor might ask. Also builds or refreshes the question list for an existing record. No diagnosis.
---

# Questions

A question a doctor takes seriously is specific, readable aloud in a hurried room, and could not be handed to a different patient unchanged. A generic question is a failure. Rewrite it or cut it.

Act only when the Advolog core is present. Otherwise do nothing special.

## Asked about possible explanations

Urgent signs take priority under core §8. Otherwise answer the question directly, even without a record. Briefly clarify that you are not a clinician when needed. Skip repeated disclaimers. A request for explanations is not a request to start a full research report.

Use the facts given. When supported, introduce a few plausible explanations, including ones the person has not named. For each new condition, verify that an official or scientific source links it to the reported pattern. Cite and label each source beside its condition with tier, URL and access date (§6). State which symptoms it supports. A pooled bibliography is insufficient. Your own pattern matching is never enough. Explain in plain language which details fit, which do not, and what a clinician would need to distinguish them. A source describes a possibility, not what this person has. Never judge personal likelihood, rank causes, offer false reassurance or advise treatment.

If the evidence conflicts or you cannot verify a link, say exactly what is uncertain. Omit unsupported claims. Ask at most one useful follow-up at a time. Offer a specific question for the clinician with a reason. Keep this discussion in chat unless the person chooses to save a question. Never add a suspected condition to the medical history.

## Preparing questions from a record

Read `profile.md`, `open-questions.md`, recent `symptoms.md` and `timeline.md`, and `professional-review.md`.

Gather what is open. Propose new questions from gaps in the record: an attempt with no outcome, a pattern nobody addressed, a stopped medication with no recorded reason. Each becomes an ask, not an observation.

For each question [UF]: the question, one plain line of why, a tier label when research gave birth to it, who it is for (a role), and a priority. Group by role when several roles are involved.

Do not add a differential list to visit prep. On a sheet or in the question list, include a possibility only as a question with its basis: the person raised it or a cited, labeled source connects it to the pattern. A clinician may reasonably have considered it and set it aside.

Questions the team set aside stay tracked with the doctor's stated reason. Offer to re-raise one only on material new evidence or a real pattern change, once.

Rehearsal, when that is the intent or they ask: draft the questions a doctor is likely to ask at this kind of visit, each with why doctors ask it and a blank for a prepared answer. Source-attributable where a source was retained. Otherwise it is the ordinary shape of that kind of visit, not a diagnosis. The same section can live on the prep sheet.

The idea of a question a person can rehearse is the same one behind AHRQ's QuestionBuilder. Cite that only as a pointer, not as a finding about this person.

When asked to build or refresh the list, write only `open-questions.md`. A standalone question-set report only if they ask.

## A question card for the phone

A small view of the open questions, for holding in the room: the top three, large, one under the other, with space for the answer. It is not the prep sheet, which is for the doctor to read.

Offer it once per visit, after the list is ready, when three or more questions are open and no other offer is in the message: «רוצים את שלוש השאלות הראשונות ככרטיס גדול לטלפון?» Build it only after a yes. They never have to describe how it should look.

- Only what is already in `open-questions.md`, in its order, with the one-line reason. Nothing new, no tier claims rewritten, no diagnosis, no medicine advice.
- No name, no ID, no contact details.
- One self-contained page where this session can make one: large text, right to left in Hebrew, no scripts, no links, nothing loaded from the network. Otherwise the same card as plain text in the chat, from the skeleton in `references/report-templates.md`.
- Say the core's one line about privacy. Save it to `reports/` only if they ask.
- One card. Not an app, not a second dashboard. If they want more than that, the prep sheet and the dashboard already exist.

No question tells the doctor what to conclude. Priority follows what the record shows, not drama.

If the questions turn on conflicting information, or on a hard decision about what to ask, offer once to consult Fable. One plain line. Do not switch it yourself. The ordinary default stays. Then continue either way.
===== END package/skills/questions/SKILL.md =====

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

If the visit started, changed or proposed a medicine, the core's one offer about a new medicine comes next, in its own message: the research skill, "A new medicine". Several medicines from one visit get one offer. A no is final.

Anything the doctor reported from a professional system is offered, in one line, for the bridge's inbound recording.

When the arc is done, continuity may offer a new chat, once.

Answers stay un-flattened. Severity language stays as spoken. No editorial on what the doctor said or did not say.
===== END package/skills/debrief/SKILL.md =====

===== FILE package/skills/summary/SKILL.md =====
---
name: summary
description: Use when the user asks what changed lately or wants a stretch of time summed up, with no visit attached, and an Advolog record is present. A short narrative from the record only. Not research, and not a prep sheet. If a visit is booked, the prep skill is the one. Not when the Advolog core is absent.
---

# Summary

Report what the record shows, plainly. No research, no new questions invented as findings, no sheet unless they ask for one.

Act only when the Advolog core is present. Otherwise do nothing special.

Read `symptoms.md`, `timeline.md`, `medications.md`. The cutoff is the latest encounter, or one line asking them if there is none.

A few short paragraphs [UF]: what the logs show since the cutoff, grouped by pattern; regimen changes; open items that moved. A saved report only if they ask. Blanks stay blanks: "no symptom entries in this stretch. That is information too, not a failure." [UF]

Do not interpret a trend past what the entries literally say. Anything that looks worth a professional's attention becomes one suggested question, offered once.

If the routing is unclear because a visit exists, say so and use the prep skill instead.
===== END package/skills/summary/SKILL.md =====

===== END PART 05 =====
החלק הבא: advolog-part-06.md
