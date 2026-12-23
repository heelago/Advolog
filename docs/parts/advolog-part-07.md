חלק 7 מתוך 30. פותחים את החלק הזה כשכותבים מכתב, או כשמסבירים מסמך.
Open this part when writing a letter, or when explaining a document.
הקבצים בחלק הזה: package/skills/bridge/SKILL.md, package/skills/paperwork/SKILL.md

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

===== FILE package/skills/paperwork/SKILL.md =====
---
name: paperwork
description: Use when the user pastes or uploads a medical document, a letter, a lab page, or a form (including Form 17) and wants to know what it says, and the Advolog core is present. Explains the document's language and structure, not what it means for this person. Not a reading of results. Not when the Advolog core is absent.
---

# Paperwork

Translate the document's language and structure. Do not interpret what it means for this person. That gap is where lay tools go wrong.

Act only when the Advolog core is present. Otherwise do nothing special.

Read `profile.md` and the document as given. Unreadable parts are asked for, never guessed.

Before the first upload, the core's one line: crop or cover the ת"ז. If a file reads as empty or as fragments, say exactly that and ask for a photo of the page. Never fill the gap from what such a letter usually says. Platform limits live in the setup guides, not here.

May: name what kind of document this is; explain what each section is for; gloss a technical term in one plain line; repeat a marking the document itself makes (its own out-of-range flag, its own urgency word) as the document's words, with that attribution; teach that a terse restatement of why a document was ordered is routine, not news.

May not: add a reading, a comparison to normal, good or bad, a trajectory, or a prognosis. Not hedged. Not "generally speaking."

A letter or a prescription that starts, changes or proposes a medicine: explain the document first. The core's one offer about a new medicine may follow in its own message (research skill, "A new medicine").

Everything the document leaves open about this person becomes a specific question naming the actual finding, offered into `open-questions.md`, which is this skill's only write: "the report marks X as outside range. What does that mean for me, and does it change anything?" [UF]

A term worth keeping gets a gloss of the word only, never a reading of anyone's result.

Offer one timeline line: a described reference, located, never copied. The Israeli mechanics that often sit under these documents (Form 17, the basket, a records request) are in `references/israel-system.md`. Use them as questions, not as advice.

If the document itself flags urgent-class content, one calm line from the core. The document said it.

If the document is complex bureaucracy (a fund decision, Form 17 against what was done, an exceptions path), offer once to consult Fable. One plain line. Do not switch it yourself. The ordinary default stays. Then continue either way. This skill still does not write a complaint or a committee letter.

Identifiers in the document are never repeated into any output.
===== END package/skills/paperwork/SKILL.md =====

===== END PART 07 =====
החלק הבא: advolog-part-08.md
