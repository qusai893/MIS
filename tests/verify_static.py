#!/usr/bin/env python3
"""Static quality gate: line limits, Zero Palette, UTF-8, tokens, and RTL/a11y checks."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

EXPECTED_MAX_LINES = 350
WARN_LINES = 300

INSTALLER_RE = re.compile(r"^apply_batch_\d+\.py$")
BATCH_PENDING_ASSETS = {
    "js/data/lecture3-part1.js", "js/data/lecture3-part2.js",
    "js/data/quiz-lecture3.js", "js/data/flashcards.js",
    "js/components/diagrams-l3.js", "js/components/lecture-view.js",
    "js/components/quiz-engine.js", "js/components/quiz-view.js",
    "js/components/search-modal.js", "js/app.js",
}
BATCH_2_ASSETS = {
    "css/erd.css", "css/quiz.css", "js/data/lecture1.js",
    "js/data/quiz-lecture1.js", "js/components/blocks.js",
    "js/components/header.js", "js/components/toc.js",
    "js/components/diagrams-l1.js",
}
BATCH_3_ASSETS = {
    "js/data/lecture2.js", "js/data/lecture2-pcc-data.js",
    "js/components/diagrams-l2-glossary.js", "js/components/erd-viewer.js",
    "js/data/quiz-lecture2.js",
}

TEXT_EXTS = {".html", ".css", ".js", ".py", ".md"}
HEX_COLOR_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
COLOR_FN_RE = re.compile(r"\b(?:rgba?|hsla?)\s*\(")
TAILWIND_RE = re.compile(r"\b(?:slate|red|blue|gray|zinc|emerald|amber|indigo)-\d{2,3}\b")
LAZY_RE = re.compile(r"(TODO:\s*Implement|//\s*باقي الكود|Existing code remains)")
UNSAFE_TEMPLATE_RE = re.compile(r"new\s+RegExp\s*\(\s*`[^`]*\\\?")
CSS_VAR_DEF_RE = re.compile(r"(--[a-zA-Z0-9-]+)\s*:")
CSS_VAR_USE_RE = re.compile(r"var\(\s*(--[a-zA-Z0-9-]+)")
HTML_REF_RE = re.compile(r'(?:src|href)="(?!https?://|#)([^"]+)"')
BODY_TAG_TEXT_RE = re.compile(r"<(?:span|button|label|a|h[1-6]|p)\b[^>]*>([^<]*[\u0600-\u06FFa-zA-Z]+[^<]*)</")


def allowed_pending(phase: int) -> set[str]:
    if phase >= 5:
        return set()
    items = set(BATCH_PENDING_ASSETS)
    if phase < 3:
        items |= BATCH_3_ASSETS
    if phase < 2:
        items |= BATCH_2_ASSETS
    return items


def collect_files(root: Path) -> list[Path]:
    result: list[Path] = []
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        if any(p in {".backups", "__pycache__", ".git", "node_modules"} for p in path.parts):
            continue
        if path.parent.resolve() == root.resolve() and (
            INSTALLER_RE.fullmatch(path.name) or path.name == "project_code.md"
        ):
            continue
        if path.suffix.lower() in TEXT_EXTS:
            result.append(path)
    return result


def check_tokens(root: Path, files: list[Path], errors: list[str]) -> None:
    tokens_path = root / "css" / "tokens.css"
    if not tokens_path.is_file():
        errors.append("Missing css/tokens.css")
        return
    defined = set(CSS_VAR_DEF_RE.findall(tokens_path.read_text(encoding="utf-8")))
    for path in files:
        if path.suffix.lower() != ".css" or path.resolve() == tokens_path.resolve():
            continue
        text = path.read_text(encoding="utf-8")
        for used in sorted(set(CSS_VAR_USE_RE.findall(text))):
            if used not in defined:
                errors.append(f"Undefined CSS var {used} in {path.relative_to(root)}")


def _hex_luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    vals = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255.0
        vals.append(c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2]


def _contrast_ratio(fg: str, bg: str) -> float:
    l1, l2 = _hex_luminance(fg), _hex_luminance(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def check_contrast_tokens(root: Path, errors: list[str]) -> None:
    tokens_path = root / "css" / "tokens.css"
    if not tokens_path.is_file():
        return
    css = re.sub(r"/\*.*?\*/", "", tokens_path.read_text(encoding="utf-8"), flags=re.S)
    scopes = [
        ("light", re.search(r":root\s*\{([^}]*)\}", css)),
        ("dark", re.search(r':root\[data-theme="dark"\]\s*\{([^}]*)\}', css)),
    ]
    pairs = [
        ("--color-erd-on-fill", "--color-erd-entity-fill"),
        ("--color-erd-on-fill", "--color-erd-rel-fill"),
        ("--color-text-inverse", "--color-accent"),
    ]
    for mode, match in scopes:
        if not match:
            errors.append(f"Missing {mode} token block in css/tokens.css")
            continue
        vals = dict(re.findall(r"(--[a-zA-Z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b", match.group(1)))
        for fg_key, bg_key in pairs:
            if fg_key not in vals or bg_key not in vals:
                errors.append(f"Missing contrast token ({fg_key} / {bg_key}) in {mode} mode")
                continue
            ratio = _contrast_ratio(vals[fg_key], vals[bg_key])
            if ratio < 4.5:
                errors.append(
                    f"Low WCAG contrast in {mode} mode: {fg_key} ({vals[fg_key]}) on "
                    f"{bg_key} ({vals[bg_key]}) = {ratio:.2f}:1 (< 4.5:1)"
                )


def check_mobile_responsive(root: Path, errors: list[str]) -> None:
    base_css = (root / "css" / "base.css").read_text(encoding="utf-8") if (root / "css" / "base.css").is_file() else ""
    layout_css = (root / "css" / "layout.css").read_text(encoding="utf-8") if (root / "css" / "layout.css").is_file() else ""
    comp_css = (root / "css" / "components.css").read_text(encoding="utf-8") if (root / "css" / "components.css").is_file() else ""
    if "overflow-x: clip" not in base_css:
        errors.append("css/base.css missing overflow-x: clip mobile guard")
    if "align-items: stretch" not in layout_css:
        errors.append("css/layout.css missing mobile .app-shell align-items: stretch")
    if "min-width: 0" not in comp_css:
        errors.append("css/components.css missing min-width: 0 containment")


def check_index(root: Path, phase: int, errors: list[str], pending: list[str]) -> None:
    idx = root / "index.html"
    if not idx.is_file():
        errors.append("Missing index.html")
        return
    html = idx.read_text(encoding="utf-8")
    for req in ('lang="ar"', 'dir="rtl"', 'name="viewport"', "<header", "<main", "<footer"):
        if req not in html:
            errors.append(f"index.html missing required attribute/landmark: {req}")
    body_start = html.find("<body")
    if body_start != -1:
        for match in BODY_TAG_TEXT_RE.finditer(html[body_start:]):
            errors.append(f"Hardcoded literal UI text in index.html body: {match.group(1).strip()}")
    allowed = allowed_pending(phase)
    for ref in HTML_REF_RE.findall(html):
        if (root / ref).is_file():
            continue
        if ref in allowed:
            pending.append(ref)
        else:
            errors.append(f"Missing referenced asset in index.html: {ref}")


def run_checks(root: Path, phase: int) -> int:
    errors: list[str] = []
    warnings: list[str] = []
    pending: list[str] = []
    files = collect_files(root)
    if not files:
        print(f"[FAIL] No project files found in {root}")
        return 1

    self_path = Path(__file__).resolve()
    for path in files:
        rel = path.relative_to(root).as_posix()
        try:
            raw = path.read_bytes()
            if raw.startswith(b"\xef\xbb\xbf"):
                errors.append(f"UTF-8 BOM disallowed in {rel}")
            text = raw.decode("utf-8")
        except UnicodeDecodeError as exc:
            errors.append(f"Invalid UTF-8 in {rel}: {exc}")
            continue

        lines = text.splitlines()
        if len(lines) > EXPECTED_MAX_LINES:
            errors.append(f"Line limit exceeded ({len(lines)} > {EXPECTED_MAX_LINES}): {rel}")
        elif len(lines) > WARN_LINES:
            warnings.append(f"Near line limit ({len(lines)} lines): {rel}")

        if path.resolve() == self_path:
            continue

        if rel != "css/tokens.css" and path.suffix.lower() in {".css", ".js", ".html"}:
            if COLOR_FN_RE.search(text):
                errors.append(f"Zero Palette violation (rgb/hsl fn) in {rel}")
            if TAILWIND_RE.search(text):
                errors.append(f"Zero Palette violation (palette utility) in {rel}")
            if path.suffix.lower() == ".css" and HEX_COLOR_RE.search(text):
                errors.append(f"Zero Palette violation (hex color) in {rel}")

        if LAZY_RE.search(text):
            errors.append(f"Lazy placeholder found in {rel}")
        if UNSAFE_TEMPLATE_RE.search(text):
            errors.append(f"Unsafe RegExp template literal in {rel}")
        if rel == "js/core/shortcuts.js" and "event.key" in text:
            errors.append("shortcuts.js must use event.code instead of event.key")

    check_tokens(root, files, errors)
    check_mobile_responsive(root, errors)
    check_contrast_tokens(root, errors)
    check_index(root, phase, errors, pending)

    print(f"=== Static Verification (Phase {phase}) ===")
    print(f"Root: {root}")
    print(f"Scanned files: {len(files)}")
    if pending:
        print(f"Pending assets (later batches): {len(pending)}")
    for w in warnings:
        print(f"[WARN] {w}")
    for e in errors:
        print(f"[FAIL] {e}")
    if errors:
        print(f"Result: FAILED ({len(errors)} error(s))")
        return 1
    print("Result: PASSED (0 errors)")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument("--phase", type=int, default=5)
    args = parser.parse_args()
    return run_checks(args.root.resolve(), args.phase)


if __name__ == "__main__":
    raise SystemExit(main())
