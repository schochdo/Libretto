#!/usr/bin/env python3
"""
Token-efficient CLI helper for context-aware opera review passes.

Subcommands:
  status [opera]
      Print live line, token, and slash-gloss counts.

  extract <opera> <act_num> [--chunk 1] [--size 100] [--slash-only]
      Emit a compact text view of one chunk of lines (speaker, id, original,
      literal, and tokens) so an LLM can read lines in context without loading
      thousands of lines of formatted TypeScript JSON.

  apply <opera> <act_num> <patch.json>
      Safely apply a compact JSON patch to src/data/<opera>/act<act_num>.ts.

Patch JSON format:
{
  "lines": {
    "a1_s1_c3_l1": {
      "literal": "Optional refined English translation",
      "original": "Optional confirmed OCR fix ONLY",
      "tokens": {
        "Wörtchen": "little word",
        "Trotzige": { "meaning": "stubborn girl", "pos": "noun", "lemma": "Trotzige", "notes": "Optional note" }
      },
      "add_tokens": [
        { "word": "ja", "lemma": "ja", "pos": "particle", "meaning": "after all (modal)" }
      ],
      "grammarNote": "Optional grammar note (replaces existing if set)",
      "poeticContext": "Optional dramatic/score note (replaces existing if set)"
    }
  }
}
"""
import argparse
import json
import re
import sys
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "src" / "data"
OPERA_LANG = {
    "carmen": "fr",
    "faust": "fr",
    "dieZauberfloete": "de",
    "fidelio": "de",
    "tannhaeuser": "de",
}
VALID_POS = {
    "noun", "verb", "adjective", "adverb", "pronoun",
    "preposition", "conjunction", "interjection", "particle", "idiom",
}


def load_act(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^(export const \w+\s*:\s*Act\s*=\s*)(\{.*\})(\s*;?\s*)$", text, re.S | re.M)
    if not m:
        raise ValueError(f"Could not parse Act export in {path}")
    idx = text.index(m.group(2))
    return text[:idx], json.loads(m.group(2)), text[idx + len(m.group(2)):]


def save_act(path: Path, prefix: str, data: dict, suffix: str):
    path.write_text(prefix + json.dumps(data, indent=2, ensure_ascii=False) + suffix, encoding="utf-8")


def cmd_status(opera_filter: str | None):
    print(f"{'Opera':20} {'Lang':4} {'Acts':4} {'Lines':6} {'Tokens':7} {'SlashTok':8} {'SlashLines':10}")
    print("-" * 68)
    for op_dir in sorted(DATA_DIR.iterdir()):
        if not op_dir.is_dir() or op_dir.name in ("samples", "__pycache__"):
            continue
        if opera_filter and op_dir.name != opera_filter:
            continue
        lang = OPERA_LANG.get(op_dir.name, "it")
        afs = sorted(op_dir.glob("act*.ts"))
        lines = toks = slash_toks = slash_lines = 0
        for af in afs:
            _, data, _ = load_act(af)
            for sc in data["scenes"]:
                for cue in sc["cues"]:
                    for l in cue["lines"]:
                        lines += 1
                        lt = l.get("tokens") or []
                        toks += len(lt)
                        st = sum(1 for t in lt if "/" in t.get("meaning", ""))
                        slash_toks += st
                        if st:
                            slash_lines += 1
        print(f"{op_dir.name:20} {lang:4} {len(afs):4} {lines:6} {toks:7} {slash_toks:8} {slash_lines:10}")


def cmd_extract(opera: str, act_num: int, chunk: int, size: int, slash_only: bool):
    af = DATA_DIR / opera / f"act{act_num}.ts"
    if not af.exists():
        sys.exit(f"File not found: {af}")
    _, data, _ = load_act(af)

    items = []
    for sc in data["scenes"]:
        sc_header = f"Scene {sc['sceneNumber']}: {sc['title']}"
        for cue in sc["cues"]:
            speaker = cue.get("speaker", "")
            for l in cue["lines"]:
                toks = l.get("tokens") or []
                has_slash = any("/" in t.get("meaning", "") for t in toks)
                if slash_only and not has_slash:
                    continue
                items.append((sc_header, speaker, l))

    total = len(items)
    total_chunks = max(1, (total + size - 1) // size)
    if chunk < 1 or chunk > total_chunks:
        sys.exit(f"Chunk {chunk} out of range (1..{total_chunks}, total lines={total})")

    start = (chunk - 1) * size
    end = min(total, start + size)
    print(f"# {opera} act{act_num} | chunk {chunk}/{total_chunks} (items {start+1}..{end} of {total}, slash_only={slash_only})")
    last_sc = None
    for sc_header, speaker, l in items[start:end]:
        if sc_header != last_sc:
            print(f"\n## {sc_header}")
            last_sc = sc_header
        print(f"{l['id']} [{speaker}] | {l['original']} || {l['literal']}")
        toks = l.get("tokens") or []
        if toks:
            parts = []
            for t in toks:
                mark = "*" if "/" in t.get("meaning", "") else ""
                parts.append(f"{mark}{t['word']}({t['pos'][:3]})={t['meaning']}")
            print("  T: " + " ; ".join(parts))
        if l.get("grammarNote"):
            print(f"  G: {l['grammarNote']}")


def cmd_apply(opera: str, act_num: int, patch_path: str):
    af = DATA_DIR / opera / f"act{act_num}.ts"
    if not af.exists():
        sys.exit(f"File not found: {af}")
    patch = json.loads(Path(patch_path).read_text(encoding="utf-8"))
    line_patches = patch.get("lines", {})
    if not isinstance(line_patches, dict):
        sys.exit("Patch must contain a 'lines' object keyed by line ID.")

    prefix, data, suffix = load_act(af)
    line_map = {}
    for sc in data["scenes"]:
        for cue in sc["cues"]:
            for l in cue["lines"]:
                line_map[l["id"]] = l

    stats = {"literal": 0, "original": 0, "tokens": 0, "added_tokens": 0, "notes": 0, "missing_ids": 0, "missing_words": 0}
    errors = []

    for lid, upd in line_patches.items():
        if lid not in line_map:
            stats["missing_ids"] += 1
            errors.append(f"Unknown line id: {lid}")
            continue
        l = line_map[lid]
        if "original" in upd and upd["original"] and upd["original"] != l["original"]:
            l["original"] = upd["original"]
            stats["original"] += 1
        if "literal" in upd and upd["literal"] and upd["literal"] != l["literal"]:
            l["literal"] = upd["literal"]
            stats["literal"] += 1
        if "grammarNote" in upd:
            if upd["grammarNote"] is None:
                l.pop("grammarNote", None)
            else:
                l["grammarNote"] = upd["grammarNote"]
            stats["notes"] += 1
        if "poeticContext" in upd:
            if upd["poeticContext"] is None:
                l.pop("poeticContext", None)
            else:
                l["poeticContext"] = upd["poeticContext"]
            stats["notes"] += 1

        if "tokens" in upd:
            toks = l.get("tokens") or []
            for word_key, val in upd["tokens"].items():
                matched = [t for t in toks if t["word"] == word_key]
                if not matched:
                    matched = [t for t in toks if t["word"].lower() == word_key.lower()]
                if not matched:
                    stats["missing_words"] += 1
                    errors.append(f"{lid}: token '{word_key}' not found")
                    continue
                for t in matched:
                    if isinstance(val, str):
                        if not val.strip():
                            errors.append(f"{lid}: empty meaning for '{word_key}'")
                            continue
                        if t["meaning"] != val:
                            t["meaning"] = val
                            stats["tokens"] += 1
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
                        stats["tokens"] += 1

        if "add_tokens" in upd:
            toks = l.setdefault("tokens", [])
            existing = {t["word"].lower() for t in toks}
            for nt in upd["add_tokens"]:
                if nt.get("pos") not in VALID_POS or not nt.get("meaning", "").strip():
                    errors.append(f"{lid}: invalid add_token {nt}")
                    continue
                if nt["word"].lower() not in existing:
                    toks.append(nt)
                    existing.add(nt["word"].lower())
                    stats["added_tokens"] += 1

    if errors:
        print("ERRORS (patch aborted, file unchanged):")
        for e in errors[:25]:
            print("  -", e)
        sys.exit(1)

    save_act(af, prefix, data, suffix)

    rem_slashes = sum(
        1
        for l in line_map.values()
        for t in (l.get("tokens") or [])
        if "/" in t.get("meaning", "")
    )
    print(f"Applied {patch_path} to {opera}/act{act_num}.ts: {stats} | remaining_slashes_in_act={rem_slashes}")


def main():
    p = argparse.ArgumentParser(description="Compact review helper for Libretto opera data")
    sub = p.add_subparsers(dest="cmd", required=True)

    ps = sub.add_parser("status")
    ps.add_argument("opera", nargs="?")

    pe = sub.add_parser("extract")
    pe.add_argument("opera")
    pe.add_argument("act_num", type=int)
    pe.add_argument("--chunk", type=int, default=1)
    pe.add_argument("--size", type=int, default=100)
    pe.add_argument("--slash-only", action="store_true")

    pa = sub.add_parser("apply")
    pa.add_argument("opera")
    pa.add_argument("act_num", type=int)
    pa.add_argument("patch_path")

    args = p.parse_args()
    if args.cmd == "status":
        cmd_status(args.opera)
    elif args.cmd == "extract":
        cmd_extract(args.opera, args.act_num, args.chunk, args.size, args.slash_only)
    elif args.cmd == "apply":
        cmd_apply(args.opera, args.act_num, args.patch_path)


if __name__ == "__main__":
    main()
