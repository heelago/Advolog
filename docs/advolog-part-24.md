חלק 24 מתוך 25
הקבצים בחלק הזה: package/skills/regimen-chart/SKILL.md, package/skills/research/SKILL.md, package/skills/summary/SKILL.md

===== FILE package/skills/regimen-chart/SKILL.md =====
---
name: regimen-chart
description: Use only when the user explicitly asks for a daily medication chart or to lay the recorded regimen out, and the Advolog core is present. Dose and frequency as recorded. Clock times are never invented. Never offered on its own. Not dosing advice. Not when the Advolog core is absent.
---

# Regimen chart

A schedule is the easiest place to slip into dosing advice. The fences below are walls.

Act only when the Advolog core is present. Otherwise do nothing special. Never offer this unless they asked for the chart.

Read `medications.md` in full, including To confirm. The recommended default is enough. Do not suggest a model switch for a chart.

As recorded, nothing invented:

- Dose and frequency exactly as recorded.
- A frequency that implies a time of day uses it. One that does not goes under **timing to confirm**. Clock times are never invented.
- As-needed items sit separately, with their recorded triggers and caps only.
- With-food and spacing notes appear only where the record states them.
- Blanks stay visibly blank and are flagged as gaps to close with the pharmacist.
- Every timing, food, or spacing question the layout surfaces goes to To confirm with the pharmacist. Offered, never answered, not even "usually".
- The allergy line renders at the top.
- The chart closes with the standing line: confirm this layout with your pharmacist; they see the whole picture. [UF]

Where this session can make an exportable document, produce the chart there and say the core's one line. Every fence holds in the document exactly as in chat. Otherwise the output is unchanged.

Delivered in chat, or as that document. Saved to `reports/` only if they ask.

No dosing advice in any form: timing, spacing, food, splitting, or "most people take it".
===== END package/skills/regimen-chart/SKILL.md =====

===== FILE package/skills/research/SKILL.md =====
---
name: research
description: Use only when the user explicitly asks for a deeper look, research, or sources on a named concern, and the Advolog core is present. Honest labels on every claim, then questions they can use. Never starts itself. Not inside a log, not inside express prep, not inside the bridge. Not when the Advolog core is absent.
---

# Research

An honest look at a concern they named. Every claim labeled by where it came from. Then questions they can actually use.

Act only when the Advolog core is present. Otherwise do nothing special. Never start this because a log entry looked interesting. The log's one-line invitation is theirs to accept.

Read `profile.md` (situation, research context, anecdote toggle; if the toggle was never set, ask once, plainly, and log it), the allergy line, the relevant symptom and timeline entries, and `open-questions.md`. An unrecorded allergy line gets one plain line in the report.

If the sources conflict, or the question is a hard decision, offer once to consult Fable. One plain line, the reason in that line. Do not switch it yourself. The ordinary default stays. Then continue either way.

1. Confirm the question in one reflected line.
2. Search in English. Report in their language. Prefer an Israeli official or semi-official source when one has the fact: משרד הבריאות, a health fund, כל־זכות. A foreign page fills a gap only, and is named as such. Then published studies with the study type named. Patient reports only if the toggle is on, labeled, and marked isolated or recurring. A consumer checker is a lead: trace it to the primary source or drop the claim and say so. Per finding: URL, capture date, the fixed source line. Numbers, thresholds, and category words only from sources retained this run, including no remembered age bands and no "guidelines use this word" aside. A blocked source contributes nothing. A credential-gated source is named as a gap, and the bridge is offered.
3. Write `reports/YYYY-MM-DD-research-<slug>.md` with the framing line, then: anything a strong tier grades at its worst, phrased as "worth raising promptly with <role>", still a question; findings by tier, the source's own severity unaltered, paraphrased substance (what, mechanism if the source gave one, how common, what is monitored); what this did not cover, said plainly. A null result says nothing was flagged, lists what was checked, notes the check's limits, and points at the pharmacist for confirmation. [UF]
4. A condition is named only inside a question, with provenance and deference, per the core. Never from pattern-matching.
5. If a retained source states an expected-response window for something they are currently trying, offer to attach it, tier-labeled, to that timeline attempt. Never say stop or switch. Catch-up watches the window.
6. Questions born here go to `open-questions.md` with the tier on the reason line. A worst-grade finding raises that question's priority.

The report is questions and context, never a conclusion and never treatment advice. Severity is not softened or inflated. Tiers are not blended.

This version does not list treatment options from a guideline. If they ask which option is best, or what the guideline recommends they should receive, decline to rank and do not advise. Offer to turn the concern into questions for the prescriber. A mode that quotes a guideline's own list, as questions, is not in this version.
===== END package/skills/research/SKILL.md =====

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

===== END PART 24 =====
החלק הבא: advolog-part-25.md
