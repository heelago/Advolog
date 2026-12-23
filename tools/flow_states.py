#!/usr/bin/env python3
"""Run the build and the check in every setup-flow switch state. Plain Python.

    python3 tools/flow_states.py

Each state runs in a temporary copy of the repository, so this tree is never
edited. A state passes when the build succeeds and check.py prints
"check.py: ok". The final two scenarios must reject releases that lack the
parts index or launcher support for the expected reason.
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# name, setup_flow.py overrides, RELEASE_REF or None, dummy recordings, expected to pass
STATES = [
    ("default", {}, None, False, True),
    ("express-lane off", {"EXPRESS_LANE": "False"}, None, False, True),
    ("privacy-menu off", {"PRIVACY_MENU": "False"}, None, False, True),
    ("recordings off", {"RECORDINGS": "False"}, None, False, True),
    (
        "recordings on, with media and a date",
        {"RECORDED_ON": '{"claude": "6.12.2026", "chatgpt": "6.12.2026"}'},
        None,
        True,
        True,
    ),
    (
        "all three off",
        {"EXPRESS_LANE": "False", "PRIVACY_MENU": "False", "RECORDINGS": "False"},
        None,
        False,
        True,
    ),
    ("start buttons on, candidate", {"START_BUTTONS": '("claude", "chatgpt")'}, None, False, True),
    ("v1.3.1 lacks the versioned parts index (refused)", {}, "v1.3.1", False, False),
    ("start buttons on, RELEASE_REF v1.3.0 (refused)", {"START_BUTTONS": '("claude", "chatgpt")'}, "v1.3.0", False, False),
]


def set_assignment(path: Path, name: str, value: str) -> None:
    text = path.read_text(encoding="utf-8")
    pattern = re.compile(rf"^{name}(: [^=]+)? = .*$", re.M)
    if len(pattern.findall(text)) != 1:
        raise SystemExit(f"{path.name}: expected one assignment to {name}")
    text = pattern.sub(lambda m: f"{name}{m.group(1) or ''} = {value}", text)
    path.write_text(text, encoding="utf-8")


def run_state(name: str, overrides: dict, ref: str | None, media: bool) -> tuple[bool, str]:
    with tempfile.TemporaryDirectory(prefix="advolog-flow-") as tmp:
        work = Path(tmp) / "repo"
        shutil.copytree(ROOT, work, ignore=shutil.ignore_patterns(".git", "__pycache__", "*.pyc"))
        for key, value in overrides.items():
            set_assignment(work / "tools" / "setup_flow.py", key, value)
        if ref:
            set_assignment(work / "tools" / "build.py", "RELEASE_REF", f'"{ref}"')
            # Keep both Grok sources and the package README aligned so only the intended gate can fail.
            for rel in ("grok-template/getting-started/SKILL.md", "package/setup/setup-grok.md"):
                path = work / rel
                path.write_text(re.sub(r"v\d+\.\d+\.\d+", ref, path.read_text(encoding="utf-8")),
                                encoding="utf-8")
            readme = work / "package/README.md"
            readme.write_text(re.sub(r"\d+\.\d+\.\d+", ref.lstrip("v"), readme.read_text(encoding="utf-8")),
                              encoding="utf-8")
        if media:
            (work / "docs" / "media").mkdir(parents=True, exist_ok=True)
            for product in ("claude", "chatgpt"):
                (work / "docs" / "media" / f"setup-{product}.mp4").write_bytes(b"dummy")
                (work / "docs" / "media" / f"setup-{product}.png").write_bytes(b"dummy")
        build = subprocess.run([sys.executable, "tools/build.py"], cwd=work, capture_output=True, text=True)
        if build.returncode != 0:
            return False, "build failed: " + (build.stderr or build.stdout).strip().splitlines()[-1]
        check = subprocess.run([sys.executable, "tools/check.py"], cwd=work, capture_output=True, text=True)
        out = (check.stdout + check.stderr).strip()
        if check.returncode == 0 and "check.py: ok" in out:
            return True, "build ok, check.py: ok"
        lines = [line for line in out.splitlines() if line.strip()]
        return False, "check failed: " + " | ".join(lines[:4])


def main() -> int:
    wrong = 0
    for name, overrides, ref, media, expected in STATES:
        ok, detail = run_state(name, overrides, ref, media)
        passed = ok == expected
        if not expected:
            reason = ("predates the new setup prompt" if overrides.get("START_BUTTONS")
                      else "has no versioned parts index")
            passed = passed and reason in detail
        verdict = "as expected" if passed else "UNEXPECTED"
        if not passed:
            wrong += 1
        print(f"{'PASS' if passed else 'FAIL'}  {name}: {detail} ({verdict})")
    print("flow_states: ok" if not wrong else f"flow_states: {wrong} unexpected result(s)")
    return 1 if wrong else 0


if __name__ == "__main__":
    sys.exit(main())
