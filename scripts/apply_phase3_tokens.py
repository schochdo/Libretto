#!/usr/bin/env python3
"""
Validated Phase 3B patch applier: inserts context-aware tokens into exact left-to-right verse order
for a given opera and act.

Patch JSON format:
{
  "lines": {
    "a1_s1_c1_l1": [
      { "word": "sie", "lemma": "sie", "pos": "pronoun", "meaning": "she" },
      { "word": "Herz", "lemma": "Herz", "pos": "noun", "meaning": "heart" }
    ]
  }
}
"""

import json
import re
import sys
from pathlib import Path

DATA_DIR = Path("/Users/macstudio/Documents/Antigravity/Libretto/src/data")
WORD_RE = re.compile(r"[A-Za-zÀ-ÖØ-öø-ÿŒœÆæß']+")
VALID_POS = {
    "noun", "verb", "adjective", "adverb", "pronoun",
    "preposition", "conjunction", "interjection", "particle", "idiom",
}


def load_act(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^(export const \w+\s*:\s*Act\s*=\s*)(\{.*\})(\s*;?\s*)$", text, re.S | re.M)
    idx = text.index(m.group(2))
    return text[:idx], json.loads(m.group(2)), text[idx + len(m.group(2)):]


def save_act(path: Path, prefix: str, data: dict, suffix: str):
    path.write_text(prefix + json.dumps(data, indent=2, ensure_ascii=False) + suffix, encoding="utf-8")


def token_position(orig: str, tok_word: str) -> int:
    ol = orig.lower()
    wl = tok_word.lower().strip()
    pos = ol.find(wl)
    if pos >= 0:
        return pos
    m = WORD_RE.search(wl)
    if m:
        pos = ol.find(m.group(0))
        if pos >= 0:
            return pos
    return 10**6


def main():
    if len(sys.argv) != 4:
        sys.exit("Usage: apply_phase3_tokens.py <opera> <act_num> <patch.json>")
    opera, act_num, patch_path = sys.argv[1], int(sys.argv[2]), Path(sys.argv[3])
    af = DATA_DIR / opera / f"act{act_num}.ts"
    patch = json.loads(patch_path.read_text(encoding="utf-8"))
    lines_patch = patch.get("lines", {})

    prefix, data, suffix = load_act(af)
    line_map = {}
    for sc in data["scenes"]:
        for cue in sc["cues"]:
            for l in cue["lines"]:
                line_map[l["id"]] = l

    errors = []
    added = 0
    skipped_dup = 0

    for lid, new_toks in lines_patch.items():
        if lid not in line_map:
            errors.append(f"Unknown line ID: {lid}")
            continue
        l = line_map[lid]
        orig = l["original"]
        toks = list(l.get("tokens") or [])
        existing = set()
        for t in toks:
            for w in WORD_RE.findall(t.get("word", "").lower()):
                w = w.strip("'")
                if w:
                    existing.add(w)
                    for p in w.split("'"):
                        if p:
                            existing.add(p)

        to_add = []
        for nt in new_toks:
            w = (nt.get("word") or "").strip()
            lem = (nt.get("lemma") or "").strip()
            pos = (nt.get("pos") or "").strip()
            m = (nt.get("meaning") or "").strip()
            if not w or not lem or pos not in VALID_POS or not m:
                errors.append(f"{lid}: invalid token {nt}")
                continue
            if "/" in m:
                errors.append(f"{lid}: slash in meaning '{m}' for '{w}'")
                continue
            wl = w.lower().strip("'")
            if wl in existing:
                skipped_dup += 1
                continue
            to_add.append({"word": w, "lemma": lem, "pos": pos, "meaning": m})
            existing.add(wl)
            added += 1

        if to_add:
            positioned = [(token_position(orig, t["word"]), i, t) for i, t in enumerate(toks)]
            for idx_n, nt in enumerate(to_add):
                p = token_position(orig, nt["word"])
                positioned.append((p, 10000 + idx_n, nt))
            positioned.sort(key=lambda x: (x[0], x[1]))
            l["tokens"] = [x[2] for x in positioned]

    if errors:
        print(f"ERRORS in {patch_path} (file UNCHANGED):")
        for e in errors[:25]:
            print("  -", e)
        sys.exit(1)

    save_act(af, prefix, data, suffix)
    print(f"Applied {patch_path.name} -> {opera}/act{act_num}.ts: added={added}, skipped_dup={skipped_dup}")


if __name__ == "__main__":
    main()
