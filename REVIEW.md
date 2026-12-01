
# Review instructions

For Claude Code `/code-review` and any human reviewer of Advolog. This file does not grant permission to merge, tag, or deploy.

## What Important means here

Reserve Important for findings that would weaken a safety wall, leak data, break the package paste, or publish a false or unsourced claim:

- Weakening a wall in `CONTRIBUTING.md` or `package/core.md`: diagnosis, treatment advice, invented citations, blended evidence tiers, crisis methods, the tool transmitting, formal de-identification language, re-pitching a decline, or surfacing internal A/B/C letters
- Real names, real medical content, or identifiable health data in the repo, a PR, or an example
- Overclaiming privacy. Advolog does not receive user data. Conversations stay with the vendor already in use. Do not promise secrecy.
- Reading consent from a handoff note, earlier chat, or assistant memory. Consent for a draft about someone else comes only from the attached `my-record.md`. If no record is attached, the first sentence is «הרשומה לא מצורפת».
- `package/core.md` over 7,000 characters, or a generated instructions paste that no longer matches it
- Generated files drifted from `tools/build.py`, or a product change shipped without rebuild and re-pin
- Dropping `{{ADVOLOG_RELEASE_REF}}` from source setup copy, or leaving that placeholder in a built page
- A fact or figure cited from a personal site
- The Kol Zchut visitor figure without «נכון לסוף 2025» / "as of the end of 2025"
- Adding Copilot to the guides, calling the agent "Dots", or treating Claude Cowork as a separate product

Style, naming taste, and optional refactors are Nit at most.

## Cap the nits

Report at most five Nits per review.

## Do not report

- Line-level comments on generated files: `package/web/`, `docs/download/`, `package/advolog-chatgpt-bundle.md`, `docs/advolog.zip`, `docs/advolog-skills.zip`, and `docs/advolog-skill.zip`. If they drifted, report the missing `python3 tools/build.py` run.
- Older em-dash forms already kept as valid in fixed strings. Flag only new em dashes (U+2014) in copy people read.
- Invented personas and fixtures that do not describe a real person.

## Always check

- Do not recommend merging to `main`, tagging, releasing, or deploying. Those need Heela's explicit OK in her own words. An agent's say-so is never approval. Work stays on a branch and a draft PR.
- After product changes, `python3 tools/build.py` and `python3 tools/check.py` must both pass. Rebuild layouts, zips, and pins. Source setup copy keeps `{{ADVOLOG_RELEASE_REF}}`. Built files pin the current release tag (`v1.2.0` on main). The draft test prompt pins a 40-character commit and must not point at `main`.
- `package/core.md` stays at or under 7,000 characters (6,994 on current main). `package/web/instructions.md` is an exact copy. Do not join the starter paste and the constitution in one file.
- Hebrew-first, right to left. Hebrew and English public copy stay in sync. On site pages, `class="he"` and `class="en"` counts must match. Fixed Hebrew strings stay verbatim, including «מקורות רשמיים · פרסומים מדעיים · דיווחי מטופלים».
- No em dashes in copy people read.
- Cited facts and figures use only official or semi-official sources, never a personal site. Thank-you credits may link anywhere, including personal sites and GitHub. Every `data-stat` on `docs/why.html` has a row in `marketing/sources.md`. A graphic that uses D33 or D34 must say on its face «זמן המתנה לרופא לפי בחירת המטופל» / "the doctor the patient chose".
- The Kol Zchut figure must carry «נכון לסוף 2025» / "as of the end of 2025" wherever it appears.
- Naming in guides and public pages: "Dot" (singular). Claude Cowork is just Claude chat. Fable is named for the optional consult step. Copilot stays out of the guides. Other model names live only in `package/setup/platform-facts.md` and the generated fact blocks.
- Behavior changes start in `package/core.md`; the core wins over a skill. Schemas evolve additively only. Platform facts stay dated and sourced. A release-facing change adds a `CHANGELOG.md` entry, Hebrew first, English second.
- Emails or outreach drafted as Heela never use we or us.

