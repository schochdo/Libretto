#!/usr/bin/env python3
"""Deterministic validation gate for all opera libretto data files."""

import glob
import json
import re
import sys

ALLOWED_EMPTY_SCENES = {
    ("madamaButterfly/act2.ts", 6),  # Coro a bocca chiusa (wordless humming chorus)
}

# Verbatim Latin Angelus prayer in Tosca Act 1 Scene 2
ALLOWED_ARCHAIC_LINES = {
    ("tosca/act1.ts", "a1_s2_c1_l10"),
    ("tosca/act1.ts", "a1_s2_c1_l11"),
}

ITALIAN_PRONOUNS = {
    "io", "tu", "lui", "lei", "noi", "voi", "loro",
    "mi", "ti", "ci", "vi", "si", "me", "te", "sé", "egli", "ella",
}
ITALIAN_ARTICLES = {"il", "lo", "la", "i", "gli", "le", "un", "uno", "una"}
ITALIAN_PREPS = {"di", "a", "da", "in", "con", "su", "per", "tra", "fra"}

FRENCH_PRONOUNS = {
    "je", "tu", "il", "elle", "nous", "vous", "ils", "elles",
    "me", "te", "se", "lui", "leur", "y", "en",
}
FRENCH_ARTICLES = {"le", "la", "les", "un", "une", "des", "du", "au", "aux"}
FRENCH_PREPS = {
    "de", "à", "dans", "sur", "sous", "pour", "par", "avec", "sans", "chez", "entre", "vers",
}

GERMAN_PRONOUNS = {
    "ich", "du", "er", "sie", "es", "wir", "ihr",
    "mich", "dich", "sich", "uns", "euch", "mir", "dir", "ihm", "ihnen",
}
GERMAN_ARTICLES = {
    "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "eines", "einer",
}
GERMAN_PREPS = {
    "in", "an", "auf", "unter", "über", "vor", "hinter", "neben", "zwischen",
    "mit", "nach", "bei", "seit", "von", "zu", "aus", "für", "ohne", "gegen", "durch", "um",
}

CONN_WORDS = {"e", "ed", "et", "und", "con", "di", "del", "della", "i", "gli", "le", "la"}
ALLCAPS_LEAK_RE = re.compile(r"^[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ\s,\.e&/:]+$")
EXCLAMATION_RE = re.compile(
    r"^(AH|OH|NO|SI|SÌ|HA|EH|O|I|VIVA|BRAVO|BRAVA|SILENZIO|BASTA|AIUTO|PIETÀ|CORAGGIO|GUERRA|PACE|MORTE|FUOCO)[!.,\s]*$"
)

BRACKET_GLOSS_RE = re.compile(r"\[[^\]]+\]")
HYPHEN_CALQUE_RE = re.compile(
    r"\b(to|of|from|in|on|with|by|for)-(me|you|him|her|it|us|them|the|a|an|my|your|his|our|their)\b",
    re.I,
)
BROKEN_CALQUE_RE = re.compile(
    r"\b((?:me|him|her|you)\s+not\s+at[!?.]|not\s+at[!?.]|goes he|comes he|what think you|now are we alone|are we a pair|what' a)\b",
    re.I,
)
ARCHAIC_RE = re.compile(
    r"\b(methinks|forsooth|prithee|hither|thither|whither|tarry|nevermore|woe|alas|behold|hark|thee|thou|thy|ye|befits|dally|what think you|maiden|slay|slain|naught|aught|ere|perchance|betwixt|whereupon|therein|thereof|wherein|fie|aye|embitters|bring forth)\b|\'tis\b",
    re.I,
)


def is_leaked_speaker(orig: str) -> bool:
    s = orig.strip()
    if len(s) < 4 or EXCLAMATION_RE.match(s):
        return False
    if ALLCAPS_LEAK_RE.match(s) and s == s.upper():
        return True
    words = [w.strip(",.:;!") for w in s.split() if w.strip(",.:;!")]
    if (
        len(words) >= 2
        and all((w.isupper() or w in CONN_WORDS) for w in words)
        and any(len(w) >= 3 and w.isupper() for w in words)
    ):
        return True
    return False


def main() -> int:
    errors: list[str] = []
    files = sorted(glob.glob("src/data/*/act*.ts"))
    if not files:
        print("No act files found under src/data/*/act*.ts", file=sys.stderr)
        return 1

    for path in files:
        rel = path.split("src/data/")[-1]
        with open(path, "r", encoding="utf-8") as f:
            raw = f.read()
        if " = " not in raw:
            continue
        _, rest = raw.split(" = ", 1)
        try:
            data = json.loads(rest.rstrip(";\n "))
        except json.JSONDecodeError as e:
            errors.append(f"{rel}: invalid JSON ({e})")
            continue

        for scene in data.get("scenes", []):
            s_num = scene.get("sceneNumber")
            cues = scene.get("cues", [])
            if len(cues) == 0 and (rel, s_num) not in ALLOWED_EMPTY_SCENES:
                errors.append(f"{rel} Scene {s_num} ({scene.get('title')}): empty cues []")

            desc = scene.get("description") or ""
            if ARCHAIC_RE.search(desc):
                errors.append(f"{rel} Scene {s_num} description: archaic word in '{desc[:80]}'")

            for cue in cues:
                for line in cue.get("lines", []):
                    lid = line.get("id", "?")
                    orig = line.get("original") or ""
                    lit = line.get("literal") or ""
                    if not orig or not lit:
                        errors.append(f"{rel} {lid}: missing original or literal")
                    if is_leaked_speaker(orig):
                        errors.append(f"{rel} {lid}: leaked speaker header '{orig}'")
                    if BRACKET_GLOSS_RE.search(lit):
                        errors.append(f"{rel} {lid}: bracketed gloss in literal '{lit}'")
                    if HYPHEN_CALQUE_RE.search(lit):
                        errors.append(f"{rel} {lid}: hyphenated calque in literal '{lit}'")
                    if BROKEN_CALQUE_RE.search(lit):
                        errors.append(f"{rel} {lid}: broken calque in literal '{lit}'")
                    if (rel, lid) not in ALLOWED_ARCHAIC_LINES and ARCHAIC_RE.search(lit):
                        errors.append(f"{rel} {lid}: archaic idiom in literal '{lit}'")

                    for tok in line.get("tokens", []):
                        w = tok.get("word", "")
                        wl = w.lower()
                        pos = tok.get("pos", "")
                        meaning = tok.get("meaning", "")
                        if not w or not tok.get("lemma") or not pos or not meaning:
                            errors.append(f"{rel} {lid} ({w}): empty token field")
                        if wl == "sei" and pos == "noun" and meaning == "six":
                            errors.append(f"{rel} {lid} ({w}): 'sei' tagged as 'six' (noun)")
                        if pos == "noun" and (
                            wl in ITALIAN_PRONOUNS
                            or wl in ITALIAN_ARTICLES
                            or wl in ITALIAN_PREPS
                            or wl in FRENCH_PRONOUNS
                            or wl in FRENCH_ARTICLES
                            or wl in FRENCH_PREPS
                            or wl in GERMAN_PRONOUNS
                            or wl in GERMAN_ARTICLES
                            or wl in GERMAN_PREPS
                        ):
                            errors.append(f"{rel} {lid} ({w}): closed-class word tagged as 'noun'")

    if errors:
        print(f"FAILED: {len(errors)} validation error(s):", file=sys.stderr)
        for err in errors[:50]:
            print(f"  - {err}", file=sys.stderr)
        if len(errors) > 50:
            print(f"  ... and {len(errors) - 50} more", file=sys.stderr)
        return 1

    print(f"OK: validated {len(files)} act files with 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
