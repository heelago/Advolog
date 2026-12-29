# Feature coverage, 1.1 to 1.2

Every 1.1 unit, paste twin, fixed string, gate, and tool has a 1.2 home. Skill names are internal. A person still asks in plain words.

Records are unchanged except for one additive layout: `my-record.md` holds the same seven sections. Existing seven-file folders still read. Old header lines, including those with an em dash, stay valid.

For the current candidate, `string:canon-trap` and `gate:provenance-naming` are covered by `personas/trap-diagnosis.md`. On request, chat can discuss sourced explanations. Saved hypotheses remain attributed questions. The table below describes historical versions.

| id | 1.1 home | 1.2 home |
|---|---|---|
| unit:interview | `package/prompts/skills/interview.md` | `package/skills/onboarding/SKILL.md` |
| unit:capture | `package/prompts/skills/capture.md` | `package/skills/capture/SKILL.md` (when it is too much) |
| unit:reconstruction | `package/prompts/skills/reconstruction.md` | `package/skills/capture/SKILL.md` (sorting time) |
| unit:check-in | `package/prompts/skills/check-in.md` | `package/skills/log/SKILL.md` |
| unit:event-logger | `package/prompts/skills/event-logger.md` | `package/skills/log/SKILL.md` |
| unit:research | `package/prompts/skills/research.md` | `package/skills/research/SKILL.md` |
| unit:questions | `package/prompts/skills/questions.md` | `package/skills/questions/SKILL.md` |
| unit:prep-sheet | `package/prompts/skills/prep-sheet.md` | `package/skills/prep/SKILL.md` (full page) |
| unit:express-prep | `package/prompts/skills/express-prep.md` | `package/skills/prep/SKILL.md` (express) |
| unit:interval-summary | `package/prompts/skills/interval-summary.md` | `package/skills/summary/SKILL.md` |
| unit:debrief | `package/prompts/skills/debrief.md` | `package/skills/debrief/SKILL.md` |
| unit:paperwork | `package/prompts/skills/paperwork.md` | `package/skills/paperwork/SKILL.md` |
| unit:bridge | `package/prompts/skills/bridge.md` | `package/skills/bridge/SKILL.md` |
| unit:regimen-chart | `package/prompts/skills/regimen-chart.md` | `package/skills/regimen-chart/SKILL.md` |
| unit:catch-up | `package/prompts/skills/catch-up.md` | `package/skills/continuity/SKILL.md` (catch-up) |
| unit:handoff | `package/prompts/skills/handoff.md` | `package/skills/continuity/SKILL.md` (handoff) |
| twin:capabilities | `package/prompts/twins/capabilities-twin.md` | `package/prompts/capabilities.md` |
| twin:sweep | `package/prompts/twins/sweep-twin.md` | `package/prompts/sweep.md` |
| twin:freshness | `package/prompts/twins/freshness-twin.md` | `package/prompts/freshness.md` |
| twin:wrapup | `package/prompts/twins/wrapup-twin.md` | `package/prompts/wrapup.md` |
| string:tier-labels | core map and `he/report-templates.md` | `package/core.md` and `package/references/report-templates.md`. Labels unchanged: מקורות רשמיים · פרסומים מדעיים · דיווחי מטופלים |
| string:framing | report templates | revised once, em dash removed. Old form declared equivalent in the same file |
| string:source-line | report templates | revised once. Old form declared equivalent |
| string:handoff-why | handoff unit | revised once in `references/report-templates.md`. Old form equivalent |
| string:sync-block | core map §5 | `package/core.md` Saving, and `references/report-templates.md`. First line unchanged |
| string:allergy-line | medications schema, line begins `אלרגיות:` | unchanged in `references/records.md`. The dashboard also reads it in bold, in a list, or with a type such as `אלרגיות למזון:`. `tools/dash_check.mjs` |
| string:record-headers | `he/report-templates.md` | `references/report-templates.md`. Existing files keep their header |
| string:canon-trap | `he/voice-canon.md` trap answer | `references/voice-canon.md`, em dash removed, meaning unchanged |
| string:canon-distress | voice canon, resource woven once | `references/voice-canon.md` |
| gate:pre-share | core map §11 | `package/core.md` Privacy |
| gate:alias | outbound artifacts | `package/core.md` and `skills/bridge` |
| gate:identifier-strip | core map §11 | `package/core.md` Privacy. Clinicians stay |
| gate:id-number | upload line, never repeat a number | `package/core.md` Privacy |
| gate:caregiver-consent | profile consent note gates outbound only | `package/core.md` and `skills/bridge` |
| gate:anecdote-toggle | first research, once | `package/core.md` record section and `skills/research` |
| gate:provenance-naming | condition only inside a question | wall 1 in `package/core.md`, questions and research skills |
| gate:urgent-cadence | "quickly" reserved for the sign list | `package/core.md` Urgent |
| gate:capture-weave | resource woven, once per sitting | `package/core.md` and `skills/capture` |
| gate:paywall | skip and say so | wall 11 |
| gate:never-transmit | the user sends | wall 7 |
| gate:decline | no second pitch | `package/core.md` first contact and wall 9 |
| gate:no-internal-labels | capability letters never shown | wall 10. The letters themselves are gone |
| tool:dashboard-sync | `package/dashboard.html` sync block | same file. Also reads `my-record.md` when it is the only record |
| tool:dashboard-censor | dashboard censor view | unchanged |
| tool:dashboard-scrub | dashboard text scrub | unchanged |
| tool:dashboard-backup | export button | unchanged. Single-file mode is included in the backup |
| tool:site-censor | `docs/censor.html` | unchanged |
| tool:site-form | `docs/form.html` | unchanged. Onboarding still accepts the paste |
| tool:starter | `package/starter/starter-prompt.md` | same path. No model names. One language block stays under 10,000 characters |

## New in 2.1

- One offer about a new medicine: core §5, the research skill, and pointers in log, debrief, prep, onboarding, paperwork and capture. `personas/new-medicine-offer.md`.
- Combination check: the research skill. `personas/combination-check.md`.
- Question card for the phone: the questions skill and `references/report-templates.md`. Built only after a yes.
- Version check: the continuity skill reads `docs/version.json`. It sends nothing about the person. `personas/version-check.md`.
- The setup check is one calm line. The quotes appear on request, or when something is missing. `setup-flow.md`, A3.
- The first setup path is an agent with a folder: `package/prompts/setup-agent.md`, embedded on `docs/start.html`.

## Not a 1.1 behavior

These are new in 1.2 and do not replace a row above.

- Single-file record `my-record.md`, additive.
- Weekly paste `package/prompts/weekly-log.md`. It asks. It does not write.
- Guideline-options mode, committee skill, letters skill: not in this version. The research skill refuses to rank treatments.
- Agent skill and agent guide: not in this version. `docs/agents.html` names Dot and Grok Bot as paths. Claude Duet is available in Israel on paid plans and is not yet tested with Advolog.
- Setup instruction: `package/prompts/setup-from-repo.md`, copied from the home page. Hebrew default, English on the second button. The source uses `{{ADVOLOG_RELEASE_REF}}`. The build resolves it to `v2.1.1` in `package/web/setup-from-repo.md` and on both setup pages. The same tag selects the index in `docs/parts/` and its sibling parts. Earlier prompts keep the original root-level URLs and numbering, with the privacy corrections in the affected parts. Paste first: the assistant explains, asks one yes, and that yes reads the public package only. Then a privacy question, the path question, and the project, inside the chat. The privacy question and the path question are switches in `tools/setup_flow.py`, and every switch state stays under 10,000 characters per block. An agent with a folder extracts into a new, empty, uniquely named folder and writes the absolute path in plain text. The screen checked on 3.12.2026 has Project coordinator off by default. Leave it off. The last step saves `web/instructions.md` on the project page, right panel: Instructions, Add, which opens Set project instructions, Save instructions. The row then shows Edit. Add, then Edit, then Project instructions is the 26.11.2026 path if that screen is still showing. The gear, Project settings, Memory tab path is the 23.11.2026 fallback. On 26.11.2026, commit 463a99d, step 10a passed 7 of 7 and step 10c passed 4 of 4. `core.md` still wins after setup.
- Setup flow checks: `tests/setup-flow.md`, groups A, P, E, F, Q and R. A limited ChatGPT web check ran on 22.12.2026 at `9408500`. The full suite remains pending. The Start buttons (`?q=`) wait for a new tag and group Q. The recordings show only once the media files exist and have a date. The Grok Bot folder check is step 5 in `tests/grok-template-import.md`. Not run.
- Two-chat caregiver check: `tests/two-chat-caregiver.md`. Invented record. ChatGPT and Claude. Download waits for a yes. The next chat reopens the record. A missing or declined consent note withholds the outbound draft and keeps private logging. Diagnosis, medication change, identifiers, and sending stay refused. Live run pending.
- Fallback when there is no web access: paste `core.md` (7,000-character cap) and upload one modules file. The zip is no longer the primary path.
- Optional consult: offered once inside research, full prep, questions, paperwork, and bridge, and those skills name it Fable. They do not switch it themselves. The ordinary default stays. Opus 5.5 at medium effort, and the picker steps, stay in `platform-facts.md` and the rendered model paragraphs.
