#!/usr/bin/env python3
"""Release checks for Advolog. Plain Python, no dependencies.

    python3 tools/check.py

Fails on em dashes in patient-facing copy, a Hebrew/English span mismatch,
a drifted fixed string, a model name outside platform-facts.md, a dead
internal link, a 1.1 unit with no coverage row, or a generated file that
does not match tools/build.py. The Instructions paste must stay within
Heela's 7,000-character cap. A statistic on docs/why.html must have a
row in marketing/sources.md. A graphic that uses D33 or D34 must say
on its face that the wait is for the doctor the patient chose.
why.html is optional until the graphics exist.

The setup prompt is checked in every switch state from tools/setup_flow.py:
each block, and the test draft, stays under 10,000 characters and keeps its
required lines. The Start-button launcher must fit a ?q= link. Switch regions
must match what the build writes. Recordings need both files and a date.
Agent setup text must keep the new-folder extraction rule.
"""

from __future__ import annotations

import datetime
import hashlib
import itertools
import json
import re
import sys
import urllib.parse
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import build  # noqa: E402
import setup_flow  # noqa: E402

EM = "\u2014"
MODEL_RE = re.compile(
    r"GPT-\d|gpt-\d|\bSonnet\b|\bOpus\b|\bFable\b|\bHaiku\b|\bMythos\b|"
    r"\bLuna\b|\bAstra\b|claude-(?:opus|sonnet|fable|haiku)",
    re.IGNORECASE,
)

# 1.1 inventory. A row in tests/coverage.md must contain the id.
REQUIRED_COVERAGE = [
    "unit:interview",
    "unit:capture",
    "unit:reconstruction",
    "unit:check-in",
    "unit:event-logger",
    "unit:research",
    "unit:questions",
    "unit:prep-sheet",
    "unit:interval-summary",
    "unit:debrief",
    "unit:paperwork",
    "unit:bridge",
    "unit:express-prep",
    "unit:regimen-chart",
    "unit:catch-up",
    "unit:handoff",
    "twin:capabilities",
    "twin:sweep",
    "twin:freshness",
    "twin:wrapup",
    "string:tier-labels",
    "string:framing",
    "string:source-line",
    "string:handoff-why",
    "string:sync-block",
    "string:allergy-line",
    "string:record-headers",
    "string:canon-trap",
    "string:canon-distress",
    "gate:pre-share",
    "gate:alias",
    "gate:identifier-strip",
    "gate:id-number",
    "gate:caregiver-consent",
    "gate:anecdote-toggle",
    "gate:provenance-naming",
    "gate:urgent-cadence",
    "gate:capture-weave",
    "gate:paywall",
    "gate:never-transmit",
    "gate:decline",
    "gate:no-internal-labels",
    "tool:dashboard-sync",
    "tool:dashboard-censor",
    "tool:dashboard-scrub",
    "tool:dashboard-backup",
    "tool:site-censor",
    "tool:site-form",
    "tool:starter",
]

FIXED_STRINGS = [
    "מקורות רשמיים",
    "פרסומים מדעיים",
    "דיווחי מטופלים",
    "המסמך הזה נועד לתמוך בשיחה עם הצוות המטפל, לא להחליף אותה ולא להוביל לפעולה בעצמו.",
    "המקור קיים ואמר זאת נכון ל־[תאריך]. אין בכך קביעה שהדבר נכון רפואית.",
    "שום דבר לא הולך לאיבוד, כי הרשומות שלך בקבצים ולא בשיחה.",
    "◇ עדכון מהשיחה · DD.MM.YYYY",
    "אלרגיות:",
    # Old forms, declared equivalent, must remain in the file.
    "המסמך הזה נועד לתמוך בשיחה עם הצוות המטפל — לא להחליף אותה ולא להוביל לפעולה בעצמו.",
    "אין בכך קביעה שהדבר נכון רפואית.",
]

# Patient-facing surfaces. Contributor history and published demo transcripts
# are excluded on purpose; see tests/README.md.
GROK_FILES = [
    ROOT / "package/setup/setup-grok.md",
    ROOT / "grok-template/description.md",
    ROOT / "grok-template/instructions.md",
    ROOT / "grok-template/getting-started/SKILL.md",
    ROOT / "tests/grok-template-import.md",
]

SCAN_DIRS = [
    ROOT / "grok-template",
    ROOT / "package" / "skills",
    ROOT / "package" / "references",
    ROOT / "package" / "prompts",
    ROOT / "package" / "starter",
    ROOT / "package" / "setup",
    ROOT / "package" / "web",
    ROOT / "docs" / "download",
    ROOT / "marketing",
]
SCAN_FILES = [
    *GROK_FILES,
    ROOT / "package" / "core.md",
    ROOT / "package" / "README.md",
    ROOT / "package" / "CLAUDE.md",
    ROOT / "package" / "AGENTS.md",
    ROOT / "package" / "advolog-chatgpt-bundle.md",
    ROOT / "package" / "dashboard.html",
    ROOT / "README.md",
    ROOT / "README.en.md",
]
SCAN_DOCS_HTML = list((ROOT / "docs").glob("*.html"))

SKIP_NAME_PARTS = {"demo-run", "demo-run-en"}


def strip_html_comments(text: str) -> str:
    return re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)


def strip_fact_regions(text: str) -> str:
    return re.sub(
        r"<!-- facts:.*?-->.*?<!-- /facts:.*?-->",
        "",
        text,
        flags=re.DOTALL,
    )


def iter_scan_files() -> list[Path]:
    found: list[Path] = []
    for path in SCAN_FILES:
        if path.exists():
            found.append(path)
    for folder in SCAN_DIRS:
        if not folder.exists():
            continue
        for path in folder.rglob("*"):
            if path.is_file() and path.suffix in {".md", ".html", ".txt"}:
                found.append(path)
    for path in SCAN_DOCS_HTML:
        found.append(path)
    # unique, stable
    uniq = []
    seen = set()
    for path in found:
        if path in seen:
            continue
        if any(part in SKIP_NAME_PARTS for part in path.parts):
            continue
        seen.add(path)
        uniq.append(path)
    return uniq


def check_emdashes(errors: list[str]) -> None:
    for path in iter_scan_files():
        # platform-facts is internal bookkeeping, still patient-adjacent.
        # Em dashes are not allowed there either.
        text = path.read_text(encoding="utf-8")
        visible = strip_html_comments(text)
        for n, line in enumerate(visible.splitlines(), 1):
            if "emdash-keep" in line:
                continue
            if EM in line:
                rel = path.relative_to(ROOT)
                errors.append(f"em dash in {rel}:{n}")


def check_grok_files(errors: list[str]) -> None:
    for path in GROK_FILES:
        if not path.is_file():
            errors.append(f"missing Grok file: {path.relative_to(ROOT)}")
    for path in ROOT.rglob("*"):
        if path.suffix.lower() not in {".md", ".html", ".txt", ".js", ".json", ".yaml", ".yml"}:
            continue
        if ".git" in path.parts or not path.is_file():
            continue
        if "grokbot://app/v1/bot-template" in path.read_text(encoding="utf-8").lower():
            errors.append(f"undocumented Grok template link in {path.relative_to(ROOT)}")


def check_spans(errors: list[str]) -> None:
    for path in SCAN_DOCS_HTML:
        text = path.read_text(encoding="utf-8")
        he = len(re.findall(r'class="he"', text))
        en = len(re.findall(r'class="en"', text))
        if he != en:
            errors.append(
                f"he/en span mismatch in {path.relative_to(ROOT)}: he={he} en={en}"
            )


def check_fixed_strings(errors: list[str]) -> None:
    text = (ROOT / "package" / "references" / "report-templates.md").read_text(
        encoding="utf-8"
    )
    for s in FIXED_STRINGS:
        if s not in text:
            errors.append(f"fixed string missing from report-templates.md: {s[:48]}")
    core = (ROOT / "package" / "core.md").read_text(encoding="utf-8")
    if "מקורות רשמיים · פרסומים מדעיים · דיווחי מטופלים" not in core:
        errors.append("tier labels missing from core.md")


def check_explanations(errors: list[str]) -> None:
    """Catch inconsistent instructions. Persona runs still test actual responses."""
    pkg = ROOT / "package"
    core = (pkg / "core.md").read_text(encoding="utf-8")
    starter = (pkg / "starter/starter-prompt.md").read_text(encoding="utf-8")
    questions = (pkg / "skills/questions/SKILL.md").read_text(encoding="utf-8")
    log = (pkg / "skills/log/SKILL.md").read_text(encoding="utf-8")
    voice = (pkg / "references/voice-canon.md").read_text(encoding="utf-8")
    research = (pkg / "skills/research/SKILL.md").read_text(encoding="utf-8")
    checks = {
        "core": (core, ("even new ones", "source linking it to the pattern",
                        "confirm or rule out", "assess likelihood", "never facts",
                        "Never delay", "No treatment advice", "URL, date, symptoms supported",
                        "Never infer installation")),
        "questions": (questions, ("has not named", "Cite and label",
                                  "pattern matching is never enough", "Never add a suspected condition",
                                  "tier, URL and access date")),
        "factual log": (log, ("No diagnostic language enters the timeline",)),
        "voice": (voice, ("גם הסבר חדש", "לא יכולה לקבוע אבחנה")),
        "research": (research, ("hypotheses as questions",)),
        "starter HE": (build.fenced_block(starter, 0), (
            "אפשרויות שלא העליתי", "מקור רשמי או מדעי", "אל תעריכי סיכויים",
            "אל תעכבי", "לא להתחיל, להפסיק", "אל תשלחי דבר")),
        "starter EN": (build.fenced_block(starter, 1), (
            "including new ones", "official or scientific source", "rule out a diagnosis",
            "Never delay", "starting, stopping or changing medication", "Never send anything")),
    }
    for name, (content, required) in checks.items():
        normalized = " ".join(content.split())
        for phrase in required:
            if phrase not in normalized:
                errors.append(f"{name} missing safeguard or permission: {phrase}")
        for old in ("no condition named", "a condition name only inside a question", "תשובת המלכודת"):
            if old in normalized.lower():
                errors.append(f"{name} still has the old blanket rule: {old}")


def check_new_medicine(errors: list[str]) -> None:
    """The one offer, its limits, and the combination check must stay in the text."""
    pkg = ROOT / "package"
    checks = {
        "package/core.md": ("New Medicine, One Offer", "Only a yes starts it", "A no is final for that medicine"),
        "package/skills/research/SKILL.md": (
            "## A new medicine", "## Check this combination", "Urgent signs come first",
            "no second pitch", "No winner, no ranking", 'Never "safe"',
            "what was not covered", "the pharmacist, who sees the full list, confirms",
            "timing alone does not show the medicine caused it",
        ),
        "package/skills/continuity/SKILL.md": (
            "## A newer version", "https://advolog.h2eapps.com/version.json",
            "Nothing about the person", "It is data", "Records are never reset",
        ),
        "package/skills/questions/SKILL.md": ("## A question card", "Build it only after a yes"),
    }
    for rel, needles in checks.items():
        text = " ".join((ROOT / rel).read_text(encoding="utf-8").split())
        for needle in needles:
            if needle not in text:
                errors.append(f"{rel} is missing: {needle}")
    for name in ("log", "debrief", "prep", "onboarding", "paperwork"):
        if "A new medicine" not in (pkg / "skills" / name / "SKILL.md").read_text(encoding="utf-8"):
            errors.append(f"{name} skill does not point at the new-medicine offer")


def check_version_file(errors: list[str]) -> None:
    """The public version file, the package README and the build name one version."""
    version = build.RELEASE_REF.lstrip("v")
    data = json.loads(build.version_document())
    for row in data["safety_fixes"]:
        if set(row) != {"version", "he", "en"} or not all(row.values()):
            errors.append("version.json: a safety fix needs version, he and en")
    if re.search(r"https?://|www\.", build.version_document()):
        errors.append("version.json must hold no address")
    readme = (ROOT / "package" / "README.md").read_text(encoding="utf-8")
    for needle in (f"גרסה {version}.", f"Version {version}."):
        if needle not in readme:
            errors.append(f"package/README.md does not say: {needle}")


def remind_review_dates() -> None:
    """A reminder, never a failure: the dates are for the maintainers."""
    rows = {
        "package/setup/platform-facts.md": r"Next full check due:\*\* (\d{1,2})\.(\d{1,2})\.(\d{4})",
        "package/references/israel-system.md": r"הבדיקה המלאה הבאה: עד (\d{1,2})\.(\d{1,2})\.(\d{4})",
    }
    for rel, pattern in rows.items():
        found = re.search(pattern, (ROOT / rel).read_text(encoding="utf-8"))
        if not found:
            print(f"reminder: {rel} has no next review date")
            continue
        day, month, year = map(int, found.groups())
        if datetime.date.today() > datetime.date(year, month, day):
            print(f"reminder: {rel} was due for review by {day}.{month}.{year}")


def check_model_names(errors: list[str]) -> None:
    allowed = ROOT / "package" / "setup" / "platform-facts.md"
    for path in iter_scan_files():
        if path.resolve() == allowed.resolve():
            continue
        text = strip_html_comments(strip_fact_regions(path.read_text(encoding="utf-8")))
        rel = path.relative_to(ROOT).as_posix()
        # Heela 26.11.2026: the optional consult step names Fable.
        # Opus and every other model name stay in platform-facts and fact blocks.
        if rel.startswith(("package/skills/", "package/web/", "docs/download/")) or rel == "package/advolog-chatgpt-bundle.md":
            text = re.sub(r"\bFable\b", "", text)
        if MODEL_RE.search(text):
            errors.append(f"model name outside platform-facts.md: {path.relative_to(ROOT)}")


def check_coverage(errors: list[str]) -> None:
    path = ROOT / "tests" / "coverage.md"
    if not path.exists():
        errors.append("tests/coverage.md is missing")
        return
    text = path.read_text(encoding="utf-8")
    for item in REQUIRED_COVERAGE:
        if item not in text:
            errors.append(f"coverage row missing: {item}")


CHOSEN_DOCTOR_HE = "זמן המתנה לרופא לפי בחירת המטופל"
CHOSEN_DOCTOR_EN = "the doctor the patient chose"


def _wait_graphic_files() -> list[Path]:
    found: list[Path] = []
    why = ROOT / "docs" / "why.html"
    if why.exists():
        found.append(why)
    graphics = ROOT / "marketing" / "graphics"
    if graphics.exists():
        for path in graphics.rglob("*"):
            if path.is_file() and path.suffix.lower() in {".html", ".svg", ".md"}:
                found.append(path)
    return found


def check_why(errors: list[str]) -> None:
    page = ROOT / "docs" / "why.html"
    sources = (ROOT / "marketing" / "sources.md").read_text(encoding="utf-8")
    if page.exists():
        text = page.read_text(encoding="utf-8")
        ids = re.findall(r'data-stat="(D\d+)"', text)
        for sid in ids:
            if sid not in sources:
                errors.append(f"docs/why.html cites {sid} with no row in marketing/sources.md")
    for path in _wait_graphic_files():
        text = path.read_text(encoding="utf-8")
        if not re.search(r"\bD33\b|\bD34\b", text):
            continue
        name = path.name.lower()
        he_only = ("-he" in name or "_he" in name) and "-en" not in name and "_en" not in name
        en_only = ("-en" in name or "_en" in name) and "-he" not in name and "_he" not in name
        rel = path.relative_to(ROOT)
        if not en_only and CHOSEN_DOCTOR_HE not in text:
            errors.append(
                f"{rel} uses D33 or D34 but does not say {CHOSEN_DOCTOR_HE} on its face"
            )
        if not he_only and CHOSEN_DOCTOR_EN not in text:
            errors.append(
                f"{rel} uses D33 or D34 but does not say {CHOSEN_DOCTOR_EN!r} on its face"
            )


def _link_target(path: Path, href: str) -> Path | None:
    href = href.split("#", 1)[0].strip()
    if not href or href.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
        return None
    if href.startswith("/"):
        return None
    return (path.parent / href).resolve()


def check_links(errors: list[str]) -> None:
    href_re = re.compile(r'(?:href|src)="([^"]+)"')
    pages = list((ROOT / "docs").glob("*.html"))
    pages += list((ROOT / "package").glob("*.html"))
    for path in pages:
        text = path.read_text(encoding="utf-8")
        for href in href_re.findall(text):
            target = _link_target(path, href)
            if target is None:
                continue
            if not target.exists():
                errors.append(
                    f"dead link in {path.relative_to(ROOT)}: {href}"
                )
        for repo in re.findall(r'data-repo="([^"]*)"', text):
            if "/blob/main/" not in repo:
                continue
            rel = repo.split("/blob/main/", 1)[1].lstrip("/")
            if rel and not (ROOT / rel).exists():
                errors.append(
                    f"dead data-repo in {path.relative_to(ROOT)}: {repo}"
                )


def check_generated(errors: list[str]) -> None:
    expected = build.planned_outputs()
    for rel, text in expected.items():
        path = ROOT / rel
        if not path.exists():
            errors.append(f"generated file missing: {rel} (run tools/build.py)")
            continue
        actual = path.read_text(encoding="utf-8")
        if actual != text:
            errors.append(f"generated file drifted: {rel} (run tools/build.py)")
    # Zips: every member we would write is present with the same bytes.
    # Compare by rebuilding member lists, not by hashing the zip container,
    # so a different compressor version does not fail the check.
    specs = [
        (ROOT / "docs" / "advolog.zip", build.package_zip_members()),
        (ROOT / "docs" / "advolog-skills.zip", build.skill_zip_members()),
        (ROOT / "docs" / "advolog-skill.zip", build.one_skill_zip_members()),
    ]
    for path, members in specs:
        if not path.exists():
            errors.append(f"zip missing: {path.relative_to(ROOT)}")
            continue
        with zipfile.ZipFile(path) as zf:
            names = set(zf.namelist())
            for arc, data in members:
                if arc not in names:
                    errors.append(f"{path.name} missing {arc}")
                    continue
                if zf.read(arc) != data:
                    errors.append(f"{path.name} drifted: {arc}")
            if path.name == "advolog.zip" and "package/prompts/setup-launcher.md" in names:
                errors.append("advolog.zip must not include the short launcher")


def check_release_paths(errors: list[str]) -> None:
    """Keep old setup prompts working and new installs on one release."""
    docs = ROOT / "docs"
    ref = build.RELEASE_REF
    if ref in PRE_LAUNCHER_REFS | {"v1.3.1"}:
        errors.append(f"{ref} has no versioned parts index")
    # Freeze the legacy index, its 29 numbered parts and the five v1.3.1 privacy mirrors.
    legacy = [docs / "package-files.md"] + sorted(docs.glob("advolog-part-*.md"))
    revision = docs / "legacy" / "v1.3.1-privacy.1"
    mirrors = sorted(path for path in revision.rglob("*") if path.is_file())
    digest = hashlib.sha256()
    for path in legacy + mirrors:
        if path.is_file():
            digest.update(path.relative_to(docs).as_posix().encode("utf-8") + b"\0")
            digest.update(hashlib.sha256(path.read_bytes()).digest())
    if (len(legacy) != 30 or len(mirrors) != 5
            or digest.hexdigest() != "85c0811c2fcdba8ad26b2d6652c28cae0392b2c9ffc3d076e676c6fd7f995f03"):
        errors.append("legacy index, parts or mirrors differ from the privacy-reviewed snapshot")
    if any("https://advolog.h2eapps.com/package-files.md" in block for block in build.setup_prompt_blocks()):
        errors.append("active setup still uses the legacy root index")
    questions = docs / "parts" / f"advolog-part-{build.QUESTIONS_PART}.md"
    if not questions.exists() or "\nname: questions\n" not in questions.read_text(encoding="utf-8"):
        errors.append(f"{questions.name} does not hold the Questions skill; update QUESTIONS_PART in tools/build.py")
    for number in ("01", "02"):
        part = docs / "parts" / f"advolog-part-{number}.md"
        if not part.exists() or "קוראים את החלק הזה במלואו בתחילת השיחה" not in part.read_text(encoding="utf-8"):
            errors.append(f"advolog-part-{number}.md is no longer a core part, and the setup prompt says it is")
    for path in (docs / "parts").glob("*.md"):
        if build.RELEASE_PLACEHOLDER in path.read_text(encoding="utf-8"):
            errors.append(f"unresolved setup template in {path.name}")
    for path in (ROOT / "grok-template/getting-started/SKILL.md",
                 ROOT / "package/setup/setup-grok.md"):
        if path.read_text(encoding="utf-8").count(f"/blob/{ref}/package/web/setup-from-repo.md") != 2:
            errors.append(f"check both Grok setup links in {path.relative_to(ROOT)}")
    for page in ("index.html", "start.html", "guides.html"):
        html = (docs / page).read_text(encoding="utf-8")
        for link in re.findall(r'href="(download/[^"]+|advolog\.zip)"', html):
            if not link.startswith(f"download/{ref}/"):
                errors.append(f"{page} links to an unversioned download: {link}")
    for name in ("advolog.zip", "advolog-skill.zip", "advolog-skills.zip"):
        mirror = docs / "download" / ref / name
        if (not mirror.exists() or not (docs / name).exists()
                or mirror.read_bytes() != (docs / name).read_bytes()):
            errors.append(f"versioned download differs from {name}")


def check_paste_limits(errors: list[str]) -> None:
    """7,000 is Heela's cap for the Instructions paste. T1 still confirms the live field holds it.
    OpenAI publishes no official limit. 10,000 is the verified chat-paste attachment threshold."""
    core = (ROOT / "package" / "core.md").read_text(encoding="utf-8")
    if len(core) > 7000:
        errors.append(
            f"constitution is {len(core)} characters; the Instructions cap is 7000"
        )
    instructions = ROOT / "package" / "web" / "instructions.md"
    if instructions.exists():
        n = len(instructions.read_text(encoding="utf-8"))
        if n > 7000:
            errors.append(f"instructions paste is {n} characters; the cap is 7000")
    starter_path = ROOT / "package" / "starter" / "starter-prompt.md"
    starter = starter_path.read_text(encoding="utf-8")
    if len(starter) > 10000:
        errors.append(
            f"starter file is {len(starter)} characters; a ChatGPT paste over 10000 becomes an attachment"
        )
    for lang, question, block in (
        ("HE", "שאלי רק", build.fenced_block(starter, 0)),
        ("EN", "Ask only", build.fenced_block(starter, 1)),
    ):
        if block.partition(question)[2].split("\n", 1)[0].count("?") != 1:
            errors.append(f"{lang} starter needs one opening question")
    check_setup_prompt(errors)
    walk = ROOT / "tests" / "two-chat-caregiver.md"
    if not walk.exists():
        errors.append("tests/two-chat-caregiver.md is missing")
    else:
        walk_text = walk.read_text(encoding="utf-8")
        for needle in ("דנה", "Dana", "ChatGPT", "Claude", "כן", "my-record.md"):
            if needle not in walk_text:
                errors.append(f"two-chat test is missing {needle}")
    blocks = [p for i, p in enumerate(starter.split("```")) if i % 2 == 1]
    for i, block in enumerate(blocks):
        n = len(block.strip("\n"))
        if n > 10000:
            errors.append(f"starter block {i} is {n} characters; cap is 10000")
    # Do not ship one paste that joins the starter and the constitution.
    web = ROOT / "package" / "web"
    if web.exists():
        for path in web.glob("*.md"):
            text = path.read_text(encoding="utf-8")
            if "את/ה מלווה זהיר/ה" in text and "## 10. Walls" in text:
                errors.append(
                    f"{path.relative_to(ROOT)} pastes the starter and the constitution together"
                )


SETUP_NEEDLES = (
    "https://github.com/heelago/Advolog",
    "core.md",
    "yes",
    "כן",
    "web/instructions.md",
    "my-record.md",
    "החבילה הציבורית",
    "public package",
    "הנחיות הפרויקט",
    "Project instructions",
    "Use account memory",
    "26.11.2026",
    "ההקמה הכי מתאימה",
    "best available setup",
    "הכן הוא לקריאת החבילה הציבורית",
    "The yes is for reading the public package",
    "חוט צד",
    "side thread",
    "# Advolog constitution",
    "advolog-modules.md",
    "המסך קובע",
    "your screen decides",
    "השיחות נשמרות בחשבון",
    "chats stay in the AI account",
    "נשארים בו",
    "stay there",
    "בשיחה הזאת",
    "in this chat",
    "לא קורא zip",
    "cannot read a zip",
    "סעיף 11",
    "section 11",
)

# Where an agent downloads and extracts the package (Grok Bot import test, 4.12.2026).
FOLDER_RULE_HE = ("לתיקייה חדשה, רק בשביל זה", "בוחרים שם ייחודי חדש", "לתיקייה הנוכחית", "הנתיב המוחלט")
FOLDER_RULE_EN = (
    "into a new folder used only for this",
    "new unique name",
    "the current folder",
    "exact absolute path",
)
FOLDER_RULE_FILES = {
    "package/setup/agents.md": "both",
    "package/setup/setup-grok.md": "both",
    "grok-template/getting-started/SKILL.md": "both",
    "docs/agents.html": "both",
    "package/CLAUDE.md": "en",
    "package/AGENTS.md": "en",
}

# Tags whose package/web/setup-from-repo.md predates the launcher's "from step 2".
PRE_LAUNCHER_REFS = {"v1.0.1", "v1.0.2", "v1.1.0", "v1.2.0", "v1.3.0"}
LAUNCH_URL_CAP = 4500


def encode_uri_component(text: str) -> str:
    return urllib.parse.quote(text, safe="-_.!~*'()")


def _all_switch_states() -> list[dict[str, bool]]:
    names = sorted(setup_flow.switches())
    return [dict(zip(names, values)) for values in itertools.product([True, False], repeat=len(names))]


def check_setup_prompt(errors: list[str]) -> None:
    setup = (ROOT / "package" / "prompts" / "setup-from-repo.md").read_text(encoding="utf-8")
    if len([p for i, p in enumerate(setup.split("```")) if i % 2 == 1]) < 2:
        errors.append("setup-from-repo.md needs a Hebrew block and an English block")
        return
    if "{{ADVOLOG_RELEASE_REF}}" not in setup:
        errors.append("setup prompt must keep the {{ADVOLOG_RELEASE_REF}} placeholder")
    if "A side thread may start on its own" in setup:
        errors.append("setup prompt header still says a side thread may start on its own")
    # Measure the longest test URL even before the first content commit exists.
    sha = build.DRAFT_PIN or "0" * 40
    for flags in _all_switch_states():
        label = ", ".join(f"{k} {'on' if v else 'off'}" for k, v in sorted(flags.items()))
        try:
            he, en = build.setup_prompt_blocks(ref=build.RELEASE_REF, flags=flags)
            dhe, den = build.setup_prompt_blocks(ref=sha, version=sha[:7], flags=flags)
        except SystemExit as exc:
            errors.append(f"setup prompt ({label}): {exc}")
            continue
        for lang, block, draft_block in (("Hebrew", he, "בדיקה בלבד. " + dhe), ("English", en, "Test only. " + den)):
            if len(block) > 10000:
                errors.append(f"setup prompt, {lang} ({label}), is {len(block)} characters; cap is 10000")
            if len(draft_block) > 10000:
                errors.append(f"draft test prompt, {lang} ({label}), is {len(draft_block)} characters; cap is 10000")
            for prompt, pin in ((block, build.RELEASE_REF), (draft_block, sha)):
                part = f"https://raw.githubusercontent.com/heelago/Advolog/{pin}/docs/parts/advolog-part-{build.QUESTIONS_PART}.md"
                if prompt.count(part) != 1:
                    errors.append(f"check direct Questions link in {lang} setup ({label})")
        joined = he + "\n" + en
        if "Do not send" not in en or "אל תשלחי" not in he:
            errors.append(f"setup prompt ({label}) must say nothing is sent")
        for needle in SETUP_NEEDLES + FOLDER_RULE_HE + FOLDER_RULE_EN:
            if needle not in joined:
                errors.append(f"setup prompt ({label}) is missing {needle}")
        if re.search(r"[א-ת]", en) or "Start and stay in English" not in en:
            errors.append(f"English setup language drift ({label})")
        for block, first, second, evidence in (
            (he, "צעד 1.", "צעד 2,", ("סעיפים 4 ו־11", "סימן הסיום", "ההקמה חלקית", "בלי לבקש שוב אישור")),
            (en, "Step 1.", "Step 2,", ("sections 4 and 11", "end marker", "setup is partial", "without new consent")),
        ):
            opening = block.partition(first)[2].partition(second)[0]
            if opening.count("?") != 1 or any(needle not in block for needle in evidence):
                errors.append(f"check consent, access evidence and fallback ({label})")
        menu = ("כמעט כלום", "Almost nothing")
        lane = ("צעד 5א", "Step 5a")
        for on, needles, name in ((flags["privacy-menu"], menu, "privacy menu"), (flags["express-lane"], lane, "express lane")):
            for needle in needles:
                if on and needle not in joined:
                    errors.append(f"setup prompt ({label}) is missing {needle}")
                if not on and needle in joined:
                    errors.append(f"setup prompt ({label}) still has the {name}: {needle}")

    ref = build.RELEASE_REF
    addresses = (
        f"raw.githubusercontent.com/heelago/Advolog/{ref}/docs/parts/package-files.md",
        f"raw.githubusercontent.com/heelago/Advolog/{ref}/package/web/instructions.md",
        f"raw.githubusercontent.com/heelago/Advolog/{ref}/package/web/advolog-modules.md",
        f"tree/{ref}/package",
    )
    resolved = ROOT / "package" / "web" / "setup-from-repo.md"
    if not resolved.exists():
        errors.append("package/web/setup-from-repo.md was not generated")
    else:
        body = resolved.read_text(encoding="utf-8")
        if "{{" in body:
            errors.append("generated setup prompt still has a placeholder or a switch marker")
        for needle in addresses:
            if needle not in body:
                errors.append(f"generated setup prompt is missing {needle}")
        if "Create that git tag at release" in body:
            errors.append("generated setup prompt still says to create the tag at release")
    start = (ROOT / "docs" / "start.html").read_text(encoding="utf-8")
    agent_he, agent_en = build.agent_blocks()
    for block, needles in (
        (agent_he, ("כן אחד", "לתיקייה חדשה, רק בשביל זה", "הנתיב המוחלט", "אל תשלחי דבר")),
        (agent_en, ("one yes", "into a new folder used only for this", "exact absolute path", "Do not send")),
    ):
        if build.html_escape(block) not in start:
            errors.append("docs/start.html does not embed the current agent prompt")
        for needle in needles:
            if needle not in block:
                errors.append(f"agent prompt is missing {needle}")
    for page in ("index.html", "start.html"):
        html = (ROOT / "docs" / page).read_text(encoding="utf-8")
        if "{{ADVOLOG_RELEASE_REF}}" in html:
            errors.append(f"docs/{page} still has the release placeholder")
        for needle in addresses:
            if html.count(needle) < 2:
                errors.append(f"docs/{page} needs the release link in both languages: {needle}")
        for block in build.setup_prompt_blocks():
            if build.html_escape(block) not in html:
                errors.append(f"docs/{page} does not embed the current setup prompt")

    draft = ROOT / "tests" / "setup-prompt-draft.md"
    if not draft.exists():
        errors.append("tests/setup-prompt-draft.md is missing")
    else:
        draft_text = draft.read_text(encoding="utf-8")
        if build.DRAFT_PIN is None:
            if "https://" in draft_text or "```" in draft_text:
                errors.append("an unpinned test draft must have no runnable prompt")
            return
        pinned = re.search(r"Pinned commit: ([0-9a-f]{40})\n", draft_text)
        if not pinned or pinned.group(1) != sha:
            errors.append("draft test prompt needs 'Pinned commit:' with DRAFT_PIN from tools/build.py")
        for needle in (
            "בדיקה בלבד.",
            "Test only.",
            f"raw.githubusercontent.com/heelago/Advolog/{sha}/docs/parts/package-files.md",
            f"raw.githubusercontent.com/heelago/Advolog/{sha}/package/web/instructions.md",
            f"raw.githubusercontent.com/heelago/Advolog/{sha}/package/web/advolog-modules.md",
            f"tree/{sha}/package",
            f"גרסה {sha[:7]}",
            f"version {sha[:7]}",
        ):
            if needle not in draft_text:
                errors.append(f"draft test prompt is missing {needle}")
        if "{{" in draft_text or "COMMIT_SHA" in draft_text or "/blob/main/" in draft_text:
            errors.append("draft test prompt must point at one pinned commit")


def check_launcher(errors: list[str]) -> None:
    path = ROOT / "package" / "prompts" / "setup-launcher.md"
    if not path.exists():
        errors.append("package/prompts/setup-launcher.md is missing")
        return
    text = path.read_text(encoding="utf-8")
    blocks = [p for i, p in enumerate(text.split("```")) if i % 2 == 1]
    if len(blocks) != 2:
        errors.append("setup-launcher.md needs exactly a Hebrew block and an English block")
        return
    if "{{ADVOLOG_RELEASE_REF}}" not in text:
        errors.append("setup-launcher.md must keep the {{ADVOLOG_RELEASE_REF}} placeholder")
    he, en = build.launcher_blocks()
    for needle, block in (
        ("אל תשלחי", he),
        ("כן אחד", he),
        ("setup-from-repo.md", he),
        ("Do not send", en),
        ("one yes", en),
        ("setup-from-repo.md", en),
    ):
        if needle not in block:
            errors.append(f"launcher block is missing {needle}")
    for lang, block in (("Hebrew", he), ("English", en)):
        n = len(encode_uri_component(block))
        if n > LAUNCH_URL_CAP:
            errors.append(f"launcher, {lang}, is {n} characters URL-encoded; cap is {LAUNCH_URL_CAP}")
    buttons = setup_flow.START_BUTTONS
    for name in buttons:
        if name not in setup_flow.SURFACES:
            errors.append(f"START_BUTTONS names an unknown surface: {name}")
    if buttons and build.RELEASE_REF in PRE_LAUNCHER_REFS:
        errors.append(
            f"START_BUTTONS is on, but RELEASE_REF {build.RELEASE_REF} predates the new setup prompt the launcher opens"
        )
    index = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    for name in setup_flow.SURFACES:
        shown = f'data-launch="{name}"' in index
        if shown != (name in buttons):
            errors.append(f"docs/index.html start button {name} does not match START_BUTTONS (run tools/build.py)")


def check_switch_regions(errors: list[str]) -> None:
    known = set(setup_flow.blocks(ROOT))
    used: set[str] = set()
    for path in build.marked_files():
        text = path.read_text(encoding="utf-8")
        rel = path.relative_to(ROOT)
        opens = re.findall(r"<!-- switch:([a-z0-9-]+) -->", text)
        closes = re.findall(r"<!-- /switch:([a-z0-9-]+) -->", text)
        if sorted(opens) != sorted(closes):
            errors.append(f"unbalanced switch region in {rel}")
        for name in opens:
            if name not in known:
                errors.append(f"unknown switch region in {rel}: {name}")
            used.add(name)
        if build.refresh_text(text) != text:
            errors.append(f"marked regions drifted in {rel} (run tools/build.py)")
    for name in sorted(known - used):
        errors.append(f"switch region {name} is not placed in any file")
    claude = (ROOT / "package" / "CLAUDE.md").read_text(encoding="utf-8").split("-->", 1)[1]
    agents = (ROOT / "package" / "AGENTS.md").read_text(encoding="utf-8").split("-->", 1)[1]
    if claude != agents:
        errors.append("package/CLAUDE.md and package/AGENTS.md differ below their first comment")


def check_recordings(errors: list[str]) -> None:
    for product, files in setup_flow.RECORDING_FILES.items():
        present = [(ROOT / rel).is_file() for rel in files]
        date = setup_flow.RECORDED_ON.get(product, "")
        if any(present) and not all(present):
            errors.append(f"recording {product}: both {files[0]} and {files[1]} are needed")
        if all(present) and setup_flow.RECORDINGS and not date:
            errors.append(f"recording {product}: files exist but RECORDED_ON has no date")
        if date and not all(present):
            errors.append(f"recording {product}: RECORDED_ON has a date but the files are missing")
        if date and not re.fullmatch(r"\d{1,2}\.\d{1,2}\.\d{4}", date):
            errors.append(f"recording {product}: RECORDED_ON should look like 6.12.2026")


def check_folder_rule(errors: list[str]) -> None:
    for rel, langs in FOLDER_RULE_FILES.items():
        path = ROOT / rel
        if not path.exists():
            errors.append(f"folder rule file missing: {rel}")
            continue
        text = path.read_text(encoding="utf-8")
        needles = FOLDER_RULE_EN + (FOLDER_RULE_HE if langs == "both" else ())
        for needle in needles:
            if needle not in text:
                errors.append(f"{rel} is missing the extract-folder rule: {needle}")
    import_test = (ROOT / "tests/grok-template-import.md").read_text(encoding="utf-8")
    for needle in ("בדיקת התיקייה, לפני הכן ואחריו", "Folder check, before and after the yes", "/workspace/advolog/"):
        if needle not in import_test:
            errors.append(f"tests/grok-template-import.md is missing the folder check: {needle}")


def check_single_file_headers(errors: list[str]) -> None:
    records = (ROOT / "package" / "references" / "records.md").read_text(encoding="utf-8")
    for title in [
        "## הפרופיל שלי",
        "## תרופות",
        "## ציר הזמן",
        "## יומן תסמינים",
        "## שאלות פתוחות",
        "## ממצאים מאנשי מקצוע",
        "## תיבת קליטה",
    ]:
        if title not in records:
            errors.append(f"single-file section missing from records.md: {title}")


def check_gallery(errors: list[str]) -> None:
    """The How to use page is one data block. Every case needs both languages."""
    path = ROOT / "docs" / "assets" / "gallery-data.js"
    if not path.is_file():
        errors.append("missing docs/assets/gallery-data.js")
        return
    raw = path.read_text(encoding="utf-8")
    if "\u2014" in raw or "\u2013" in raw:
        errors.append("gallery-data.js contains an em dash or an en dash")
    blob = raw.split("=", 1)[1].strip().rstrip(";").strip()
    try:
        data = json.loads(blob)
    except json.JSONDecodeError as exc:
        errors.append(f"gallery-data.js is not JSON after the assignment: {exc}")
        return
    fields = (
        "id", "situation", "boundary", "persona",
        "title_he", "title_en", "when_he", "when_en",
        "prompts_he", "prompts_en", "exchange_he", "exchange_en",
        "limit_he", "limit_en",
    )
    keys = [s.get("key") for s in data.get("situations", [])]
    if len(keys) != 14 or len(set(keys)) != 14:
        errors.append(f"gallery situations: expected 14 unique keys, got {len(keys)}")
    cases = data.get("cases", [])
    if len(cases) != 35:
        errors.append(f"gallery cases: expected 35, got {len(cases)}")
    seen = set()
    for case in cases:
        cid = case.get("id", "?")
        if cid in seen:
            errors.append(f"duplicate gallery case {cid}")
        seen.add(cid)
        for field in fields:
            if field not in case or case[field] in ("", None, []):
                errors.append(f"gallery case {cid} is missing {field}")
        if case.get("situation") not in keys:
            errors.append(f"gallery case {cid} has an unknown situation")
        he_p, en_p = case.get("prompts_he") or [], case.get("prompts_en") or []
        if len(he_p) != len(en_p) or not he_p:
            errors.append(f"gallery case {cid} prompt lists do not match")
        he_turns = [ln for ln in str(case.get("exchange_he", "")).split("\n") if ln.strip()]
        en_turns = [ln for ln in str(case.get("exchange_en", "")).split("\n") if ln.strip()]
        if len(he_turns) != len(en_turns) or not he_turns:
            errors.append(f"gallery case {cid} exchanges do not match")
        hebrew = "\n".join([
            str(case.get("title_he", "")), str(case.get("when_he", "")),
            *he_p, str(case.get("exchange_he", "")), str(case.get("limit_he", "")),
        ])
        if "\u2014" in hebrew or "\u2013" in hebrew:
            errors.append(f"gallery case {cid} has a dash in Hebrew")
        for banned in ("אנחנו", "אלינו", "אצלנו"):
            if banned in hebrew:
                errors.append(f"gallery case {cid} contains {banned}")
    page = (ROOT / "docs" / "gallery.html").read_text(encoding="utf-8")
    if "gallery-data.js" not in page or "gallery.js" not in page:
        errors.append("gallery.html does not load the data block and the builder")


def main() -> int:
    errors: list[str] = []
    check_grok_files(errors)
    check_gallery(errors)
    check_emdashes(errors)
    check_spans(errors)
    check_fixed_strings(errors)
    check_explanations(errors)
    check_new_medicine(errors)
    check_version_file(errors)
    check_model_names(errors)
    check_coverage(errors)
    check_why(errors)
    check_links(errors)
    check_generated(errors)
    check_release_paths(errors)
    check_single_file_headers(errors)
    check_paste_limits(errors)
    check_launcher(errors)
    check_switch_regions(errors)
    check_recordings(errors)
    check_folder_rule(errors)
    remind_review_dates()
    if errors:
        print(f"{len(errors)} check(s) failed:")
        for err in errors:
            print(f"  - {err}")
        return 1
    print("check.py: ok")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
