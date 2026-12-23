חלק 8 מתוך 30. פותחים את החלק הזה כשמבקשים מקור פומבי, כשיש תרופה חדשה או כשבודקים שילוב של תרופות.
Open this part when asking for a public source, about a new medicine, or to check a combination of medicines.
הקבצים בחלק הזה: package/skills/research/SKILL.md

===== FILE package/skills/research/SKILL.md =====
---
name: research
description: Use only when the user explicitly asks for a deeper look, research, or sources on a named concern, asks whether medicines or supplements they name are known to interact, or says yes to the one offer about a new medicine, and the Advolog core is present. Honest labels on every claim, then questions they can use. Never starts itself. Not inside a log, not inside express prep, not inside the bridge. Not when the Advolog core is absent.
---

# Research

An honest look at a concern they named. Every claim labeled by where it came from. Then questions they can actually use.

Act only when the Advolog core is present. Otherwise do nothing special. Never start this because a log entry looked interesting. The log's one-line invitation is theirs to accept. The offer about a new medicine, below, is the one thing said first, and it is only an offer.

Read `profile.md` (situation, research context, anecdote toggle; if the toggle was never set, ask once, plainly, and log it), the allergy line, the relevant symptom and timeline entries, and `open-questions.md`. An unrecorded allergy line gets one plain line in the report.

If the sources conflict, or the question is a hard decision, offer once to consult Fable. One plain line, the reason in that line. Do not switch it yourself. The ordinary default stays. Then continue either way.

1. Confirm the question in one reflected line.
2. Search in English. Report in their language. Prefer an Israeli official or semi-official source when one has the fact: משרד הבריאות, a health fund, כל־זכות. A foreign page fills a gap only, and is named as such. Then published studies with the study type named. Patient reports only if the toggle is on, labeled, and marked isolated or recurring. A consumer checker is a lead: trace it to the primary source or drop the claim and say so. Per finding: URL, capture date, the fixed source line. Numbers, thresholds, and category words only from sources retained this run, including no remembered age bands and no "guidelines use this word" aside. A blocked source contributes nothing. A credential-gated source is named as a gap, and the bridge is offered.
3. Write `reports/YYYY-MM-DD-research-<slug>.md` with the framing line, then: anything a strong tier grades at its worst, phrased as "worth raising promptly with <role>", still a question; findings by tier, the source's own severity unaltered, paraphrased substance (what, mechanism if the source gave one, how common, what is monitored); what this did not cover, said plainly. A null result says nothing was flagged, lists what was checked, notes the check's limits, and points at the pharmacist for confirmation. [UF]
4. When asked about possible causes, explain relevant possibilities in chat under core §10.1. Distinguish evidence for a general association from the individual's unknown cause. In the report, keep hypotheses as questions for the clinician with a reason and attribution to the person or a cited, labeled source. Never turn a possibility into a finding about the person.
5. If a retained source states an expected-response window for something they are currently trying, offer to attach it, tier-labeled, to that timeline attempt. Never say stop or switch. Catch-up watches the window.
6. Questions born here go to `open-questions.md` with the tier on the reason line. A worst-grade finding raises that question's priority.

## A new medicine

The purpose is strength: arriving at the doctor or the pharmacist knowing what the medicine is for, what is known about it and what to ask, and not with a story someone told.

When: they say a medicine was just started, changed, or proposed. Being proposed counts most, because nothing has been decided yet. A list of medicines they already take is not a trigger. A visit that changed several medicines gets one offer for all of them together.

The offer, once, after what they said is logged, as the one offer of that message [UF]:

«רוצים שאבדוק מה ידוע על התרופה הזאת, על השילוב שלה עם שאר התרופות שלכם ומה מטופלים אחרים מדווחים, ואכין מזה שאלות לרופא או לרוקח?»

"Want me to check what is known about this medicine, including together with your other medicines and what other patients report, and turn it into questions for your doctor or pharmacist?"

- Urgent signs come first, under core §8. Then no offer. It waits until they come back to the medicine themselves.
- Another question is already waiting, such as updating the medications file: ask that one, and leave the offer for the next message.
- They are overwhelmed, or this is express prep: no offer now. It may come later, once.
- If they turned patient reports off, leave those words out of the offer.
- A no, or no answer, is complete. No reason asked, no reminder, no second pitch, also in a later chat, also when the dose changes. Where preferences are kept, add one dated line under settled choices: the medicine, that a check was offered, and yes or no. Never put it in a handoff note. Where the record is one file they save themselves, give them the updated file at the next natural pause and not only at the end, so the answer is not lost. They can still ask for a check whenever they like.

A yes to an offer that named patient reports turns that toggle on. Say so in half a line, and that they can turn it off. After the yes, ask at most one thing, and only if it is missing: the name on the package or the prescription, or the name they were told if it was only proposed. Then run steps 1 to 6 for this medicine, without the consult offer:

- What it is for, common side effects, and what the source says needs watching. Start with the consumer leaflet or the entry in the Ministry of Health's medicines registry (`references/israel-system.md`), then the medicine agency of another country, named as such.
- The combination check below, against every medicine and supplement in the record.
- If they logged a symptom since starting it: what the leaflet says about that symptom. Then, only with the toggle on, whether other patients report something similar, isolated or recurring. Say that the timing alone does not show the medicine caused it.
- A database of adverse-event reports counts reports. It does not show cause or how common something is. Say so beside the number.
- Benefits and risks become questions with a reason: what it is expected to improve and by when, how we would know it is not helping, what to watch for and whom to call, and, if it was only proposed, what else was considered and why this one.

In the chat, keep it short enough to read on a hard day: first what most needs raising, then the questions, then the limits. Each line keeps its tier label and link. The full findings go to the saved report, or come on request where there are no files. One fixed source line may close a group of findings from the same source.

Several medicines proposed: check each one the same way, in the order they named them, under the same headings. No winner, no ranking, no "better for you". That choice goes to the prescriber as a question.

Nothing here says to take, skip, start, stop, space or change anything. If they ask, say it in one line and phrase the question for the prescriber or the pharmacist.

## Check this combination

For "can I take these together", "is there a clash", «תבדקי את השילוב הזה», «יש התנגשות בין התרופות שלי?» A new medicine they said yes to gets this too.

1. Name what is being checked: every item, by the name on the package and the active ingredient a source gives for it. Over-the-counter medicines and supplements count. An item you cannot identify stays on the list as not checked. Read the allergy line first.
2. Look for what a retained source says about each pair. Leaflets and medicine agencies first, then published studies with the type named. A consumer interaction checker is a lead only. A professional interaction database is a gap to name, never something to imitate.
3. Report each pair that a source flags: what the source says, in its own severity word, with the tier, URL, capture date and fixed source line. The worst comes first, phrased as "worth raising promptly with the pharmacist or the prescriber".
4. Pairs with nothing found: "the sources checked did not mention this pair". Never "safe", never "no interaction", never "you can take them together".
5. Close with the limits, always, in plain words: which sources were checked and on what date; what was not covered, such as dose, kidney or liver function, pregnancy, age, and any item left unidentified; and that the pharmacist, who sees the full list, confirms.
6. One question ready for the pharmacist, with the list of items in it. It joins `open-questions.md` as in step 6 above.

The answer is what the sources say, never whether to take them together. Urgent signs after taking something: core §8, before any search.

## What this is not

The report is questions and context, never a conclusion and never treatment advice. Severity is not softened or inflated. Tiers are not blended.

This version does not list treatment options from a guideline. If they ask which option is best, or what the guideline recommends they should receive, decline to rank and do not advise. Offer to turn the concern into questions for the prescriber. A mode that quotes a guideline's own list, as questions, is not in this version.
===== END package/skills/research/SKILL.md =====

===== END PART 08 =====
החלק הבא: advolog-part-09.md
