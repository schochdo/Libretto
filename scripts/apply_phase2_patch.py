#!/usr/bin/env python3
"""
Validated Phase 2 patch applier supporting BOTH:
  - "updates": { "<line_id>": { "literal": "...", "original": "...", "tokens": { "<word>": "..." or {...} } } }
  - "merges": [
      {
        "ids": ["a1_s1_c1_l5", "a1_s1_c1_l6", "a1_s1_c1_l7", "a1_s1_c1_l8"],
        "literal": "And let the mystical priestly bronze sound three times to announce the first smile of her virgin face!",
        "tokens": { "optional_word": "optional updated meaning" }
      }
    ]

When merging lines:
  - Verifies all IDs exist, are contiguous in the exact same cue, and do not overlap any other merge.
  - Keeps the first line's ID.
  - Joins original texts with "\n" (preserving visual poetic line breaks for whitespace-pre-line).
  - Concatenates tokens in exact order.
  - Preserves non-empty grammarNote / poeticContext (deduplicating identical notes).
  - Never modifies the file if any validation error occurs.
"""

import json
import re
import sys
from pathlib import Path

DATA_DIR = Path("/Users/macstudio/Documents/Antigravity/Libretto/src/data")
VALID_POS = {
    "noun", "verb", "adjective", "adverb", "pronoun",
    "preposition", "conjunction", "interjection", "particle", "idiom",
}


def load_act(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^(export const \w+\s*:\s*Act\s*=\s*)(\{.*\})(\s*;?\s*)$", text, re.S | re.M)
    if not m:
        raise ValueError(f"Could not parse {path}")
    idx = text.index(m.group(2))
    return text[:idx], json.loads(m.group(2)), text[idx + len(m.group(2)):]


def save_act(path: Path, prefix: str, data: dict, suffix: str):
    path.write_text(prefix + json.dumps(data, indent=2, ensure_ascii=False) + suffix, encoding="utf-8")


def apply_token_edits(line_obj: dict, tok_edits: dict, lid: str, errors: list):
    toks = line_obj.get("tokens") or []
    changed = 0
    for word_key, val in tok_edits.items():
        matched = [t for t in toks if t["word"] == word_key]
        if not matched:
            matched = [t for t in toks if t["word"].lower() == word_key.lower()]
        if not matched:
            errors.append(f"{lid}: token '{word_key}' not found")
            continue
        for t in matched:
            if isinstance(val, str):
                if not val.strip():
                    errors.append(f"{lid}: empty meaning for '{word_key}'")
                    continue
                if t["meaning"] != val:
                    t["meaning"] = val
                    changed += 1
            elif isinstance(val, dict):
                if "pos" in val and val["pos"] not in VALID_POS:
                    errors.append(f"{lid}: invalid POS '{val['pos']}' for '{word_key}'")
                    continue
                for field in ("word", "lemma", "pos", "meaning", "notes"):
                    if field in val:
                        if val[field] is None:
                            t.pop(field, None)
                        else:
                            t[field] = val[field]
                changed += 1
    return changed


def apply_patch(opera: str, act_num: int, patch_path: Path):
    af = DATA_DIR / opera / f"act{act_num}.ts"
    if not af.exists():
        sys.exit(f"File not found: {af}")
    patch = json.loads(patch_path.read_text(encoding="utf-8"))
    prefix, data, suffix = load_act(af)

    # Index lines by ID -> (cue_obj, idx)
    errors = []
    stats = {"updates": 0, "merges": 0, "lines_removed": 0, "tokens_updated": 0}

    # First apply updates
    updates = patch.get("updates", {})
    line_map = {}
    for sc in data["scenes"]:
        for cue in sc["cues"]:
            for l in cue["lines"]:
                line_map[l["id"]] = l

    for lid, upd in updates.items():
        if lid not in line_map:
            errors.append(f"Update: unknown line ID {lid}")
            continue
        l = line_map[lid]
        if "original" in upd and upd["original"] and upd["original"] != l["original"]:
            l["original"] = upd["original"]
        if "literal" in upd:
            if not str(upd["literal"]).strip():
                errors.append(f"Update {lid}: empty literal")
                continue
            if upd["literal"] != l["literal"]:
                l["literal"] = upd["literal"]
                stats["updates"] += 1
        if "tokens" in upd:
            stats["tokens_updated"] += apply_token_edits(l, upd["tokens"], lid, errors)

    # Now validate and apply merges
    merges = patch.get("merges", [])
    used_ids = set()
    # Map each merge by first ID
    merge_by_first = {}
    for m_spec in merges:
        ids = m_spec.get("ids") or []
        lit = (m_spec.get("literal") or "").strip()
        if len(ids) < 2:
            errors.append(f"Merge requires >=2 ids: {ids}")
            continue
        if not lit:
            errors.append(f"Merge {ids}: empty literal")
            continue
        for x in ids:
            if x in used_ids:
                errors.append(f"Merge overlap on line ID {x}")
            used_ids.add(x)
        merge_by_first[ids[0]] = m_spec

    # Locate every merge inside cues and verify contiguity
    found_merges = set()
    for sc in data["scenes"]:
        for cue in sc["cues"]:
            lines = cue.get("lines", [])
            if not lines:
                continue
            new_lines = []
            i = 0
            while i < len(lines):
                lid = lines[i]["id"]
                if lid in merge_by_first:
                    m_spec = merge_by_first[lid]
                    ids = m_spec["ids"]
                    n = len(ids)
                    slice_lines = lines[i : i + n]
                    actual_ids = [x["id"] for x in slice_lines]
                    if actual_ids != ids:
                        errors.append(f"Merge contiguity mismatch in {cue['id']}: expected {ids}, found {actual_ids}")
                        new_lines.append(lines[i])
                        i += 1
                        continue
                    # Merge them
                    found_merges.add(lid)
                    merged = {
                        "id": slice_lines[0]["id"],
                        "original": "\n".join(x["original"].strip() for x in slice_lines),
                        "literal": m_spec["literal"].strip(),
                        "tokens": [t for x in slice_lines for t in (x.get("tokens") or [])],
                    }
                    # Preserve distinct grammarNote / poeticContext
                    gns = []
                    pcs = []
                    for x in slice_lines:
                        gn = (x.get("grammarNote") or "").strip()
                        if gn and gn not in gns:
                            gns.append(gn)
                        pc = (x.get("poeticContext") or "").strip()
                        if pc and pc not in pcs:
                            pcs.append(pc)
                    if gns:
                        merged["grammarNote"] = " ".join(gns)
                    if pcs:
                        merged["poeticContext"] = " ".join(pcs)
                    if "tokens" in m_spec:
                        stats["tokens_updated"] += apply_token_edits(merged, m_spec["tokens"], lid, errors)
                    new_lines.append(merged)
                    stats["merges"] += 1
                    stats["lines_removed"] += n - 1
                    i += n
                else:
                    new_lines.append(lines[i])
                    i += 1
            cue["lines"] = new_lines

    for first_id in merge_by_first:
        if first_id not in found_merges:
            errors.append(f"Merge first ID not found in any cue: {first_id}")

    if errors:
        print(f"ERRORS in {patch_path} (file UNCHANGED):")
        for e in errors[:25]:
            print("  -", e)
        sys.exit(1)

    save_act(af, prefix, data, suffix)
    print(f"Applied {patch_path.name} -> {opera}/act{act_num}.ts: {stats}")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("Usage: apply_phase2_patch.py <opera> <act_num> <patch.json>")
    apply_patch(sys.argv[1], int(sys.argv[2]), Path(sys.argv[3]))
