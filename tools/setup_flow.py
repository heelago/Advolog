"""Setup-flow switches. Plain Python, no dependencies.

The three switches below are on (4.12.2026). Flip one value here, then run

    python3 tools/build.py
    python3 tools/check.py

Every on and off state builds and passes check.py. tools/flow_states.py runs
each state in a scratch copy and reports. Nothing else needs editing to flip a
switch: the build rewrites every marked region from this file.

Where a switch shows up:
- the setup prompt, package/prompts/setup-from-repo.md, in {{#name}} sections
- site and guide copy, between <!-- switch:NAME --> and <!-- /switch:NAME -->
"""

from __future__ import annotations

from pathlib import Path

# ---------------------------------------------------------------------------
# The switches
# ---------------------------------------------------------------------------

# Express lane: "start right here, in this chat", with the constitution read
# or pasted in full. Off removes the path question (step 4) and step 5a, and
# keeps the standing rule in package/CLAUDE.md and AGENTS.md word for word.
EXPRESS_LANE = True

# Privacy menu: three choices for how much to share, before any health detail.
# Off: one skippable training step for everyone, with no menu.
PRIVACY_MENU = True

# Recordings: two silent screen recordings on docs/start.html. On, with no
# media files yet, leaves an empty slot and changes nothing a reader sees.
# A figure appears only when both files for a product exist and its date is set.
RECORDINGS = True
RECORDED_ON = {"claude": "", "chatgpt": ""}  # e.g. "6.12.2026", set with the files

# Start buttons (?q= links), per surface: () or ("claude",) or ("claude", "chatgpt").
# Only where test group Q passed, and only when tools/build.py RELEASE_REF is a
# tag whose package/web/setup-from-repo.md is this new prompt. check.py refuses
# the buttons while RELEASE_REF is v1.3.0 or older.
START_BUTTONS: tuple[str, ...] = ()

# ---------------------------------------------------------------------------

SURFACES = {
    "claude": {
        "base": "https://claude.ai/new",
        "class": "btn brass",
        "he": "להתחיל ב־Claude",
        "en": "Start in Claude",
    },
    "chatgpt": {
        "base": "https://chatgpt.com/",
        "class": "btn line",
        "he": "להתחיל ב־ChatGPT",
        "en": "Start in ChatGPT",
    },
}

RECORDING_FILES = {
    "claude": ("docs/media/setup-claude.mp4", "docs/media/setup-claude.png"),
    "chatgpt": ("docs/media/setup-chatgpt.mp4", "docs/media/setup-chatgpt.png"),
}


def switches() -> dict[str, bool]:
    """Names used in {{#name}} sections of the setup prompt."""
    return {
        "express-lane": EXPRESS_LANE,
        "privacy-menu": PRIVACY_MENU,
    }


def recording_ready(root: Path, product: str) -> bool:
    return RECORDINGS and bool(RECORDED_ON.get(product)) and all(
        (root / rel).is_file() for rel in RECORDING_FILES[product]
    )


def _pick(tt: str, tf: str, ft: str, ff: str) -> str:
    """By (PRIVACY_MENU, EXPRESS_LANE)."""
    return {
        (True, True): tt,
        (True, False): tf,
        (False, True): ft,
        (False, False): ff,
    }[(PRIVACY_MENU, EXPRESS_LANE)]


def _pair(he: str, en: str) -> str:
    return f'<span class="he">{he}</span><span class="en">{en}</span>'


# ---------------------------------------------------------------------------
# Both questions: copy that counts the questions after the yes
# ---------------------------------------------------------------------------

def _get_intro() -> str:
    he_mid = _pick(
        "אחר כך שואלים כמה לשתף, ואיפה להתחיל.",
        "אחר כך שואלים כמה לשתף.",
        "אחר כך שואלים איפה להתחיל.",
        "",
    )
    en_mid = _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )
    he = f"שיחה חדשה ב־Claude או ב־ChatGPT. עונים כן, והעוזרת קוראת את החבילה הציבורית. {he_mid}".strip()
    en = f"A new chat in Claude or ChatGPT. You answer yes, and the assistant reads the public package. {en_mid}".strip()
    return _pair(he, en)


def _start_questions_he() -> str:
    return _pick(
        "אחר כך שואלים כמה לשתף ואיפה להתחיל.",
        "אחר כך שואלים כמה לשתף.",
        "אחר כך שואלים איפה להתחיל.",
        "",
    )


def _start_questions_en() -> str:
    return _pick(
        "Then you are asked how much to share and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _readme_he() -> str:
    return _pick(
        "אחר כך שואלים כמה לשתף, ואיפה להתחיל.",
        "אחר כך שואלים כמה לשתף.",
        "אחר כך שואלים איפה להתחיל.",
        "",
    )


def _readme_en() -> str:
    return _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _package_readme_he() -> str:
    return _pick(
        "אחר כך שואלים כמה לשתף ואיפה להתחיל.",
        "אחר כך שואלים כמה לשתף.",
        "אחר כך שואלים איפה להתחיל.",
        "",
    )


def _package_readme_en() -> str:
    return _pick(
        "Then you are asked how much to share and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _setup_claude_he() -> str:
    return _pick(
        "אחר כך שואלים כמה לשתף, ואיפה להתחיל.",
        "אחר כך שואלים כמה לשתף.",
        "אחר כך שואלים איפה להתחיל.",
        "",
    )


def _setup_claude_en() -> str:
    return _pick(
        "then asks how much you want to share and where to start",
        "then asks how much you want to share",
        "then asks where to start",
        "then sets up a project with you",
    )


def _matrix_he() -> str:
    # Live-run notes stay in tests/setup-flow.md. This public matrix does not
    # say a path was not run.
    return "\n"


def _matrix_en() -> str:
    return "\n"


# ---------------------------------------------------------------------------
# Privacy menu
# ---------------------------------------------------------------------------

def _start_privacy() -> str:
    if PRIVACY_MENU:
        he = (
            "אפשר לשתף כמעט כלום, או תסמינים והערות, או גם תוצאות ומכתבים. אפשר לדלג. "
            "אם המסך אצלכם נראה אחרת, המסך קובע."
        )
        en = (
            "You can share almost nothing, or symptoms and notes, or results and letters too. "
            "You can skip it. If your screen looks different, your screen decides."
        )
    else:
        he = (
            "לפני בריאות: אפשר לבטל אימון על השיחות, ולחתוך את מספר הזהות לפני העלאה. אפשר לדלג. "
            "אם המסך אצלכם נראה אחרת, המסך קובע."
        )
        en = (
            "Before health details: you can turn off training on chats, and crop the ID number "
            "before an upload. You can skip it. If your screen looks different, your screen decides."
        )
    return f"\n<li>{_pair(he, en)}</li>\n"


# ---------------------------------------------------------------------------
# Express lane
# ---------------------------------------------------------------------------

def _start_path() -> str:
    if not EXPRESS_LANE:
        return ""
    he = (
        "אפשר להתחיל כאן בשיחה או בפרויקט, ולעבור לפרויקט אחר כך."
    )
    en = (
        "You can start here in the chat or in a project, and move to a project later."
    )
    return f"\n<li>{_pair(he, en)}</li>\n"


def _guides_he() -> str:
    if EXPRESS_LANE:
        return "העוזרת שואלת אם לקרוא את החבילה, ואחר כך כמה לשתף ואיפה להתחיל."
    return "העוזרת שואלת אם לקרוא את החבילה, ואחר כך מקימה פרויקט."


def _guides_en() -> str:
    if EXPRESS_LANE:
        return "The assistant asks whether to read the package, then how much to share and where to start."
    return "The assistant asks whether to read the package, then sets up a project."


EXPRESS_RULE_OFF = "Do not begin onboarding in a chat that will not keep those instructions."
EXPRESS_RULE_ON = (
    "Do not begin onboarding in a chat that will not keep those instructions, unless the person "
    "chose to start in that chat and the constitution was read or pasted there in full."
)


# ---------------------------------------------------------------------------
# Start buttons
# ---------------------------------------------------------------------------

def _start_buttons() -> str:
    if not START_BUTTONS:
        return ""
    links = []
    for name in START_BUTTONS:
        s = SURFACES[name]
        links.append(
            f'  <a class="{s["class"]}" data-launch="{name}" href="{s["base"]}" target="_blank" rel="noopener">'
            f'<span class="he">{s["he"]}</span><span class="en">{s["en"]}</span></a>'
        )
    if len(START_BUTTONS) == 1:
        product = "Claude" if START_BUTTONS[0] == "claude" else "ChatGPT"
        he_open = f"הכפתור פותח שיחה חדשה ב־{product}, עם הנחיה קצרה שכבר כתובה בתיבה."
        en_open = f"The button opens a new chat in {product} with a short instruction already written in the box."
    else:
        he_open = "הכפתור פותח שיחה חדשה, עם הנחיה קצרה שכבר כתובה בתיבה."
        en_open = "The button opens a new chat with a short instruction already written in the box."
    he = (
        f"{he_open} קוראים אותה ושולחים. אם התיבה ריקה, או שהתבקשתם להתחבר והטקסט נעלם, "
        "חוזרים לכאן ומעתיקים את ההנחיה בכפתור שלמטה. הפרטיות היא כמו בהדבקה ביד, לא יותר ולא פחות."
    )
    en = (
        f"{en_open} Read it and send it. If the box is empty, or you were asked to sign in and the text "
        "is gone, come back here and copy the instruction with the button below. Privacy is the same as "
        "pasting by hand, no more and no less."
    )
    return (
        "\n"
        '<div class="copybar" id="launchbar">\n'
        + "\n".join(links)
        + "\n</div>\n"
        f'<p class="muted small">{_pair(he, en)}</p>\n'
        '<pre id="launchHe" hidden><!-- embed:launcher-he -->\n<!-- /embed:launcher-he --></pre>\n'
        '<pre id="launchEn" hidden><!-- embed:launcher-en -->\n<!-- /embed:launcher-en --></pre>\n'
    )


# ---------------------------------------------------------------------------
# Recordings
# ---------------------------------------------------------------------------

RECORDING_CAPTIONS = {
    "claude": (
        "הלחיצות בפרויקט Claude, בלי קול: פרויקט חדש, הדבקת ההנחיות, העלאת הקובץ. "
        "צולם ב־{date} בחשבון בדיקה, עם שם פרויקט מומצא. אם המסך אצלכם נראה אחרת, המסך קובע.",
        "The clicks in a Claude project, no sound: a new project, pasting the instructions, uploading "
        "the file. Recorded on {date} on a test account, with an invented project name. If your screen "
        "looks different, your screen decides.",
    ),
    "chatgpt": (
        "הלחיצות בפרויקט ChatGPT, בלי קול: פרויקט חדש, הדבקת ההנחיות, העלאת הקובץ. "
        "צולם ב־{date} בחשבון בדיקה, עם שם פרויקט מומצא. אם המסך אצלכם נראה אחרת, המסך קובע.",
        "The clicks in a ChatGPT project, no sound: a new project, pasting the instructions, uploading "
        "the file. Recorded on {date} on a test account, with an invented project name. If your screen "
        "looks different, your screen decides.",
    ),
}


def _recording(root: Path, product: str) -> str:
    if not RECORDINGS:
        return ""
    video, poster = (Path(p).relative_to("docs").as_posix() for p in RECORDING_FILES[product])
    if not recording_ready(root, product):
        return (
            f"<!-- Recording slot, {product}: empty until {RECORDING_FILES[product][0]} and "
            f"{RECORDING_FILES[product][1]} exist and RECORDED_ON in tools/setup_flow.py has a date. "
            "Shot list: docs/video-spec.md. -->"
        )
    date = RECORDED_ON[product]
    he, en = (c.format(date=date) for c in RECORDING_CAPTIONS[product])
    return (
        "\n"
        '<figure class="shot screen" style="border-style:solid">\n'
        f'  <video src="{video}" poster="{poster}" muted loop playsinline controls preload="none" width="640"></video>\n'
        f'  <figcaption class="small">{_pair(he, en)}</figcaption>\n'
        "</figure>\n"
    )


def _recordings_link(root: Path, lang: str) -> str:
    if not any(recording_ready(root, p) for p in RECORDING_FILES):
        return ""
    if lang == "he":
        return " סרטון קצר של הלחיצות: בעמוד עשר הדקות הראשונות."
    return " A short video of the clicks is on the first ten minutes page."


# ---------------------------------------------------------------------------

def blocks(root: Path) -> dict[str, str]:
    """Region name -> body, for <!-- switch:NAME --> ... <!-- /switch:NAME -->."""
    return {
        # both questions
        "flow-get-intro": _get_intro(),
        "flow-start-questions-he": _start_questions_he(),
        "flow-start-questions-en": _start_questions_en(),
        "flow-readme-he": _readme_he(),
        "flow-readme-en": _readme_en(),
        "flow-package-readme-he": _package_readme_he(),
        "flow-package-readme-en": _package_readme_en(),
        "flow-setup-claude-he": _setup_claude_he(),
        "flow-setup-claude-en": _setup_claude_en(),
        "flow-matrix-he": _matrix_he(),
        "flow-matrix-en": _matrix_en(),
        # privacy menu
        "privacy-start": _start_privacy(),
        # express lane
        "express-start": _start_path(),
        "express-faq-he": "אפשר להתחיל באותה שיחה, בלי פרויקט. " if EXPRESS_LANE else "",
        "express-faq-en": "You can start in that same chat, with no project. " if EXPRESS_LANE else "",
        "express-guides-he": _guides_he(),
        "express-guides-en": _guides_en(),
        "express-rule": EXPRESS_RULE_ON if EXPRESS_LANE else EXPRESS_RULE_OFF,
        # start buttons
        "buttons-launchbar": _start_buttons(),
        # recordings
        "recordings-claude": _recording(root, "claude"),
        "recordings-chatgpt": _recording(root, "chatgpt"),
        "recordings-link-he": _recordings_link(root, "he"),
        "recordings-link-en": _recordings_link(root, "en"),
    }
