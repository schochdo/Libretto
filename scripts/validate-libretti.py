#!/usr/bin/env python3
"""Deterministic validation gate for all opera libretto data files."""

import glob
import json
import sys

ALLOWED_EMPTY_SCENES = {
    ("madamaButterfly/act2.ts", 6),  # Coro a bocca chiusa (wordless humming chorus)
}

ITALIAN_PRONOUNS = {
    "io", "tu", "lui", "lei", "noi", "voi", "loro",
    "mi", "ti", "ci", "vi", "si", "me", "te", "sé", "egli", "ella",
}
ITALIAN_ARTICLES = {"il", "lo", "la", "i", "gli", "le", "un", "uno", "una"}
ITALIAN_PREPS = {"di", "a", "da", "in", "con", "su", "per", "tra", "fra"}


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

            for cue in cues:
                for line in cue.get("lines", []):
                    lid = line.get("id", "?")
                    if not line.get("original") or not line.get("literal"):
                        errors.append(f"{rel} {lid}: missing original or literal")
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
